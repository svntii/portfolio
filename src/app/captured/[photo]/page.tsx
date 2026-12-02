import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { CapturedContent } from "@/components/captured/capturedContent";
import { photosData } from "@/components/captured/photos";

// One address per photo, e.g. /captured/highline. It shows the same
// gallery opened on that photo, and shared links preview the photo itself.
export const dynamicParams = false;

type Photo = (typeof photosData)[number];

const find = (slug: string) =>
  photosData.find((photo: Photo) => photo.slug === slug) as Photo;

export function generateStaticParams() {
  return photosData.map((photo: Photo) => ({ photo: photo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ photo: string }>;
}): Promise<Metadata> {
  const photo = find((await params).photo);
  const credit = photo.shotby ? `Shot by ${photo.shotby}` : "A photo";
  const meta = pageMeta({
    title: photo.alt,
    description: `${credit}, from Santiago Rodriguez's photo gallery.`,
    path: `/captured/${photo.slug}`,
  });
  const images = [{ url: photo.src, alt: photo.alt }];
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images },
    twitter: { ...meta.twitter, images },
  };
}

export default async function CapturedPhoto({
  params,
}: {
  params: Promise<{ photo: string }>;
}) {
  const { photo } = await params;
  return <CapturedContent initialSlug={find(photo).slug} />;
}
