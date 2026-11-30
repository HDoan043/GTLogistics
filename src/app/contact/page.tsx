import React from "react";
import { getSiteSettings } from "@/modules/settings/actions";
import { getPageSectionContent } from "@/modules/content/actions";
import { DEFAULT_CONTACT_CONTENT } from "@/modules/content/constants";
import { ContactView } from "@/components/contact/ContactView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Liên Hệ & Hệ Thống Điểm Trực",
  description:
    "Thông tin pháp nhân Công ty TNHH Logistics GT (MST: 5701750095) và hệ thống điểm trực cửa khẩu thường trực 24/7 tại Móng Cái, Lạng Sơn, Hải Phòng và Cô Tô.",
};

export default async function ContactPage() {
  const [settings, contactData] = await Promise.all([
    getSiteSettings(),
    getPageSectionContent("content_contact", DEFAULT_CONTACT_CONTENT),
  ]);

  return <ContactView settings={settings} contactData={contactData} />;
}
