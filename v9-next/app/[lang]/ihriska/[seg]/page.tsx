/* Ihriská pre segmenty: /<lang>/ihriska/<seg>/ (kaviarne, obchodné centrá, hotely, škôlky, aquaparky). Texty v lib/segmenty.ts. */
import Shell from "@/components/Shell";
import { absUrl, LANGS, toLang } from "@/lib/i18n";
import { homeCrumb, postup, SubLd, subMetadata, subUrl } from "@/lib/podstranky";
import { SEGMENTY, segment } from "@/lib/segmenty";
import { site } from "@/lib/v9";

type P = { params: Promise<{ lang: string; seg: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => SEGMENTY.map((s) => ({ lang, seg: s.slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, seg } = await params;
  const L = toLang(lang);
  const t = segment(seg)!.text[L];
  return subMetadata(L, `ihriska/${seg}`, t.title, t.description);
}

export default async function Segment({ params }: P) {
  const { lang, seg } = await params;
  const L = toLang(lang);
  const sg = segment(seg)!;
  const t = sg.text[L];
  const s = site(L);
  const { m, T, fmt, P, AR, btnDopyt, secHd, rows, pcards, more, faqSec, F, cta, why } = s;
  const url = subUrl(L, `ihriska/${seg}`);
  const faq = F(...sg.faq);
  const others = SEGMENTY.filter((x) => x.slug !== seg);

  return (
    <Shell s={s} page="ihriska" path={`ihriska/${seg}`}>
      <SubLd lang={L} url={url} title={t.title} description={t.description} faq={faq}
        service={{ name: t.service, description: t.description }}
        crumbs={[homeCrumb(s), [m("common.nav.ihriska"), absUrl(L, "ihriska")], [t.nav, url]]} />
      <section className="ph">
        <p className="eb rv" data-now=""><a href={P("ihriska")}>{fmt(m("common.nav.ihriska"))}</a></p>
        <h1 className="h h1" data-split="now">{fmt(t.h1)}</h1>
        <p className="lead rv" data-now="" data-d=".15">{fmt(t.lead)}</p>
        <div className="acts rv" data-now="" data-d=".25" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
          {btnDopyt("nove")}
          <a className="more" href="#postup">{fmt(T("Ako postupujeme", "Jak postupujeme", "How we work", "So gehen wir vor"))}</a>
        </div>
      </section>

      <section className="sec">
        {secHd(t.eb, t.intro.h, undefined, "01")}
        <div className="intro">
          <p className="lead rv">{fmt(t.intro.p[0])}</p>
          <p className="p rv" style={{ marginTop: "1em" }}>{fmt(t.intro.p[1])}</p>
        </div>
      </section>

      <section className="sec">
        {secHd(T("Čo dostanete", "Co dostanete", "What you get", "Was Sie bekommen"), t.points.h, undefined, "02")}
        {rows(t.points.items)}
      </section>

      <section className="sec" id="postup">
        {secHd(T("Postup", "Postup", "Process", "Ablauf"), T("Päť krokov po {O}dovzdanie", "Pět kroků k {P}ředání", "Five steps to {H}andover", "Fünf Schritte bis zur Über{G}abe"), undefined, "03")}
        {rows(postup(s))}
      </section>

      {why("04")}

      <section className="sec">
        {secHd(m("common.nav.realizacie"), T("Z našich {R}ealizácií", "Z našich {R}ealizací", "From our {P}rojects", "Aus unseren {P}rojekten"), undefined, "05")}
        {pcards(sg.rz, true)}
        {more(P("realizacie"), T("Všetky realizácie", "Všechny realizace", "All projects", "Alle Projekte"))}
      </section>

      {faqSec(faq, "06")}

      <section className="sec" aria-labelledby="seg-h">
        {secHd(T("Ďalšie prevádzky", "Další provozy", "Other venues", "Weitere Einrichtungen"), T("Ihriská na {M}ieru pre", "Hřiště na {M}íru pro", "Custom playgrounds {F}or", "Spielplätze nach {M}aß für"), "seg-h")}
        <ul className="seg-links rv">
          {others.map((o) => (
            <li key={o.slug}><a className="more" href={`${P("ihriska")}${o.slug}/`}>{fmt(o.text[L].nav)} {AR}</a></li>
          ))}
        </ul>
      </section>

      {cta("nove")}
    </Shell>
  );
}
