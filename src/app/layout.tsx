import type { Metadata, Viewport } from "next";
import { Archivo, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { getServerLocale } from "@/lib/i18n/server";
import { getVisualStudioBundle } from "@/modules/content/actions";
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
  const [bundle, locale] = await Promise.all([
    getVisualStudioBundle(),
    getServerLocale(),
  ]);
  const g = bundle.globalConfig;
  const companyName =
    locale === "zh"
      ? g.companyNameZh || "GT 物流有限责任公司"
      : locale === "en"
      ? g.companyNameEn || "GT LOGISTICS CO., LTD"
      : g.companyName || "CÔNG TY TNHH LOGISTICS GT";
  const tagline =
    locale === "zh"
      ? g.taglineZh || "值得信赖的伙伴，可持续发展"
      : locale === "en"
      ? g.taglineEn || "Reliable Partner, Sustainable Growth"
      : g.tagline || "Tiếp vận biên mậu Việt – Trung & Hải đảo Cô Tô";
  const description =
    locale === "zh"
      ? g.footerDescZh ||
        "GT 物流整合北部芒街、友谊关、新清、峙马四大口岸正贸报关、50辆自营集装箱拖车及姑苏群岛海运驳船业务。"
      : locale === "en"
      ? g.footerDescEn ||
        "GT Logistics Co., Ltd operates 50 owned container trucks, Co To island barges, and official customs brokerage across northern border gates."
      : g.footerDesc ||
        "Công ty TNHH Logistics GT (MST: 5701750095) trực tiếp sở hữu đội 50 đầu kéo container và tàu sà lan Cô Tô, thông quan chính ngạch tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma.";
  const ogLocale = locale === "zh" ? "zh_CN" : locale === "en" ? "en_US" : "vi_VN";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://logisticsgt.vn";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${companyName} | ${tagline}`,
      template: `%s | ${companyName}`,
    },
    description,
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
      title: `${companyName} | ${tagline}`,
      description,
      type: "website",
      locale: ogLocale,
      siteName: companyName,
      images: ["/images/hero/hero-port-poster.webp"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${companyName} | ${tagline}`,
      description,
      images: ["/images/hero/hero-port-poster.webp"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [bundle, locale] = await Promise.all([
    getVisualStudioBundle(),
    getServerLocale(),
  ]);
  const g = bundle.globalConfig;
  const servicesNav = bundle.servicesPage.items.map((svc) => ({
    slug: svc.slug,
    anchor: svc.anchor,
    shortTitle: svc.shortTitle,
    shortDesc: svc.shortDesc,
  }));

  return (
    <html lang={locale} className={`${archivo.variable} ${beVietnamPro.variable}`}>
      <body className="min-h-screen flex flex-col bg-mineral text-maritime antialiased selection:bg-cobalt selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-maritime focus:text-white focus:text-sm focus:font-semibold focus:rounded-lg"
        >
          {locale === "zh"
            ? "跳至主要内容"
            : locale === "en"
            ? "Skip to main content"
            : "Chuyển tới nội dung chính"}
        </a>
        <LanguageProvider initialLocale={locale}>
          <SiteHeader
            companyName={g.companyName}
            tagline={g.tagline}
            hotline={g.hotline}
            globalConfig={g}
            servicesNav={servicesNav}
          />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          {/* Pass separate corporate companyPhone alongside 24/7 dispatch hotline (Test.md S2) */}
          <SiteFooter
            companyName={g.companyName}
            companyPhone={g.companyPhone}
            hotline={g.hotline}
            email={g.email}
            headquarters={g.headquarters}
            branchLangSon={g.branchLangSon}
            branchHaiPhong={g.branchHaiPhong}
            taxCode={g.taxCode}
            legalRep={g.legalRep}
            globalConfig={g}
            servicesNav={servicesNav}
            officeStations={bundle.contact.stations}
          />
          <FloatingActions
            hotline={g.hotline}
            zaloPhone={g.zaloPhone || g.hotline}
          />
        </LanguageProvider>
      </body>
    </html>
  );
}
