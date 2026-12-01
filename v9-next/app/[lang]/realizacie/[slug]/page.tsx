/* Detail realizácie: vlastná adresa /<lang>/realizacie/<slug>/ pre každú realizáciu z content/realizacie.json.
   Novú realizáciu z adminu zverejní build (zverejnit.sh), stránka a záznam v sitemap vzniknú samy. */
import Shell from "@/components/Shell";
import { absUrl, LANGS, toLang, type PageKey } from "@/lib/i18n";
import { homeCrumb, SubLd, subMetadata, subUrl } from "@/lib/podstranky";
import { plain, RZ, site } from "@/lib/v9";

type P = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => RZ.map((r) => ({ lang, slug: r.slug })));
}

/** súvisiaca služba podľa skupiny realizácie */
const SVC: Record<string, PageKey> = { nove: "ihriska", prerabka: "prerabka", obnova: "revizie" };

function texts(lang: string, slug: string) {
  const L = toLang(lang);
  const i = RZ.findIndex((r) => r.slug === slug);
  const r = RZ[i];
  const it = r[L];
  const t = plain(it.t), p = plain(it.p);
  const brand = "PLAYGROUND";
  // titulok do 60 znakov: dlhé názvy bez značky na konci
  const title = `${t}, ${p} | ${brand}`.length <= 60 ? `${t}, ${p} | ${brand}` : `${t}, ${p}`;
  const sfx = { sk: "Fotky z realizácie.", cz: "Fotky z realizace.", en: "Project photos.", de: "Fotos vom Projekt." }[L];
  const base = `${plain(it.d)} ${sfx}`;
  // krátky popis doplní názov a miesto, aby mal Google z čoho zostaviť úryvok
  const description = base.length < 110 ? `${t}, ${p}. ${base}` : base;
  return { L, i, r, it, t, p, title, description };
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const { L, r, title, description } = texts(lang, slug);
  return subMetadata(L, `realizacie/${slug}`, title, description, r.cover);
}

export default async function Realizacia({ params }: P) {
  const { lang, slug } = await params;
  const { L, i, r, it, t, p, title, description } = texts(lang, slug);
  const s = site(L);
  const { m, T, fmt, P, AR, fig, pcards, more, cta } = s;
  const url = subUrl(L, `realizacie/${slug}`);
  const svc = SVC[r.group] ?? "ihriska";
  const photo = m("realizacie.modal.photo") as string;

  // ďalšie realizácie: najprv rovnaká skupina, potom ostatné, spolu 3
  const others = [...RZ.filter((x) => x.slug !== slug && x.group === r.group), ...RZ.filter((x) => x.slug !== slug && x.group !== r.group)]
    .slice(0, 3).map((x) => x.slug);

  const facts: [string, string][] = [
    [T("Miesto", "Místo", "Location", "Ort"), it.p],
    [T("Práca", "Práce", "Work", "Leistung"), it.y],
    [T("Fotky", "Fotky", "Photos", "Fotos"), String(r.photos.length)],
  ];

  return (
    <Shell s={s} page="realizacie" path={`realizacie/${slug}`}>
      <SubLd lang={L} url={url} title={title} description={description} image={r.cover}
        crumbs={[homeCrumb(s), [m("common.nav.realizacie"), absUrl(L, "realizacie")], [t, url]]} />
      <section className="ph">
        <p className="eb rv" data-now="">
          <a href={P("realizacie")}>{fmt(m("common.nav.realizacie"))}</a> · {String(i + 1).padStart(2, "0")} / {RZ.length}
        </p>
        <h1 className="h h1 rzd-h1" data-split="now">{fmt(it.t)}</h1>
        <p className="lead rv" data-now="" data-d=".15">{fmt(it.d)}</p>
        <dl className="rzd-facts rv" data-now="" data-d=".25">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{fmt(v)}</dd></div>)}
        </dl>
      </section>

      <section className="sec" aria-label={T("Fotky z realizácie", "Fotky z realizace", "Project photos", "Fotos vom Projekt")}>
        <div className="rzd-gal">
          {r.photos.map((f, k) => <div key={f}>{fig(f, `${t}, ${p}, ${photo} ${k + 1}`, "rzd-f", true, k < 2)}</div>)}
        </div>
        <div className="sec-more rv">
          <a className="more" href={P(svc)}>{fmt(m(`common.nav.${svc}`))} {AR}</a>
        </div>
      </section>

      {others.length > 0 && (
        <section className="sec">
          <div className="sec-hd"><h2 className="h h2" data-split="">{fmt(T("Ďalšie {R}ealizácie", "Další {R}ealizace", "More {P}rojects", "Weitere {P}rojekte"))}</h2></div>
          {pcards(others, true)}
          {more(P("realizacie"), T("Všetky realizácie", "Všechny realizace", "All projects", "Alle Projekte"))}
        </section>
      )}

      {cta(r.group === "nove" ? "nove" : r.group === "prerabka" ? "prerabka" : "")}
    </Shell>
  );
}
