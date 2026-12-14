import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogPosts";
import { wizardVariants } from "@/data/wizardVariants";
import { SITE_URL } from "@/lib/constants";
import { blogSeo } from "@/data/blogSeo";

const BASE_URL = SITE_URL;

// Bascule du canonique vers www le 2026-12-01 (PR #8). Les pages explorées
// avant cette date portaient un canonique vers le domaine nu, qui redirige
// vers www : Google les classe « Autre page avec balise canonique correcte ».
// Aucune page ne déclare donc une date antérieure, pour qu'il les réexplore.
// On n'utilise plus new Date() : une date qui change à chaque build fait
// ignorer le lastmod de tout le sitemap par Google.
const CANONICAL_WWW_SINCE = "2026-12-01";
const lastmod = (d?: string) => new Date(d && d > CANONICAL_WWW_SINCE ? d : CANONICAL_WWW_SINCE);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: lastmod(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/wizard`, lastModified: lastmod(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: lastmod(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/faq`, lastModified: lastmod(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/about`, lastModified: lastmod(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/contact`, lastModified: lastmod(), changeFrequency: "monthly", priority: 0.5 },
  ];

  const wizardPages: MetadataRoute.Sitemap = wizardVariants.map((v) => ({
    url: `${BASE_URL}/wizard/${v.slug}`,
    lastModified: lastmod(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: lastmod(blogSeo[post.slug]?.updated ?? blogSeo[post.slug]?.published),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const toolPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/outils/calculateur-prime-schl`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/outils/simulateur-stress-test`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/outils/checklist-documents`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/outils/eligibilite-achat-non-canadien`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/outils/calculateur-montant-empruntable`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/outils/comparateur-25-vs-30-ans`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/outils/calculateur-abd-atd`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/glossaire`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/ressources/checklist-documents`, lastModified: lastmod(), changeFrequency: "monthly" as const, priority: 0.7 },
  ];

  return [...staticPages, ...wizardPages, ...toolPages, ...blogPages];
}
