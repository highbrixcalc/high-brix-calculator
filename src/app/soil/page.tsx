import { PageHero } from "@/components/PageHero";
import { SiteHeader } from "@/components/SiteHeader";
import { SoilBalancer } from "@/components/SoilBalancer";

export const metadata = {
  title: "Soil Balancing | High Brix Calc",
  description:
    "Morgan / LaMotte soil balancing with Reams targets, ERGS, ratios, and amendments.",
};

export default function SoilPage() {
  return (
    <>
      <SiteHeader />
      <PageHero titleKey="soil.page.title" />
      <div className="calculator-surface">
        <main className="site-container site-main calculator-page">
          <div className="calculator-unit">
            <SoilBalancer />
          </div>
        </main>
      </div>
    </>
  );
}
