import React from "react";
import { getVisualStudioBundle } from "@/modules/content/actions";
import { ContactView } from "@/components/contact/ContactView";

import { getServerLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const locale = await getServerLocale();
  if (locale === "zh") {
    return buildPageMetadata({
      title: "联系方式与口岸驻点网络",
      description:
        "GT 物流有限责任公司（税号：5701750095）法人信息及芒街北仑二桥、谅山、海防港与姑苏岛 24/7 现场驻点联络方式。",
      path: "/contact",
      image: "/images/vietphuc/hero_office_panoramic.webp",
    });
  }
  if (locale === "en") {
    return buildPageMetadata({
      title: "Contact & Dispatch Stations",
      description:
        "Legal details of GT Logistics Co., Ltd (Tax ID: 5701750095) and 24/7 operational desks across Mong Cai, Lang Son, Hai Phong Port, and Co To Island.",
      path: "/contact",
      image: "/images/vietphuc/hero_office_panoramic.webp",
    });
  }
  return buildPageMetadata({
    title: "Liên Hệ & Hệ Thống Điểm Trực",
    description:
      "Thông tin pháp nhân Công ty TNHH Logistics GT (MST: 5701750095) và hệ thống điểm trực cửa khẩu thường trực 24/7 tại Móng Cái, Lạng Sơn, Hải Phòng và Cô Tô.",
    path: "/contact",
    image: "/images/vietphuc/hero_office_panoramic.webp",
  });
}

export default async function ContactPage() {
  const bundle = await getVisualStudioBundle();
  return <ContactView bundle={bundle} />;
}
