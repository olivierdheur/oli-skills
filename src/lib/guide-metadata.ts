import type { Metadata } from "next";

export function guideMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = title.includes("Skills Mixer") ? title : `${title} | Skills Mixer`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "article",
      images: [{ url: "/opengraph-image", alt: "Skills Mixer" }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
