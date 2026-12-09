"use client";

import React, { useState, useEffect, useRef } from "react";
import { PhoneCall, Clock, ShieldCheck, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { COMPANY_INFO, cleanTel } from "@/data/site-content";

interface QuoteFormPanelProps {
  defaultService?: string;
  compactHeader?: boolean;
  hotline?: string;
  taxCode?: string;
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
  compactHeader = false,
  hotline,
  taxCode,
}: QuoteFormPanelProps) {
  const { locale } = useLanguage();
  const displayHotline = hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayTaxCode = taxCode || COMPANY_INFO.taxCode;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    company: "",
    serviceKey: resolveServiceKey(defaultService),
    routeOrigin: "",
    routeDestination: "",
    cargoDetails: "",
  });

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, serviceKey: resolveServiceKey(defaultService) }));
    }
  }, [defaultService]);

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
      SERVICE_OPTIONS.find((opt) => opt.key === form.serviceKey) || SERVICE_OPTIONS[0];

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
              {locale === "zh"
                ? "提交货物清单，15分钟内回复运费报价"
                : locale === "en"
                ? "Submit your cargo manifest for a 15-minute route quote"
                : "Gửi thông tin lô hàng để nhận báo giá trong 15 phút"}
            </h2>
            <p className="text-slateink text-sm sm:text-base leading-relaxed max-w-[54ch]">
              {locale === "zh"
                ? "请提供起运地、目的地、货物品类及预计方量或柜型，GT 调度与关务团队将测算最优线路及正规报关方案。"
                : locale === "en"
                ? "Share your origin, destination, cargo type, and estimated volume. Our dispatch and customs desk calculates the cleanest route with zero middleman markups."
                : "Cung cấp điểm nhận, điểm giao, loại hàng và sản lượng dự kiến để bộ phận điều vận và chứng từ lên phương án tuyến đi tối ưu."}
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
                {locale === "zh"
                  ? "24/7 口岸与车队调度热线"
                  : locale === "en"
                  ? "24/7 Direct Dispatch Hotline"
                  : "Tổng đài điều vận trực tiếp 24/7"}
              </div>
              <a
                href={`tel:${telHref}`}
                className="text-2xl font-extrabold text-cobalt hover:text-gantry transition-colors tabular-nums block mt-0.5"
              >
                {displayHotline}
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2.5 text-sm text-maritime">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#D95B00] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>
                {locale === "zh"
                  ? "15分钟内出具明确运价与清关时效评估"
                  : locale === "en"
                  ? "Written rate breakdown and clearance timeline within 15 minutes"
                  : "Phản hồi phương án tuyến và biểu phí trong vòng 15 phút"}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-cobalt shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>
                {locale === "zh"
                  ? "100% 保护客户商业合同、HS 编码与供应链隐私"
                  : locale === "en"
                  ? "Confidential handling of commercial invoices, HS codes, and factory routes"
                  : "Bảo mật tuyệt đối chứng từ, mã HS và tuyến giao nhận của doanh nghiệp"}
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
                {locale === "zh"
                  ? "货物运价与报关询价单"
                  : locale === "en"
                  ? "Freight & Customs Quotation Request"
                  : "Phiếu yêu cầu báo giá vận tải & thông quan"}
              </h3>
              <p className="text-xs text-slateink mt-0.5">
                {locale === "zh"
                  ? "带 * 号为必填联系信息"
                  : locale === "en"
                  ? "Fields marked with * are required so our team can reach you"
                  : "Thông tin có dấu * giúp chuyên viên liên hệ báo giá trực tiếp"}
              </p>
            </div>
            <span translate="no" className="text-xs font-semibold text-cobalt bg-slate-100 px-3 py-1 rounded-full">
              MST {displayTaxCode}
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
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key} className="bg-paper text-maritime">
                  {opt[locale]}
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
