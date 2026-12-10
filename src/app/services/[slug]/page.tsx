import { redirect } from "next/navigation";
import { getServiceBySlug } from "@/modules/services/actions";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Dịch vụ không tồn tại" };

  return buildPageMetadata({
    title: `${service.title} | GT Logistics`,
    description: service.shortDesc,
    path: `/services/${slug}`,
    image: service.bannerImage || undefined,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/services#${slug}`);
}
