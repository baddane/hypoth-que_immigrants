import { NextRequest, NextResponse } from "next/server";
import { isValidEmail, isValidPhone } from "@/lib/validation";
import { calculateLeadScore } from "@/data/banks";
import { isRateLimited } from "@/lib/rateLimit";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { sendNotificationEmail, sendBrevoEmail, upsertBrevoContact } from "@/lib/email";
import { renderEmailBody, wrapHtml } from "@/lib/email-render";
import { diagnosticMarkdown } from "@/lib/diagnostic";
import { SITE_URL } from "@/lib/constants";
import { CONTACT_EMAIL } from "@/lib/mail";
import { pickAttribution } from "@/lib/attribution";

const LEADS_LIST_ID = Number(process.env.BREVO_LEADS_LIST_ID ?? "0");

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const lead = await request.json();

    // Validate required fields
    // Téléphone facultatif : tout le suivi se fait par e-mail.
    const requiredFields = ["prenom", "nom", "email"];
    for (const field of requiredFields) {
      if (!lead[field] || typeof lead[field] !== "string" || !lead[field].trim()) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    if (!isValidEmail(lead.email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Plus de champ téléphone dans le questionnaire (règle : tout par e-mail).
    // Un ancien client en cache peut encore en envoyer un : on le garde s'il est valide.
    const telephone = typeof lead.telephone === "string" ? lead.telephone.trim() : "";
    if (telephone && !isValidPhone(telephone)) {
      return NextResponse.json(
        { error: "Invalid phone number (minimum 10 digits)" },
        { status: 400 }
      );
    }

    // Recalculate score server-side — never trust client values
    const { score, quality } = calculateLeadScore({
      statut: lead.statut || "",
      duree: lead.duree || "",
      credit: lead.credit || "",
      revenu: Number(lead.revenu) || 0,
      apport: lead.apport || "",
      meilleurMoment: lead.meilleurMoment || "Cette semaine",
    });

    const processedLead = {
      prenom: lead.prenom.trim(),
      nom: lead.nom.trim(),
      email: lead.email.trim().toLowerCase(),
      telephone,
      meilleurMoment: "Cette semaine",
      // Accord explicite (case non cochée par défaut) : sans lui, rien n'est transmis.
      accepteContact: lead.accepteContact === true,

      statut: lead.statut || "",
      duree: lead.duree || "",
      credit: lead.credit || "",
      revenu: Number(lead.revenu) || 0,
      apport: lead.apport || "",
      province: lead.province || "",
      emploi: lead.emploi || "",

      score,
      quality,

      submittedAt: new Date().toISOString(),
      userAgent: request.headers.get("user-agent") || "unknown",
    };

    // Structured log without PII
    console.log("=== NEW LEAD ===", {
      quality: processedLead.quality,
      score: processedLead.score,
      province: processedLead.province,
      statut: processedLead.statut,
      submittedAt: processedLead.submittedAt,
    });

    // Route based on lead quality
    const routes: string[] = [];

    if (score >= 200) {
      routes.push("nesto", "ratehub", "top_brokers");
    } else if (score >= 120) {
      routes.push("nesto", "ratehub", "mid_brokers");
    } else if (score >= 50) {
      routes.push("ratehub", "regional_brokers");
    } else {
      routes.push("email_nurture");
    }

    const attribution = pickAttribution(lead);
    const fullName = `${processedLead.prenom} ${processedLead.nom}`.trim();

    // Double-write best-effort : persistance Supabase (schéma enrichi + attribution).
    if (isSupabaseConfigured) {
      const { error } = await supabase.from("gh_leads").insert({
        name: fullName,
        email: processedLead.email,
        telephone: processedLead.telephone || null,
        phone: processedLead.telephone || null,
        message: [
          `Accord courtier : ${processedLead.accepteContact ? "OUI" : "non"}`,
          processedLead.duree && `Au Canada : ${processedLead.duree}`,
          processedLead.credit && `Crédit : ${processedLead.credit}`,
          processedLead.apport && `Mise de fonds : ${processedLead.apport}`,
          processedLead.revenu && `Revenu : ${processedLead.revenu} $`,
        ].filter(Boolean).join(" · "),
        province: processedLead.province || null,
        statut: processedLead.statut || null,
        score: processedLead.score,
        quality: processedLead.quality,
        source: "wizard",
        ...attribution,
      });
      if (error) {
        console.error("Supabase lead insert error:", error.message);
      }
    }

    // Notification interne + nurturing (Brevo) — best-effort, gated.
    await sendNotificationEmail({
      to: CONTACT_EMAIL,
      subject: `Nouveau lead ${quality} (score ${score}) — ${fullName}`,
      html: `<p><strong>${fullName}</strong> — ${processedLead.email}${processedLead.telephone ? ` — ${processedLead.telephone}` : ""}</p>
             <p>Statut : ${processedLead.statut || "?"} · Province : ${processedLead.province || "?"}</p>
             <p>Qualité : <strong>${quality}</strong> · Score : ${score} · Accord courtier : <strong>${processedLead.accepteContact ? "OUI" : "non"}</strong></p>`,
      replyTo: processedLead.email,
    });
    await upsertBrevoContact({
      email: processedLead.email,
      attributes: { FIRSTNAME: processedLead.prenom, LASTNAME: processedLead.nom, SOURCE: variantSource(lead.wizardVariant) },
      listIds: LEADS_LIST_ID ? [LEADS_LIST_ID] : undefined,
    });

    // Diagnostic immédiat par e-mail : celui qui remplit le questionnaire
    // reçoit toujours quelque chose d'utile (principe repris de LCF).
    await sendBrevoEmail({
      to: [{ email: processedLead.email, name: fullName }],
      subject: `${processedLead.prenom}, votre diagnostic hypothécaire et les guides à lire`,
      htmlContent: wrapHtml(
        await renderEmailBody(
          diagnosticMarkdown({
            prenom: processedLead.prenom,
            statut: processedLead.statut,
            duree: processedLead.duree,
            credit: processedLead.credit,
            apport: processedLead.apport,
            province: processedLead.province,
            revenu: processedLead.revenu,
            accordCourtier: processedLead.accepteContact,
          })
        ),
        SITE_URL
      ),
      replyTo: { email: CONTACT_EMAIL },
      tags: ["diagnostic-wizard"],
    });

    // TODO: Nesto API Integration
    // TODO: Ratehub API Integration

    return NextResponse.json({
      success: true,
      quality,
      score,
      routes,
    });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function variantSource(v: unknown): string {
  return typeof v === "string" && /^[a-z-]{2,40}$/.test(v) ? `wizard-${v}` : "wizard";
}
