import type { MetadataRoute } from "next";
import { absUrl, HREFLANG, LANGS, languages, PAGES, SITE } from "@/lib/i18n";
import { SEGMENTY } from "@/lib/segmenty";
import { RZ } from "@/lib/v9";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const list: MetadataRoute.Sitemap = LANGS.flatMap((lang) =>
    PAGES.map((page) => ({
      url: absUrl(lang, page),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : page === "kontakt" ? 0.6 : 0.8,
      alternates: { languages: languages(page) },
    })),
  );
  // podstránky mimo PAGES: rovnaká cesta vo všetkých jazykoch
  const sub = (path: string, priority: number, changeFrequency: "monthly" | "yearly"): MetadataRoute.Sitemap =>
    LANGS.map((lang) => ({
      url: `${SITE}/${lang}/${path}/`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: { languages: { ...Object.fromEntries(LANGS.map((l) => [HREFLANG[l], `${SITE}/${l}/${path}/`])), "x-default": `${SITE}/sk/${path}/` } },
    }));
  return [
    ...list,
    ...SEGMENTY.flatMap((sg) => sub(`ihriska/${sg.slug}`, 0.8, "monthly")),
    ...RZ.flatMap((r) => sub(`realizacie/${r.slug}`, 0.6, "monthly")),
    ...sub("ochrana-udajov", 0.2, "yearly"),
  ];
}
