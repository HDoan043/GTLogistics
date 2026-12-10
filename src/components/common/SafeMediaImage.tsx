"use client";

import React from "react";
import Image from "next/image";

const ALLOWED_REMOTE =
  /^(\/|https:\/\/(images|plus)\.unsplash\.com\/|https:\/\/logisticshtc\.com\/)/;

interface SafeMediaImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  loading?: "eager" | "lazy";
  sizes?: string;
  className?: string;
  width?: number;
  height?: number;
}

export function SafeMediaImage({
  src,
  alt,
  fill = true,
  priority = false,
  loading,
  sizes,
  className = "object-cover object-center",
  width,
  height,
}: SafeMediaImageProps) {
  const trimmed = (src || "").trim();
  const cleanSrc =
    trimmed && /^(\/(?!\/)|https?:\/\/)/i.test(trimmed)
      ? trimmed
      : "/images/about/fleet_horizontal.jpg";

  if (!ALLOWED_REMOTE.test(cleanSrc)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={cleanSrc}
        alt={alt}
        loading={priority ? "eager" : loading || "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className={`${fill ? "w-full h-full" : ""} ${className}`}
      />
    );
  }

  return (
    <Image
      src={cleanSrc}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? undefined : loading}
      unoptimized={cleanSrc.startsWith("/uploads/")}
      sizes={sizes}
      className={className}
    />
  );
}
