import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari, Playfair_Display } from "next/font/google";
import "@/styles/globals.css";
import { BackToTop } from "@/components/layout/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SplashScreen } from "@/components/layout/splash-screen";
import { ServiceWorkerRegister } from "@/components/layout/sw-register";
import { ThemeProvider } from "@/components/layout/theme-provider";
import type { SearchEntry } from "@/components/layout/search-dialog";
import { JsonLd } from "@/components/shared/json-ld";
import { getCampaigns, getInitiatives } from "@/lib/content";
import { organizationSchema } from "@/lib/schema";
import { navigation, seo, site, siteUrl } from "@/lib/site";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const hindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "600"], variable: "--font-hindi", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.pages.home.title, template: seo.titleTemplate },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: "Mahesh Foundation Chhattisgarh" }],
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  openGraph: { type: "website", siteName: site.name, locale: site.locale, images: [{ url: seo.defaultOgImage, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: site.themeColor }, { media: "(prefers-color-scheme: dark)", color: "#060f2a" }],
  width: "device-width",
  initialScale: 1,
};

/** Search index: static pages + every auto-discovered initiative and campaign. */
function buildSearchIndex(): SearchEntry[] {
  const pages: SearchEntry[] = navigation.main.filter((n) => n.href !== "/").map((n) => ({ title: n.label, description: seo.pages[({ "/about": "about", "/founder": "founder", "/initiatives": "initiatives", "/campaigns": "campaigns", "/gallery": "gallery", "/media": "media", "/future-vision": "futureVision", "/contact": "contact" } as Record<string, keyof typeof seo.pages>)[n.href]]?.description ?? "", href: n.href, type: "Page" }));
  return [
    ...pages,
    ...getInitiatives().map((i) => ({ title: i.title, description: i.summary, href: `/initiatives/${i.slug}`, type: "Initiative" })),
    ...getCampaigns().map((c) => ({ title: c.title, description: c.summary, href: `/campaigns/${c.slug}`, type: "Campaign" })),
  ];
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${display.variable} ${hindi.variable}`}>
      <body>
        <ThemeProvider>
          <SplashScreen />
          <a href="#main" className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-gold px-5 py-2 font-medium text-navy-950 focus:translate-y-0">Skip to content</a>
          <ScrollProgress />
          <Header searchIndex={buildSearchIndex()} />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
          <ServiceWorkerRegister />
        </ThemeProvider>
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
