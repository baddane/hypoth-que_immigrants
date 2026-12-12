import ChecklistCapture from "@/components/ChecklistCapture";
import ToolPartnerBox from "@/components/ToolPartnerBox";

// Toutes les pages /outils/* : le calculateur, puis la capture e-mail.
export default function OutilsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <div className="bg-paper">
        <div className="max-w-[1000px] mx-auto px-6 pb-8">
          <ToolPartnerBox />
          <ChecklistCapture source="capture-outil" />
        </div>
      </div>
    </>
  );
}
