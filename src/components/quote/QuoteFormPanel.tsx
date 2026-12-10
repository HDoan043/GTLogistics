"use client";

import React, { useState, useEffect, useRef } from "react";
import { PhoneCall, Clock, ShieldCheck, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { COMPANY_INFO, cleanTel, tLoc } from "@/data/site-content";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { DEFAULT_QUOTE_PANEL_CMS } from "@/modules/content/defaults";
import { applyGlobalConfigToBundle } from "@/modules/content/sync";
import type { QuotePanelCms, ServiceItemCms } from "@/modules/content/types";

interface QuoteFormPanelProps {
  defaultService?: string;
  defaultGate?: string;
  compactHeader?: boolean;
  hotline?: string;
  taxCode?: string;
  quotePanelData?: QuotePanelCms;
  servicesList?: ServiceItemCms[];
}

const GATE_ORIGIN_MAP: Record<string, { vi: string; en: string; zh: string }> = {
  "mong-cai": {
    vi: "Cửa khẩu Móng Cái (Bắc Luân 2)",
    en: "Mong Cai Border Gate (Bac Luan II)",
    zh: "芒街口岸（北仑二桥）",
  },
  "huu-nghi": {
    vi: "Cửa khẩu Quốc tế Hữu Nghị (Lạng Sơn)",
    en: "Huu Nghi International Border Gate (Lang Son)",
    zh: "友谊关国际口岸（谅山）",
  },
  "tan-thanh": {
    vi: "Cửa khẩu Tân Thanh (Lạng Sơn)",
    en: "Tan Thanh Border Gate (Lang Son)",
    zh: "新清口岸（谅山）",
  },
  "chi-ma": {
    vi: "Cửa khẩu Chi Ma (Lạng Sơn)",
    en: "Chi Ma Border Gate (Lang Son)",
    zh: "峙马口岸（谅山）",
  },
};

function resolveGateOrigin(rawGate: string | undefined, locale: "vi" | "en" | "zh"): string {
  if (!rawGate) return "";
  const normalized = rawGate.trim().toLowerCase();
  const matched = GATE_ORIGIN_MAP[normalized];
  if (!matched) return "";
  return matched[locale] || matched.vi;
}

const SERVICE_OPTIONS = [
  {
    key: "van-tai-duong-bo",
    aliases: ["van-tai-duong-bo", "van-tai-duong-bo-viet-trung"],
    dbValue: "Vận tải đường bộ Việt – Trung (50 container)",
    vi: "Vận tải đường bộ Việt – Trung (50 container)",
    en: "Vietnam – China Road Freight (50 container fleet)",
    zh: "中越跨境公路集装箱运输（50辆车队）",
  },
  {
    key: "khai-bao-hai-quan",
    aliases: ["khai-bao-hai-quan", "khai-bao-hai-quan-thong-quan"],
    dbValue: "Khai báo hải quan & Thông quan chính ngạch",
    vi: "Khai báo hải quan & Thông quan chính ngạch",
    en: "Official Customs Brokerage & C/O Form E",
    zh: "正规海关报关与口岸清关服务",
  },
  {
    key: "hang-dac-thu",
    aliases: ["hang-dac-thu", "van-chuyen-hang-dac-thu"],
    dbValue: "Hàng quá khổ quá tải, quá cảnh, hóa chất, vải",
    vi: "Hàng quá khổ quá tải, quá cảnh, hóa chất, vải",
    en: "Oversized (OOG), Bonded Transit, Chemicals & Textiles",
    zh: "超限大件设备、保税过境、化工品与服装面料",
  },
  {
    key: "van-tai-co-to",
    aliases: ["van-tai-co-to", "van-tai-bien-dao-co-to"],
    dbValue: "Vận tải biển tàu & sà lan đi đảo Cô Tô",
    vi: "Vận tải biển tàu & sà lan đi đảo Cô Tô",
    en: "Sea Vessel & Barge Freight to Co To Islands",
    zh: "姑苏群岛海运货轮与工程驳船专线",
  },
];

function resolveServiceKey(raw?: string): string {
  if (!raw) return SERVICE_OPTIONS[0].key;
  const normalized = raw.trim().toLowerCase();
  const matched = SERVICE_OPTIONS.find(
    (opt) =>
      opt.key === normalized ||
      opt.aliases.includes(normalized) ||
      opt.dbValue.toLowerCase() === normalized
  );
  return matched ? matched.key : SERVICE_OPTIONS[0].key;
}

export function QuoteFormPanel({
  defaultService,
  defaultGate,
  compactHeader = false,
  hotline,
  taxCode,
  quotePanelData,
  servicesList,
}: QuoteFormPanelProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle, updateBundle } = useVisualEdit();

  const qp = (isEditing && bundle?.quotePanel) || quotePanelData || DEFAULT_QUOTE_PANEL_CMS;
  const activeServices = (isEditing && bundle?.servicesPage?.items) || servicesList;

  const displayHotline =
    (isEditing ? bundle?.globalConfig.hotline : undefined) || hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayTaxCode =
    (isEditing ? bundle?.globalConfig.taxCode : undefined) || taxCode || COMPANY_INFO.taxCode;

  const dynamicOptions =
    activeServices && activeServices.length > 0
      ? activeServices.map((svc) => ({
          key: svc.quoteKey,
          dbValue: svc.title.vi,
          vi: svc.title.vi,
          en: svc.title.en,
          zh: svc.title.zh,
        }))
      : SERVICE_OPTIONS;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    company: "",
    serviceKey: resolveServiceKey(defaultService),
    routeOrigin: resolveGateOrigin(defaultGate, locale),
    routeDestination: "",
    cargoDetails: "",
  });

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, serviceKey: resolveServiceKey(defaultService) }));
    }
  }, [defaultService]);

  useEffect(() => {
    const resolvedOrigin = resolveGateOrigin(defaultGate, locale);
    if (resolvedOrigin) {
      setForm((prev) => ({ ...prev, routeOrigin: resolvedOrigin }));
    }
  }, [defaultGate, locale]);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [fieldErrors, setFieldErrors] = useState<{ fullName?: string; phone?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    status: "idle" | "success" | "error";
    refCode?: string;
    message?: string;
  }>({ status: "idle" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) return;
    const digitsCount = form.phone.replace(/\D/g, "").length;
    const nextErrors: { fullName?: string; phone?: string } = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName =
        locale === "zh"
          ? "请输入联系人姓名（至少2个字符）。"
          : locale === "en"
          ? "Please enter a contact name (at least 2 characters)."
          : "Vui lòng nhập họ tên người liên hệ (tối thiểu 2 ký tự).";
    }

    if (digitsCount < 8) {
      nextErrors.phone =
        locale === "zh"
          ? "请输入有效的联系电话或微信/Zalo（至少8位数字）。"
          : locale === "en"
          ? "Please enter a valid phone or Zalo number (at least 8 digits)."
          : "Vui lòng nhập số điện thoại hoặc Zalo hợp lệ (tối thiểu 8 chữ số).";
    }

    if (nextErrors.fullName || nextErrors.phone) {
      setFieldErrors(nextErrors);
      setResult({ status: "idle" });
      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      return;
    }

    const selectedService =
      dynamicOptions.find((opt) => opt.key === form.serviceKey) || dynamicOptions[0];

    setFieldErrors({});
    setSubmitting(true);
    setResult({ status: "idle" });

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          serviceType: selectedService.dbValue,
          routeOrigin: form.routeOrigin.trim(),
          routeDestination: form.routeDestination.trim(),
          cargoDetails: form.cargoDetails.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setResult({
          status: "error",
          message:
            data.message ||
            data.error ||
            (locale === "zh"
              ? `提交失败，请直接拨打调度热线 ${displayHotline}。`
              : locale === "en"
              ? `Could not submit your request. Please call ${displayHotline} directly.`
              : `Chưa gửi được yêu cầu. Vui lòng kiểm tra thông tin hoặc gọi ${displayHotline}.`),
        });
      } else {
        setResult({
          status: "success",
          refCode: data.referenceCode,
          message:
            locale === "zh"
              ? "已登记您的运输询价单，调度专员将在 15 分钟内致电回访。"
              : locale === "en"
              ? "Your route inquiry is logged. Our dispatch specialist will call within 15 minutes."
              : "Yêu cầu báo giá đã được tiếp nhận. Chuyên viên điều vận sẽ liên hệ trong 15 phút.",
        });
        setForm({
          fullName: "",
          phone: "",
          email: "",
          company: "",
          serviceKey: SERVICE_OPTIONS[0].key,
          routeOrigin: "",
          routeDestination: "",
          cargoDetails: "",
        });
      }
    } catch {
      setResult({
        status: "error",
        message:
          locale === "zh"
            ? `网络异常，请直接拨打 ${displayHotline}。`
            : locale === "en"
            ? `Network error. Please call ${displayHotline} directly.`
            : `Lỗi kết nối. Vui lòng gọi trực tiếp ${displayHotline}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Dossier Column */}
      <div className="lg:col-span-5 space-y-6">
        {!compactHeader && (
          <div className="space-y-3">
            <div
              aria-hidden="true"
              className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
            />
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
              <EditableText
                value={qp.title}
                label="Tiêu đề khung báo giá"
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    quotePanel: { ...prev.quotePanel, title: val },
                  }))
                }
              />
            </h2>
            <p className="text-slateink text-sm sm:text-base leading-relaxed max-w-[54ch]">
              <EditableText
                value={qp.description}
                label="Mô tả khung báo giá"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    quotePanel: { ...prev.quotePanel, description: val },
                  }))
                }
              />
            </p>
          </div>
        )}

        <div className="surface-3d-card rounded-2xl bg-paper border border-slate-200/90 p-6 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-maritime text-white flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs font-medium text-slateink">
                <EditableText
                  value={qp.hotlineLabel}
                  label="Nhãn tổng đài điều vận"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      quotePanel: { ...prev.quotePanel, hotlineLabel: val },
                    }))
                  }
                />
              </div>
              <a
                href={`tel:${telHref}`}
                className="text-2xl font-extrabold text-cobalt hover:text-gantry transition-colors tabular-nums block mt-0.5"
              >
                <EditableText
                  value={displayHotline}
                  label="Số Hotline điều vận"
                  plainText
                  syncHint="Số Hotline dùng chung — tự động cập nhật Header, Chân trang, Nút gọi nổi, Liên hệ & PDF."
                  onSavePlain={(val) =>
                    updateBundle((prev) =>
                      applyGlobalConfigToBundle(prev, { hotline: val })
                    )
                  }
                />
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2.5 text-sm text-maritime">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#D95B00] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>
                <EditableText
                  value={qp.slaText}
                  label="Cam kết phản hồi báo giá"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      quotePanel: { ...prev.quotePanel, slaText: val },
                    }))
                  }
                />
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-cobalt shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>
                <EditableText
                  value={qp.securityText}
                  label="Cam kết bảo mật chứng từ"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      quotePanel: { ...prev.quotePanel, securityText: val },
                    }))
                  }
                />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Waybill Form */}
      <div className="lg:col-span-7">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="surface-3d-card relative overflow-hidden bg-paper border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cobalt via-sky-500 to-[#D95B00]"
          />
          <div className="pb-4 pt-1 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-maritime tracking-tight">
                <EditableText
                  value={qp.formTitle}
                  label="Tiêu đề phiếu báo giá"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      quotePanel: { ...prev.quotePanel, formTitle: val },
                    }))
                  }
                />
              </h3>
              <p className="text-xs text-slateink mt-0.5">
                <EditableText
                  value={qp.formSubtitle}
                  label="Ghi chú dưới tiêu đề phiếu báo giá"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      quotePanel: { ...prev.quotePanel, formSubtitle: val },
                    }))
                  }
                />
              </p>
            </div>
            <span translate="no" className="text-xs font-semibold text-cobalt bg-slate-100 px-3 py-1 rounded-full">
              MST{" "}
              <EditableText
                value={displayTaxCode}
                label="Mã số thuế"
                plainText
                syncHint="Cập nhật MST đồng bộ ngay toàn bộ website, Trang Liên hệ, Cấu hình & Hồ sơ PDF."
                onSavePlain={(val) =>
                  updateBundle((prev) =>
                    applyGlobalConfigToBundle(prev, { taxCode: val })
                  )
                }
              />
            </span>
          </div>

          <div aria-live="polite" className="space-y-3">
            {result.status === "success" && (
              <div
                role="status"
                className="status-banner p-4 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-950 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm space-y-1">
                  <p className="font-semibold">
                    {result.message}{" "}
                    {result.refCode && (
                      <span translate="no" className="inline-block ml-1 px-2 py-0.5 bg-emerald-200/70 rounded-full text-xs tabular-nums">
                        {result.refCode}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            )}

            {result.status === "error" && (
              <div
                role="alert"
                className="status-banner p-4 rounded-lg border border-rose-300 bg-rose-50 text-rose-950 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm font-medium">{result.message}</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-fullName" className="block text-xs font-semibold text-maritime mb-1.5">
                {locale === "zh" ? "联系人姓名 *" : locale === "en" ? "Contact name *" : "Họ và tên người liên hệ *"}
              </label>
              <input
                ref={fullNameRef}
                id="quote-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? "quote-fullName-err" : undefined}
                value={form.fullName}
                onChange={(e) => {
                  setForm({ ...form, fullName: e.target.value });
                  if (fieldErrors.fullName) setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder={locale === "zh" ? "例如：陈先生…" : locale === "en" ? "e.g. Nguyen Van A…" : "VD: Nguyễn Văn A…"}
                className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime placeholder:text-slate-500 focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0"
              />
              {fieldErrors.fullName && (
                <p id="quote-fullName-err" className="text-xs text-rose-700 mt-1 font-medium">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-phone" className="block text-xs font-semibold text-maritime mb-1.5">
                {locale === "zh" ? "联系电话 / 微信 / Zalo *" : locale === "en" ? "Phone / Zalo *" : "Số điện thoại / Zalo *"}
              </label>
              <input
                ref={phoneRef}
                id="quote-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "quote-phone-err" : undefined}
                value={form.phone}
                onChange={(e) => {
                  setForm({ ...form, phone: e.target.value });
                  if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="0904 xxx xxx…"
                className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime placeholder:text-slate-500 focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0 tabular-nums"
              />
              {fieldErrors.phone && (
                <p id="quote-phone-err" className="text-xs text-rose-700 mt-1 font-medium">
                  {fieldErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-company" className="block text-xs font-semibold text-maritime mb-1.5">
                {locale === "zh" ? "企业名称" : locale === "en" ? "Company name" : "Tên doanh nghiệp"}
              </label>
              <input
                id="quote-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder={locale === "zh" ? "示例贸易有限公司…" : locale === "en" ? "ABC Manufacturing Ltd…" : "Công ty / Đơn vị gửi hàng…"}
                className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime placeholder:text-slate-500 focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0"
              />
            </div>

            <div>
              <label htmlFor="quote-email" className="block text-xs font-semibold text-maritime mb-1.5">
                Email
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.vn…"
                className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime placeholder:text-slate-500 focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quote-service" className="block text-xs font-semibold text-maritime mb-1.5">
              {locale === "zh" ? "服务类型" : locale === "en" ? "Service needed" : "Dịch vụ cần báo giá"}
            </label>
            <select
              id="quote-service"
              name="serviceType"
              value={form.serviceKey}
              onChange={(e) => setForm({ ...form, serviceKey: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0"
            >
              {dynamicOptions.map((opt) => (
                <option key={opt.key} value={opt.key} className="bg-paper text-maritime">
                  {opt[locale] || opt.vi}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-origin" className="block text-xs font-semibold text-maritime mb-1.5">
                {locale === "zh" ? "起运地（口岸/港口/工厂）" : locale === "en" ? "Origin (Gate / Port / Plant)" : "Điểm nhận hàng"}
              </label>
              <input
                id="quote-origin"
                name="routeOrigin"
                type="text"
                autoComplete="off"
                value={form.routeOrigin}
                onChange={(e) => setForm({ ...form, routeOrigin: e.target.value })}
                placeholder={
                  locale === "zh"
                    ? "例如：东兴 / 凭祥 / 海防港…"
                    : locale === "en"
                    ? "e.g. Dongxing, Mong Cai, Dinh Vu…"
                    : "VD: Móng Cái, Đông Hưng, Cảng Đình Vũ…"
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime placeholder:text-slate-500 focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0"
              />
            </div>

            <div>
              <label htmlFor="quote-dest" className="block text-xs font-semibold text-maritime mb-1.5">
                {locale === "zh" ? "目的地（仓库/工厂/海岛）" : locale === "en" ? "Destination" : "Điểm giao hàng"}
              </label>
              <input
                id="quote-dest"
                name="routeDestination"
                type="text"
                autoComplete="off"
                value={form.routeDestination}
                onChange={(e) => setForm({ ...form, routeDestination: e.target.value })}
                placeholder={
                  locale === "zh"
                    ? "例如：北宁 / 河内 / 姑苏岛…"
                    : locale === "en"
                    ? "e.g. Bac Ninh, Hanoi, Co To Island…"
                    : "VD: KCN Bắc Ninh, Hà Nội, Đảo Cô Tô…"
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime placeholder:text-slate-500 focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quote-cargo" className="block text-xs font-semibold text-maritime mb-1.5">
              {locale === "zh" ? "货物名称、规格及预估重量/柜型" : locale === "en" ? "Cargo description & volume" : "Mô tả mặt hàng & khối lượng dự kiến"}
            </label>
            <textarea
              id="quote-cargo"
              name="cargoDetails"
              rows={3}
              autoComplete="off"
              value={form.cargoDetails}
              onChange={(e) => setForm({ ...form, cargoDetails: e.target.value })}
              placeholder={
                locale === "zh"
                  ? "例如：2个40尺服装面料柜、超限机械设备、或发往姑苏岛的建材…"
                  : locale === "en"
                  ? "e.g. 2x40ft fabric containers, OOG machinery, or cement & rebar for Co To…"
                  : "VD: 2 cont 40ft vải cuộn, máy móc công trình quá khổ hoặc vật tư ra đảo Cô Tô…"
              }
              className="w-full px-3.5 py-2.5 rounded-lg border border-rule bg-mineral/50 text-sm text-maritime placeholder:text-slate-500 focus:bg-paper focus:border-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-0 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="pressable w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] disabled:opacity-70 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            {submitting ? (
              <span className="spinner-fast w-4 h-4 rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
            ) : (
              <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span className="btn-label-bridge" data-busy={submitting ? "true" : "false"}>
              {submitting
                ? locale === "zh"
                  ? "正在提交…"
                  : locale === "en"
                  ? "Sending request…"
                  : "Đang gửi yêu cầu…"
                : locale === "zh"
                ? "发送询价单"
                : locale === "en"
                ? "Send quote request"
                : "Gửi yêu cầu báo giá"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
