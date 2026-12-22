import { BrixGrader } from "@/components/BrixGrader";
import { BrixReference } from "@/components/BrixReference";
import { PageHero } from "@/components/PageHero";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "Crop Brix Reference | High Brix Calc",
  description:
    "Searchable Carey Reams °Brix benchmarks with insect immunity at 12° Brix.",
};

export default function BrixPage() {
  return (
    <>
      <SiteHeader />
      <PageHero titleKey="brix.page.title" />
      <div className="calculator-surface">
        <main className="site-container site-main calculator-page">
          <div className="calculator-unit">
            <BrixGrader />
          </div>
          <div className="calculator-unit mt-8">
            <BrixReference />
          </div>
        </main>
      </div>
    </>
  );
}
