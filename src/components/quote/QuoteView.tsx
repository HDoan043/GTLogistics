"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { QuoteFormPanel } from "@/components/quote/QuoteFormPanel";

interface QuoteViewProps {
  defaultService?: string;
  hotline?: string;
  taxCode?: string;
}

export function QuoteView({ defaultService, hotline, taxCode }: QuoteViewProps) {
  const { locale } = useLanguage();

  return (
    <div className="flex flex-col">
      <section className="bg-mineral py-10 sm:py-12 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs text-slateink flex items-center gap-2">
            <Link href="/" className="hover:text-cobalt">
              {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
            </Link>
            <span>/</span>
            <span className="text-maritime font-semibold">
              {locale === "zh" ? "快速报价" : locale === "en" ? "Quote" : "Báo giá"}
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-maritime leading-tight">
            {locale === "zh"
              ? "在线货物运价与报关报价申请"
              : locale === "en"
              ? "Request a Direct Freight & Customs Quote"
              : "Yêu cầu báo giá vận tải và thông quan"}
          </h1>

          <p className="text-base text-slateink max-w-2xl leading-relaxed">
            {locale === "zh"
              ? "填写出发地、目的地及货物规格，15分钟内由调度团队反馈清晰运价。"
              : locale === "en"
              ? "Enter route and cargo specs to receive a clear fleet or barge rate card within 15 minutes."
              : "Điền thông tin tuyến đường và mặt hàng để nhận phương án xe container hoặc tàu sà lan tối ưu trong 15 phút."}
          </p>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel
            defaultService={defaultService}
            compactHeader
            hotline={hotline}
            taxCode={taxCode}
          />
        </div>
      </section>
    </div>
  );
}
