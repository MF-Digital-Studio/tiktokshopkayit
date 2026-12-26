import type { Metadata } from "next";
import "./globals.css";
import { body, code, head } from "./fonts";
import { Consent } from "./consent";
import { SiteFooter, SiteHeader } from "./chrome";
import { brand } from "@/content/site";
import { GSC_CODE, SITE_URL } from "@/lib/analytics";

const title = "TikTok Shop Kayıt | Marka ve Creator Başvurusu";
const description =
  "TikTok Shop’ta satış yapmak isteyen markalar ve komisyon kazanmak isteyen creator’lar için bağımsız ajans başvurusu.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(GSC_CODE ? { verification: { google: GSC_CODE } } : {}),
  title,
  description,
  applicationName: brand,
  openGraph: { type: "website", locale: "tr_TR", siteName: brand, title, description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" data-scroll-behavior="smooth" className={`${head.variable} ${body.variable} ${code.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Consent />
      </body>
    </html>
  );
}
