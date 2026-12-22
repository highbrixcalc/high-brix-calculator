import { FoliarAdvisor } from "@/components/FoliarAdvisor";
import { PageHero } from "@/components/PageHero";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "Foliar & Drench Program | High Brix Calc",
  description:
    "RBTI foliar spray and root drench program from crop Brix, growth stage, soil state, and Ready-made or DIY inputs.",
};

export default function FoliarPage() {
  return (
    <>
      <SiteHeader />
      <PageHero titleKey="foliar.page.title" />
      <div className="calculator-surface">
        <main className="site-container site-main calculator-page">
          <div className="calculator-unit">
            <FoliarAdvisor />
          </div>
        </main>
      </div>
    </>
  );
}
