"use server";

import { prisma } from "@/lib/db";
import { generateSlug, sanitizeHtml } from "@/lib/security";
import { requireAdminRole } from "@/lib/auth";
import { PostSchema } from "./schema";
import { cachedL1, invalidateL1Tags } from "@/lib/l1-cache";
import { unstable_noStore as noStore, revalidatePath, revalidateTag } from "next/cache";

export async function getPosts(params?: {
  category?: string;
  limit?: number;
  publishedOnly?: boolean;
}) {
  try {
    noStore();
    const where: Record<string, unknown> = {};
    if (params?.publishedOnly ?? true) {
      where.isPublished = true;
    }
    if (params?.category && params.category !== "Tất cả") {
      where.category = params.category;
    }

    const rows = await prisma.post.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      take: params?.limit || 20,
      select: {
        id: true,
        title: true,
        titleEn: true,
        titleZh: true,
        slug: true,
        excerpt: true,
        excerptEn: true,
        excerptZh: true,
        coverImage: true,
        category: true,
        isPublished: true,
        viewCount: true,
        publishedAt: true,
        createdAt: true,
        updatedAt: true,
        authorId: true,
        author: {
          select: { fullName: true },
        },
      },
    });

    if (!rows || (rows.length === 0 && (params?.publishedOnly ?? true))) {
      return getFallbackPostsList(params?.category, params?.limit);
    }
    return rows;
  } catch (error) {
    console.error("Lỗi khi tải danh sách bài viết:", error);
    return getFallbackPostsList(params?.category, params?.limit);
  }
}

const FALLBACK_POSTS = [
  {
    id: "fallback-post-1",
    title: "Quy trình làm thủ tục thông quan hàng hóa qua Cửa khẩu Quốc tế Móng Cái năm 2026",
    titleEn: "Step-by-Step Customs Clearance Guide at Mong Cai Border Gate in 2026",
    titleZh: "2026年越南芒街国际口岸货物正规报关与快速通关流程指南",
    slug: "quy-trinh-thong-quan-cua-khau-mong-cai-2026",
    excerpt:
      "Hướng dẫn chi tiết các bước khai báo hải quan, kiểm hóa tại Cầu Bắc Luân 2, cấp chứng nhận C/O Form E và kinh nghiệm luân chuyển hàng hóa hai chiều Việt - Trung.",
    excerptEn:
      "Comprehensive guide to electronic declaration, inspection at Bac Luan 2 Bridge, ACFTA C/O Form E issuance, and two-way cargo logistics tips.",
    excerptZh:
      "详解越南芒街北仑二桥电子报关、现场查验、东盟 Form E 原产地证办理及中越双向货物过驳通关实务经验。",
    category: "Cẩm nang XNK",
    coverImage: "/images/services/customs-1.webp",
    content: `
      <p>Cửa khẩu Quốc tế Móng Cái (Quảng Ninh) là cửa ngõ giao thương đường bộ trọng điểm kết nối Việt Nam và các nước ASEAN với thị trường Trung Quốc rộng lớn.</p>
      <h2>1. Những giấy tờ bắt buộc trong bộ hồ sơ thông quan</h2>
      <ul>
        <li>Tờ khai hải quan điện tử in từ hệ thống VNACCS.</li>
        <li>Hóa đơn thương mại (Commercial Invoice) &amp; Bảng kê hàng hóa (Packing List).</li>
        <li>Giấy chứng nhận xuất xứ hàng hóa (C/O Form E) bản gốc để miễn giảm thuế nhập khẩu.</li>
        <li>Giấy chứng nhận kiểm dịch thực vật / kiểm dịch động vật (nếu là nông sản, thực phẩm).</li>
      </ul>
      <h2>2. Lợi thế khi làm thủ tục qua Logistics GT</h2>
      <p>Với văn phòng đặt tại Khu đô thị Vinhomes Golden Avenue (khu vực Cửa khẩu Bắc Luân 2, Móng Cái), Logistics GT hỗ trợ xử lý tờ khai, phối hợp kiểm hóa thực tế tại bãi và giải phóng phương tiện nhanh chóng chỉ trong vài giờ.</p>
    `,
    contentEn: `
      <p>Mong Cai International Border Gate is a vital terrestrial commercial corridor connecting Vietnam and ASEAN economies with the vast Chinese market.</p>
      <h2>1. Mandatory Documents in the Customs Clearance Dossier</h2>
      <ul>
        <li>Electronic customs declaration printout from the VNACCS system.</li>
        <li>Commercial Invoice and Packing List.</li>
        <li>Original Certificate of Origin (ACFTA C/O Form E) for preferential tariff exemptions.</li>
        <li>Phytosanitary or veterinary quarantine certificates (for agricultural and seafood items).</li>
      </ul>
      <h2>2. Strategic Advantages with GT Logistics</h2>
      <p>Located directly at Vinhomes Golden Avenue near Bac Luan 2 Gate, GT Logistics expedites document processing, onsite physical inspections, and ensures same-day vehicle release within hours.</p>
    `,
    contentZh: `
      <p>越南芒街国际口岸（广宁省）是连接越南乃至东盟各国与中国庞大经贸市场的陆路桥头堡枢纽。</p>
      <h2>一、正规海关报关必备单证清单</h2>
      <ul>
        <li>经由越南 VNACCS 电子海关系统申报并打印的正式报关单。</li>
        <li>商业发票（Commercial Invoice）与装箱单（Packing List）。</li>
        <li>中国—东盟自贸区原产地证书正本（C/O Form E），享受进口零关税优惠。</li>
        <li>官方动植物检疫证书与卫生检疫证明（针对农林生鲜及冷冻水产）。</li>
      </ul>
      <h2>二、选择 GT 物流办理口岸通关的核心优势</h2>
      <p>GT 物流办公室直驻北仑二桥口岸旁 Vinhomes Golden Avenue，单证团队与海关查验人员实时联动，实现当天查验、迅速放行，大幅降低货物滞港滞车费用。</p>
    `,
    isPublished: true,
    viewCount: 340,
    publishedAt: new Date("2026-03-18T08:00:00Z"),
    createdAt: new Date("2026-03-18T08:00:00Z"),
    updatedAt: new Date("2026-03-18T08:00:00Z"),
    authorId: "gt-editorial",
    author: { fullName: "Ban Điều Hành Logistics GT" },
  },
  {
    id: "fallback-post-2",
    title: "Lợi thế vượt trội của tuyến cao tốc Vân Đồn - Móng Cái đối với chuỗi cung ứng biên mậu",
    titleEn: "Van Don - Mong Cai Expressway: Breakthrough for Cross-Border Supply Chains",
    titleZh: "云屯—芒街高速公路通车为中越跨境供应链带来的跨越式发展机遇",
    slug: "loi-the-cao-toc-van-don-mong-cai",
    excerpt:
      "Rút ngắn thời gian vận chuyển từ Hà Nội và cụm cảng Hải Phòng đi Móng Cái chỉ còn khoảng 3 giờ, tạo bước đột phá cho hàng nông sản tươi sống và linh kiện điện tử.",
    excerptEn:
      "Slashing transit time from Hanoi and Hai Phong seaport cluster to Mong Cai to just 3 hours, empowering perishables and high-tech electronics.",
    excerptZh:
      "将河内及海防深水港至芒街口岸的货运车程缩短至仅3小时，为中越生鲜果蔬冷链及高附加值电子零配件带来质的飞跃。",
    category: "Tin tức ngành",
    coverImage: "/images/about/fleet_horizontal.jpg",
    content: `
      <p>Tuyến cao tốc Vân Đồn - Móng Cái kết nối đồng bộ trục cao tốc Hà Nội - Hải Phòng - Hạ Long - Móng Cái đã tạo điều kiện thuận lợi chưa từng có cho hoạt động logistics biên mậu.</p>
      <p>Logistics GT khai thác lịch trình xe chạy hàng ngày, đảm bảo hàng hóa nhận tại Hải Phòng hoặc Hà Nội vào buổi sáng sẽ có mặt tại Móng Cái ngay trong buổi chiều để kịp làm thủ tục thông quan sang Trung Quốc.</p>
    `,
    contentEn: `
      <p>The Van Don - Mong Cai expressway seamlessly links the Hanoi - Hai Phong - Ha Long - Mong Cai corridor, creating unprecedented speed for border logistics.</p>
      <p>GT Logistics operates scheduled daily runs, guaranteeing that cargo picked up in Hai Phong or Hanoi in the morning reaches Mong Cai by the afternoon for prompt clearance into China.</p>
    `,
    contentZh: `
      <p>云屯—芒街高速公路全线贯通，无缝对接河内—海防—下龙全高速通道，为中越边境跨境物流带来了前所未有的时效红利。</p>
      <p>GT 物流执行每日定点发车班次，确保上午在海防港或河内工厂装车的货物，下午即可抵达芒街口岸并即时衔接出境报关手续。</p>
    `,
    isPublished: true,
    viewCount: 220,
    publishedAt: new Date("2026-03-12T08:00:00Z"),
    createdAt: new Date("2026-03-12T08:00:00Z"),
    updatedAt: new Date("2026-03-12T08:00:00Z"),
    authorId: "gt-editorial",
    author: { fullName: "Ban Điều Hành Logistics GT" },
  },
  {
    id: "fallback-post-3",
    title: "Logistics GT chính thức vận hành trụ sở điều hành hiện đại tại Vinhomes Golden Avenue Móng Cái",
    titleEn: "GT Logistics Commences Operations at Vinhomes Golden Avenue Mong Cai HQ",
    titleZh: "GT 物流正式启用越南芒街 Vinhomes Golden Avenue 现代化口岸运营中心",
    slug: "khai-truong-tru-so-vinhomes-golden-avenue",
    excerpt:
      "Logistics GT đưa vào hoạt động văn phòng điều hành khang trang tại Căn ĐLTC 39-41 KĐT Vinhomes Golden Avenue, Cửa khẩu Bắc Luân 2 với hệ sinh thái đồng bộ GT Logistics.",
    excerptEn:
      "GT Logistics launches its state-of-the-art office at Unit DLTC 39-41, Vinhomes Golden Avenue, Bac Luan 2 Gate with our integrated logistics ecosystem.",
    excerptZh:
      "GT 物流位于芒街北仑二桥口岸 Vinhomes Golden Avenue DLTC 39-41 单元的现代化运营大楼正式投用，打造中越一站式综合物流服务生态。",
    category: "Thông báo công ty",
    coverImage: "/images/vietphuc/gt_brand_wall_illuminated.webp",
    content: `
      <p>Nhằm nâng cao năng lực tiếp đón khách hàng và tối ưu hóa thời gian xử lý thủ tục thông quan tại khu vực Cửa khẩu Bắc Luân 2, <strong>Công ty TNHH Logistics GT</strong> trân trọng thông báo chính thức đưa vào hoạt động trụ sở điều hành mới.</p>
      <p>Văn phòng tọa lạc tại <strong>Căn ĐLTC 39-41, Khu Đô Thị Vinhomes Golden Avenue, Cửa Khẩu Bắc Luân 2, Phường Hải Hòa, TP. Móng Cái, Tỉnh Quảng Ninh</strong>.</p>
      <p>Tại đây, <strong>Công ty TNHH Logistics GT</strong> cùng hệ sinh thái vận tải đa phương thức khép kín sẵn sàng cung cấp trọn gói các dịch vụ khai báo hải quan, kiểm hóa bãi xe, tư vấn C/O Form E và vận tải liên vận chuyên nghiệp nhất.</p>
    `,
    contentEn: `
      <p>To enhance customer reception and expedite customs clearance turnaround at Bac Luan 2 International Gate, <strong>GT Logistics Co., Ltd</strong> is pleased to announce the inauguration of our new operations headquarters.</p>
      <p>Located at <strong>Unit DLTC 39-41, Vinhomes Golden Avenue, Bac Luan 2 International Border Gate, Hai Hoa Ward, Mong Cai City, Quang Ninh Province</strong>.</p>
      <p>Together with our integrated closed-loop transport ecosystem, we deliver complete solutions in customs brokering, yard tallying, C/O Form E consulting, and cross-border freight forwarding.</p>
    `,
    contentZh: `
      <p>为进一步提升客户跨境接待体验、缩减北仑二桥口岸报关查验与放行流转时间，<strong>GT 物流有限责任公司</strong>隆重宣布芒街新运营总部正式投入使用。</p>
      <p>新总部坐落于<strong>越南广宁省芒街市海和坊北仑二桥口岸 Vinhomes Golden Avenue 商业区 DLTC 39-41 单元</strong>。</p>
      <p>在此，<strong>GT 物流</strong>依托全链条跨境协同网络，为广大中越客商提供进出口报关申报、查验协同、东盟 Form E 原产地证办理及过驳仓储全方位服务。</p>
    `,
    isPublished: true,
    viewCount: 195,
    publishedAt: new Date("2026-03-04T08:00:00Z"),
    createdAt: new Date("2026-03-04T08:00:00Z"),
    updatedAt: new Date("2026-03-04T08:00:00Z"),
    authorId: "gt-editorial",
    author: { fullName: "Ban Điều Hành Logistics GT" },
  },
];

function getFallbackPostsList(category?: string, limit?: number) {
  const filtered =
    category && category !== "Tất cả"
      ? FALLBACK_POSTS.filter((post) => post.category === category)
      : FALLBACK_POSTS;
  return filtered.slice(0, limit || 20);
}

export async function getPostBySlug(
  slug: string,
  options?: { incrementView?: boolean; includeUnpublished?: boolean }
) {
  try {
    noStore();
    const post = await prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: { fullName: true },
        },
      },
    });

    if (post) {
      if (!post.isPublished && !options?.includeUnpublished) {
        return null;
      }
      if (post.isPublished && options?.incrementView !== false) {
        // Tăng lượt xem khi mở trang chi tiết bài viết đã xuất bản
        await prisma.post.update({
          where: { id: post.id },
          data: { viewCount: { increment: 1 } },
        });
      }
      return post;
    }

    return FALLBACK_POSTS.find((item) => item.slug === slug) ?? null;
  } catch (error) {
    console.error("Lỗi khi tải chi tiết bài viết:", error);
    return FALLBACK_POSTS.find((item) => item.slug === slug) ?? null;
  }
}

function normalizeOptionalText(value?: string | null): string | null {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeOptionalHtml(value?: string | null): string | null {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) return null;
  const sanitized = sanitizeHtml(trimmed).trim();
  if (!sanitized) return null;
  // Chuẩn hóa HTML rỗng (<p><br></p>, &nbsp;, không có <img> và không có chữ hiển thị) về null để fallback tiếng Việt hoạt động chuẩn
  if (/<img\b/i.test(sanitized)) return sanitized;
  const visibleText = sanitized
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\u00a0/g, " ")
    .trim();
  return visibleText.length > 0 ? sanitized : null;
}

export async function createPost(rawInput: unknown) {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Bạn cần đăng nhập quản trị viên để đăng bài." };
  }

  const parsed = PostSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { success: false, message: parsed.error.errors[0]?.message || "Dữ liệu không hợp lệ" };
  }

  const data = parsed.data;
  let slug = data.slug ? generateSlug(data.slug) : generateSlug(data.title);
  if (!slug) {
    slug = `bai-viet-${Date.now().toString(36)}`;
  }

  // Đảm bảo slug không trùng lặp
  const existing = await prisma.post.findUnique({ where: { slug } });
  if (existing) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  try {
    const newPost = await prisma.post.create({
      data: {
        title: data.title,
        titleEn: normalizeOptionalText(data.titleEn),
        titleZh: normalizeOptionalText(data.titleZh),
        slug,
        excerpt: data.excerpt,
        excerptEn: normalizeOptionalText(data.excerptEn),
        excerptZh: normalizeOptionalText(data.excerptZh),
        content: sanitizeHtml(data.content),
        contentEn: normalizeOptionalHtml(data.contentEn),
        contentZh: normalizeOptionalHtml(data.contentZh),
        coverImage: data.coverImage,
        category: data.category,
        isPublished: data.isPublished,
        authorId: admin.userId,
      },
    });

    invalidateL1Tags("posts");
    revalidateTag("posts");
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${slug}`);
    revalidatePath("/admin/posts");
    revalidatePath("/admin/content");
    revalidatePath("/sitemap.xml");
    return { success: true, message: "Đăng bài viết thành công!", post: newPost };
  } catch (error) {
    console.error("Lỗi tạo bài viết:", error);
    return { success: false, message: "Không thể lưu bài viết. Vui lòng thử lại." };
  }
}

export async function updatePost(id: string, rawInput: unknown) {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Không có quyền thực hiện hành động này." };
  }

  const existing = await prisma.post.findUnique({ where: { id }, select: { id: true, authorId: true } });
  if (!existing) {
    return { success: false, message: "Không tìm thấy bài viết." };
  }
  if (admin.role !== "ADMIN" && existing.authorId !== admin.userId) {
    return { success: false, message: "Bạn không có quyền chỉnh sửa bài viết của người khác." };
  }

  const parsed = PostSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { success: false, message: parsed.error.errors[0]?.message || "Dữ liệu không hợp lệ" };
  }

  const data = parsed.data;

  try {
    const updated = await prisma.post.update({
      where: { id },
      data: {
        title: data.title,
        titleEn: normalizeOptionalText(data.titleEn),
        titleZh: normalizeOptionalText(data.titleZh),
        excerpt: data.excerpt,
        excerptEn: normalizeOptionalText(data.excerptEn),
        excerptZh: normalizeOptionalText(data.excerptZh),
        content: sanitizeHtml(data.content),
        contentEn: normalizeOptionalHtml(data.contentEn),
        contentZh: normalizeOptionalHtml(data.contentZh),
        coverImage: data.coverImage,
        category: data.category,
        isPublished: data.isPublished,
      },
    });

    invalidateL1Tags("posts");
    revalidateTag("posts");
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${updated.slug}`);
    revalidatePath("/admin/posts");
    revalidatePath("/admin/content");
    revalidatePath("/sitemap.xml");
    return { success: true, message: "Cập nhật bài viết thành công!" };
  } catch (error) {
    console.error("Lỗi cập nhật bài viết:", error);
    return { success: false, message: "Không thể cập nhật bài viết." };
  }
}

export async function deletePost(id: string) {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Không có quyền xóa bài viết." };
  }

  const existing = await prisma.post.findUnique({ where: { id }, select: { id: true, authorId: true } });
  if (!existing) {
    return { success: false, message: "Không tìm thấy bài viết." };
  }
  if (admin.role !== "ADMIN" && existing.authorId !== admin.userId) {
    return { success: false, message: "Bạn không có quyền xóa bài viết của người khác." };
  }

  try {
    await prisma.post.delete({ where: { id } });
    invalidateL1Tags("posts");
    revalidateTag("posts");
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath("/admin/posts");
    revalidatePath("/admin/content");
    revalidatePath("/sitemap.xml");
    return { success: true, message: "Đã xóa bài viết thành công!" };
  } catch (error) {
    console.error("Lỗi xóa bài viết:", error);
    return { success: false, message: "Không thể xóa bài viết." };
  }
}
