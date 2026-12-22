import { PageHero } from "@/components/PageHero";
import { SiteHeader } from "@/components/SiteHeader";
import { SoilBalancer } from "@/components/SoilBalancer";
import { SoilPageIntro } from "@/components/SoilPageIntro";

export const metadata = {
  title: "Soil Balancing | High Brix Calc",
  description:
    "Morgan / LaMotte soil balancing with Reams targets, ERGS, ratios, and amendments.",
};

export default function SoilPage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        titleKey="soil.page.title"
        imageSrc="/heroes/soil.jpg"
        imageAltKey="hero.soilAlt"
      />
      <main className="site-container site-main">
        <SoilPageIntro />
        <div className="mt-6">
          <SoilBalancer />
        </div>
      </main>
    </>
  );
}
