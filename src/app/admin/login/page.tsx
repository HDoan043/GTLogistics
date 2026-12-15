import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { AdminLoginForm } from "./AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  // Kiểm tra phiên hợp lệ (bao gồm pwStamp đối chiếu DB) tại Server Component thay vì Edge Middleware
  // để cookie cũ sau khi đổi mật khẩu không gây vòng lặp redirect /admin/login <-> /admin/dashboard (M3-07/M4-01).
  const admin = await getCurrentAdmin();
  if (admin) {
    redirect("/admin/dashboard");
  }

  return <AdminLoginForm />;
}
