import type { Metadata } from "next";

// Page metadata with matching link-preview fields. Without these, every
// page shared the home page's preview title.
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  // Pages without a preview image of their own use the site's card,
  // because setting openGraph here stops the root one from being inherited.
  image?: string;
}): Metadata {
  const images = image
    ? [{ url: image, width: 1200, height: 630, alt: "Santiago Rodriguez" }]
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: "svntiiago.com",
      title,
      description,
      url: path,
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images && { images }),
    },
  };
}
