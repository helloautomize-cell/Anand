import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "@/styles/core.css";
import { Header } from "@/components/header";
import { MobileMenu } from "@/components/mobile-menu";
import { UtilBar, Overlays, Footer, MobileBar } from "@/components/chrome";
import { NavFx } from "@/components/nav-fx";
import { Consent } from "@/components/consent";
import { DesktopQuickActions } from "@/components/desktop-quick-actions";
import { SITE_URL, isIndexable, site } from "@/lib/site";
import { validateSite } from "@/lib/site-schema";
import { LeadClicks } from "@/components/lead-clicks";

validateSite();

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Anand Heart Center: Heart, Lung and Vascular Clinic in Bhopal",
    template: "%s",
  },
  description:
    "Heart, Lung and Vascular Clinic at Chuna Bhatti, Kolar Road, Bhopal, with Dr. Anand Yadav, Cardiothoracic and Vascular Surgeon. Book a consultation on WhatsApp.",
  manifest: "/manifest.json",
  verification: {
    ...(site.verification.google ? { google: site.verification.google } : {}),
    ...(site.verification.bing
      ? { other: { "msvalidate.01": site.verification.bing } }
      : {}),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF7F2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable}`}
      data-env={isIndexable ? "prod" : "dev"}
      suppressHydrationWarning
    >
      <body>
        <Overlays />
        <UtilBar />
        <Header />
        <MobileMenu />
        <main id="top">{children}</main>
        <Footer />
        <MobileBar />
        <DesktopQuickActions />
        <NavFx />
        <Consent />
        <LeadClicks />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('jsok');try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&sessionStorage.getItem('ahc-intro')!=='1')document.documentElement.classList.add('intro')}catch(e){}",
          }}
        />
      </body>
    </html>
  );
}
