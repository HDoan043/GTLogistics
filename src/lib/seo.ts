import type { Metadata } from "next";

const DEFAULT_OG_IMAGE = "/images/hero/hero-port-poster.webp";

export function buildPageMetadata(options: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const ogTitle = options.absoluteTitle || options.title || "CÔNG TY TNHH LOGISTICS GT";
  const image = options.image || DEFAULT_OG_IMAGE;

  return {
    ...(options.absoluteTitle
      ? { title: { absolute: options.absoluteTitle } }
      : options.title
      ? { title: options.title }
      : {}),
    description: options.description,
    alternates: {
      canonical: options.path,
    },
    openGraph: {
      title: ogTitle,
      description: options.description,
      url: options.path,
      type: options.type || "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: options.description,
      images: [image],
    },
  };
}
