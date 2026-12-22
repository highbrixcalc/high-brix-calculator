import { FoliarAdvisor } from "@/components/FoliarAdvisor";
import { FoliarPageIntro } from "@/components/FoliarPageIntro";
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
      <PageHero
        titleKey="foliar.page.title"
        imageSrc="/heroes/foliar.jpg"
        imageAltKey="hero.foliarAlt"
      />
      <main className="site-container site-main">
        <FoliarPageIntro />

        <div className="mt-6">
          <FoliarAdvisor />
        </div>
      </main>
    </>
  );
}
