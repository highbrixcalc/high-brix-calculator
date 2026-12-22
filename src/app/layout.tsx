import type { Metadata, Viewport } from "next";
import { Caudex, Lato } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const caudex = Caudex({
  variable: "--font-caudex",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "High Brix Calc | Biological & High-Brix Soil Balancing",
  description:
    "High Brix Calc — Biological & High-Brix Soil Balancing Calculator (Reams / Morgan Method). Morgan & LaMotte soil balancing, crop °Brix targets, and foliar advice.",
  applicationName: "High Brix Calc",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafbfa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${caudex.variable} ${lato.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          <div className="atmosphere flex min-h-dvh flex-col">
            {children}
            <SiteFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
