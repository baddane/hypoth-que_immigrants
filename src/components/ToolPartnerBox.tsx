"use client";

import { usePathname } from "next/navigation";
import PartnerBox from "./PartnerBox";

// Variante pour le layout /outils : choisit les partenaires selon l'URL.
export default function ToolPartnerBox() {
  const pathname = usePathname() ?? "";
  return <PartnerBox cle={pathname.replace(/\/$/, "")} />;
}
