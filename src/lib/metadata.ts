import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const baseUrl = siteConfig.url;
const defaultOgImage = siteConfig.ogImageFallback ?? siteConfig.ogImage;

export interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

/**
 * Builds SEO metadata for a page with openGraph, twitter, and canonical.
 */
export function buildPageMetadata({
  title,
  description,
  path = "",
  image = defaultOgImage,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = path ? `${baseUrl}${path.startsWith("/") ? path : `/${path}`}` : baseUrl;
  const imageUrl = image.startsWith("http") ? image : `${baseUrl}${image.startsWith("/") ? image : `/${image}`}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: siteConfig.company,
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: siteConfig.twitter,
      images: [imageUrl],
    },
    ...(noIndex && {
      robots: { index: false, follow: true },
    }),
  };
}
