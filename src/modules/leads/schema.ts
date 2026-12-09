import { z } from "zod";

export const LeadSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ và tên (tối thiểu 2 ký tự)").max(100),
  phone: z
    .string()
    .trim()
    .min(8, "Số điện thoại không hợp lệ")
    .max(20, "Số điện thoại không hợp lệ")
    .regex(/^[0-9+.\s()-]+$/, "Số điện thoại chỉ được chứa chữ số và dấu hợp lệ")
    .refine(
      (val) => val.replace(/\D/g, "").length >= 8,
      "Số điện thoại phải có ít nhất 8 chữ số"
    ),
  email: z.string().trim().email("Địa chỉ email không hợp lệ").optional().or(z.literal("")),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  serviceType: z
    .string()
    .trim()
    .min(2, "Vui lòng chọn loại dịch vụ cần tư vấn")
    .max(150, "Tên dịch vụ không vượt quá 150 ký tự"),
  routeOrigin: z.string().trim().max(200).optional().or(z.literal("")),
  routeDestination: z.string().trim().max(200).optional().or(z.literal("")),
  cargoDetails: z.string().trim().max(500).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof LeadSchema>;
