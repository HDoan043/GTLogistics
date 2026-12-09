import type { Metadata, Viewport } from "next";
import { Archivo, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { getServerLocale } from "@/lib/i18n/server";
import { getSiteSettings } from "@/modules/settings/actions";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";

const archivo = Archivo({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F4F6F8",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const companyName = settings.companyName || "CÔNG TY TNHH LOGISTICS GT";
  const tagline = settings.tagline || "Tiếp vận biên mậu Việt – Trung & Hải đảo Cô Tô";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://160.191.46.105";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${companyName} | ${tagline}`,
      template: `%s | ${companyName}`,
    },
    description:
      "Công ty TNHH Logistics GT (MST: 5701750095) trực tiếp sở hữu đội 50 đầu kéo container và tàu sà lan Cô Tô, thông quan chính ngạch tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma.",
    keywords: [
      "Logistics GT",
      "GT Logistics",
      "Vận tải Móng Cái",
      "Thủ tục hải quan Móng Cái",
      "Xuất nhập khẩu Việt Trung",
      "C/O Form E",
      "Cửa khẩu Bắc Luân 2",
      "Vận tải Cô Tô",
    ],
    authors: [{ name: companyName }],
    openGraph: {
      title: `${companyName} — Tiếp vận Việt Trung & Hải đảo Cô Tô`,
      description:
        "Thông quan chính ngạch tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma; đội 50 đầu kéo container và tuyến tàu sà lan ra quần đảo Cô Tô.",
      type: "website",
      locale: "vi_VN",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, locale] = await Promise.all([
    getSiteSettings(),
    getServerLocale(),
  ]);

  return (
    <html lang={locale} className={`${archivo.variable} ${beVietnamPro.variable}`}>
      <body className="min-h-screen flex flex-col bg-mineral text-maritime antialiased selection:bg-cobalt selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-maritime focus:text-white focus:text-sm focus:font-semibold focus:rounded-lg"
        >
          Bỏ qua điều hướng / Skip to content
        </a>
        <LanguageProvider initialLocale={locale}>
          <SiteHeader
            companyName={settings.companyName}
            tagline={settings.tagline}
            hotline={settings.hotline}
          />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <SiteFooter
            companyName={settings.companyName}
            hotline={settings.hotline}
            email={settings.email}
            headquarters={settings.headquarters}
            branchLangSon={settings.branchLangSon || settings.borderHuuNghiTanThanh}
            branchHaiPhong={settings.branchHaiPhong}
            taxCode={settings.taxCode}
            legalRep={settings.legalRep}
          />
          <FloatingActions
            hotline={settings.hotline}
            zaloPhone={settings.zaloPhone || settings.hotline}
          />
        </LanguageProvider>
      </body>
    </html>
  );
}
