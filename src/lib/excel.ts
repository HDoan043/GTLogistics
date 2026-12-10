/**
 * Chống lỗ hổng Formula Injection (CWE-1236) khi xuất tệp bảng tính Excel / CSV.
 * Nếu trường dữ liệu bắt đầu bằng các ký tự công thức kích hoạt (=, +, -, @, \t, \r),
 * hàm sẽ tiền tố thêm dấu nháy đơn (') để Microsoft Excel, Google Sheets hoặc LibreOffice
 * diễn giải ô tính dưới dạng chuỗi ký tự thuần túy (plain text), triệt tiêu nguy cơ thực thi mã độc.
 */
export function sanitizeExcelField(text: unknown): string {
  if (text === null || text === undefined) return "-";
  // Strip leading zero-width / control characters and neutralize multi-line or leading formula triggers
  const str = String(text)
    .replace(/^[\u200B-\u200D\uFEFF\s]+/, "")
    .trim()
    .replace(/([\r\n]+)([=+\-@])/g, "$1'$2");
  if (!str) return "-";
  if (/^[=+\-@\t\r\n]/.test(str)) {
    return `'${str}`;
  }
  return str;
}
