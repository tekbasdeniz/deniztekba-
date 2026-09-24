import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });
const lora = Lora({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://deniztekbas.com"
  ),
  title: {
    default: "Deniz Tekbaş | Yapay Zeka ve Büyüme Stratejisi, Danışmanlık",
    template: "%s | Deniz Tekbaş",
  },
  description:
    "Deniz Tekbaş — resmi site: yapay zeka destekli büyüme stratejisi, kurumsal danışmanlık, ThumbsAd ve TruOpt.ai. AI-supported growth strategy and consulting.",
  applicationName: "Deniz Tekbaş",
  keywords: [
    "Deniz Tekbaş",
    "Deniz Tekbas",
    "deniz tekbas",
    "deniz tekbas danışman",
    "büyüme stratejisti",
    "yapay zeka danışmanlığı",
    "ThumbsAd",
    "TruOpt",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    locale: "tr_TR",
    alternateLocale: ["en_US"],
    title: "Deniz Tekbaş | Büyüme stratejisti ve yapay zeka danışmanlığı",
    description:
      "Deniz Tekbaş — yapay zeka destekli büyüme, danışmanlık ve inovasyon. Resmi web sitesi.",
    siteName: "Deniz Tekbaş",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deniz Tekbaş | Büyüme stratejisti ve yapay zeka danışmanlığı",
    description:
      "Deniz Tekbaş — yapay zeka destekli büyüme, danışmanlık ve inovasyon. Resmi web sitesi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <body className={`${inter.className} ${lora.variable}`}>
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MNQJ29XQ');
          `}
        </Script>

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MNQJ29XQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
