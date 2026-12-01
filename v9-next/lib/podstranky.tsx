/* Spoločné pre podstránky mimo PAGES (detail realizácie, ihriská pre segmenty): metadata, štruktúrované dáta, postup. */
import type { Metadata } from "next";
import { absUrl, getDict, HREFLANG, LANGS, OG_LOCALE, SITE, type Lang } from "@/lib/i18n";
import { plain, type QA, type Site } from "@/lib/v9";

/** URL podstránky bez jazyka, napr. "realizacie/trnava" → https://…/sk/realizacie/trnava/ */
export const subUrl = (lang: Lang, path: string) => `${SITE}/${lang}/${path}/`;

export function subMetadata(lang: Lang, path: string, title: string, description: string, image?: string): Metadata {
  const url = subUrl(lang, path);
  const img = image ? { url: "/" + image } : { url: `/og-${lang}.jpg`, width: 1200, height: 630 };
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((l) => [HREFLANG[l], subUrl(l, path)]));
  languages["x-default"] = subUrl("sk", path);
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website", url, title, description, siteName: getDict(lang).meta.siteName, locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]), images: [{ ...img, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img.url] },
    robots: { index: true, follow: true },
  };
}

type Crumb = [string, string]; // [názov, absolútna URL]

/** JSON-LD podstránky: stránka, omrvinky, voliteľne služba a časté otázky. Firma je #org z hlavných stránok. */
export function SubLd({ lang, url, title, description, crumbs, service, faq = [], image }: {
  lang: Lang; url: string; title: string; description: string; crumbs: Crumb[];
  service?: { name: string; description: string }; faq?: QA[]; image?: string;
}) {
  const base = SITE + "/";
  const oid = base + "#org";
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage", "@id": url + "#page", url, name: title, description, inLanguage: HREFLANG[lang],
      isPartOf: { "@id": base + "#web" }, about: { "@id": oid },
      ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: base + image } } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name: plain(name), item })),
    },
  ];
  if (service) graph.push({ "@type": "Service", name: service.name, description: service.description, provider: { "@id": oid }, url });
  if (faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(a) } })),
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const homeCrumb = (s: Site): Crumb => [s.m("common.nav.home"), absUrl(s.lang, "home")];

/** Päť krokov od konzultácie po odovzdanie (Ihriská na mieru a stránky pre segmenty) */
export function postup(s: Site): [string, string][] {
  const { m, T } = s;
  const sp = [
    T("Zistíme, pre koho je ihrisko a čo od neho čakáte.", "Zjistíme, pro koho je hřiště a co od něj očekáváte.",
      "We find out who the playground is for and what you expect from it.", "Wir klären, für wen der Spielplatz ist und was Sie von ihm erwarten."),
    T("Presne zameriame plochu, výšku stropu, vstupy a okná.", "Přesně zaměříme plochu, výšku stropu, vstupy a okna.",
      "We precisely measure the floor area, ceiling height, entrances and windows.", "Wir vermessen Fläche, Deckenhöhe, Eingänge und Fenster genau."),
    T("Návrh, ktorý využije dostupný priestor a sedí na cieľovú skupinu.", "Návrh, který využije dostupný prostor a sedí cílové skupině.",
      "A design that makes use of the available space and suits the target group.", "Ein Entwurf, der den verfügbaren Raum nutzt und zur Zielgruppe passt."),
    T("Konštrukcia, obaly a herné prvky.", "Konstrukce, obaly a herní prvky.", "Structure, padding and play elements.", "Konstruktion, Polsterung und Spielelemente."),
    T("Ihrisko odovzdáme pripravené na okamžité používanie.", "Hřiště předáme připravené k okamžitému používání.",
      "We hand over the playground ready for immediate use.", "Wir übergeben den Spielplatz sofort betriebsbereit."),
  ];
  return [1, 2, 3, 4, 5].map((i, k) => [m(`home.chapters[${i}].eb`) as string, sp[k]]);
}
