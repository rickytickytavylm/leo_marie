import type { Metadata } from "next";
import Link from "next/link";

export const origin = "https://leohelp.ru";
export function seo(
  path: string,
  title: string,
  description: string,
  article = false,
  image = "/brand/og-image.png",
): Metadata {
  const url = origin + path;
  const images = [origin + image];
  return {
    title: { absolute: title + " | Leo" },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: article ? "article" : "website",
      locale: "ru_RU",
      siteName: "Leo",
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function Schema({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function Crumbs({ items }: { items: [string, string][] }) {
  const trail = [["Главная", "/"], ...items];
  return (
    <nav
      aria-label="Хлебные крошки"
      className="mx-auto mt-7 flex max-w-[1232px] flex-wrap gap-2 px-4 text-[14px] leading-5 text-[#475876]"
    >
      <Schema
        data={{
          "@type": "BreadcrumbList",
          itemListElement: trail.map(([name, path], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: origin + path,
          })),
        }}
      />
      {trail.map(([name, path], i) =>
        i === trail.length - 1 ? (
          <span key={path} aria-current="page">
            {name}
          </span>
        ) : (
          <span key={path}>
            <Link href={path} className="hover:underline">
              {name}
            </Link>{" "}
            <span aria-hidden> /</span>
          </span>
        ),
      )}
    </nav>
  );
}
