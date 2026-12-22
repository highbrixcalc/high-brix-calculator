import { BrixGrader } from "@/components/BrixGrader";
import { BrixPageIntro } from "@/components/BrixPageIntro";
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
      <main className="site-container site-main">
        <BrixPageIntro />
        <div className="calculator-unit mt-6">
          <BrixGrader />
        </div>
        <div className="calculator-unit mt-8">
          <BrixReference />
        </div>
      </main>
    </>
  );
}
