import { createFileRoute } from "@tanstack/react-router";
import { Nav, Footer, PhoneMockup, StoreBadges } from "@/components/site";
import { SITE_URL } from "@/lib/site";
import { useI18n, DICTS } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import { INSTALL } from "@/lib/i18n-install";
import { InstallSection } from "@/components/install";
import { ShotCarousel } from "@/components/shots";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { HeroStage } from "@/components/hero-stage";
import type { HeroSlide } from "@/components/hero-stage";
import { fill, foundingDaysLeft } from "@/lib/spots";

const TITLE = "ToyScope — Scan any toy. Know what it's worth.";
const DESC = "ToyScope is a toy scanner app: scan any toy to see what it is, its original Japanese name and what it's worth in every condition. Free to start.";

/** FAQ shown on the page for a language — the FAQPage schema uses the English list. */
function faqList(lang: Lang): [string, string][] {
  const x = INSTALL[lang];
  const list: [string, string][] = DICTS[lang].faq.items.map((it, i) => (i === 3 ? [x.faqQ, x.faqA] : it));
  list.push([x.bugQ, x.bugA]);
  return list;
}
const OG = "https://toyscope.app/brand/og-image.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: OG },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: "ToyScope",
              url: "https://toyscope.app",
              description: DESC,
              applicationCategory: "LifestyleApplication",
              operatingSystem: "iOS, Android, Web (installable web app)",
              image: OG,
              publisher: { "@id": "https://toyscope.app/#organization" },
            },
            {
              "@type": "FAQPage",
              "@id": "https://toyscope.app/#faq",
              mainEntity: faqList("en").map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
            {
              "@type": "Organization",
              "@id": "https://toyscope.app/#organization",
              name: "ToyScope",
              url: "https://toyscope.app",
              logo: "https://toyscope.app/icon-512.png",
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const col = { display: "flex", flexDirection: "column" } as const;
const lead = { margin: 0, color: "var(--muted)", fontSize: 18, lineHeight: 1.55 } as const;
const card = { background: "#fff", color: "var(--ink)", borderRadius: 16, boxShadow: "0 20px 40px rgba(0,0,0,.35)", position: "absolute" } as const;
const svg = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const shotImgs: [string, string][] = [
  ["scan", "Scan screen with the camera pointed at a Transformers Optimus Prime"],
  ["result", "Scan result screen"],
  ["value", "Value and condition screen"],
  ["showcase", "Showcase feed"],
  ["market", "Marketplace screen"],
  ["item", "Listing detail screen"],
  ["profile", "Collector profile screen"],
];
const listings: [string, string, string, string, string][] = [
  ["t62", "DX Popynica Gatcha Spartan", "DX Popynica Gatcha Spartan", "$1,760", "@retro_rina · Tokyo"],
  ["t73", "Sun Vulcan Godaikin", "Sun Vulcan (Godaikin)", "$935", "@sentai_seoul · Seoul"],
  ["t78", "Vintage Barbie number 3 doll", "Vintage Barbie #3 Doll", "$1,760", "@barbie_vault · Montréal"],
];
const cmpOrder = [0, 1, 2, 4, 3, 5];
const cmpFree = [true, true, true, false, true, false];

// Hero工廠 H10 Editorial Cover. Beta bar + nav above the hero: 165px on phones, 121px from lg (measured), so the next section still peeks.
const HERO_H = "h-[max(440px,min(560px,calc(100svh-285px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-185px)))]";
const heroBlue = { background: "var(--blue)", color: "#fff", fontSize: 17, padding: "16px 26px", borderRadius: 14, minHeight: 52 } as const;
const heroGhost = { background: "rgba(255,255,255,.08)", color: "#fff", fontSize: 17, padding: "16px 24px", borderRadius: 14, border: "1px solid rgba(255,255,255,.22)", minHeight: 52 } as const;

function IssueLine({ no, label }: { no: string; label: string }): ReactNode {
  return (
    <div data-hero-in className="ts-issue"><span>Nº {no}</span><i /><span>{label}</span><i /><span>toyscope.app</span></div>
  );
}

function PageCopy({ no, eyebrow, title, body, cta, href, ghost }: { no: string; eyebrow: string; title: string; body: string; cta: string; href: string; ghost?: { label: string; href: string } }): ReactNode {
  return (
    <div className="wrap ts-page">
      <div className="ts-pno" aria-hidden="true">{no}</div>
      <IssueLine no={no} label={eyebrow} />
      <h2 data-hero-title className="ts-h">{title}</h2>
      <p data-hero-in className="ts-lead">{body}</p>
      <div data-hero-in style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a href={href} className="btn" style={heroBlue}>{cta}</a>
        {ghost !== undefined && <a href={ghost.href} className="btn ts-ghost" style={heroGhost}>{ghost.label}</a>}
      </div>
    </div>
  );
}

function HeroSlider(): ReactNode {
  const { t, appUrl, lang } = useI18n();
  const x = INSTALL[lang];
  const slides = useMemo((): Array<HeroSlide> => [
    {
      kind: "designed", canvas: "none", reveal: "fade", textFx: "chars",
      content: (
        <div className="wrap ts-cover">
          <IssueLine no="01" label={x.heroPill} />
          <div className="ts-mast" aria-hidden="true">TOY<span>SCOPE</span></div>
          <div className="ts-cover-grid">
            <div className="ts-cover-copy">
              <h1 data-hero-title className="ts-h1"><span className="a">{t.hero.h1a}</span> <span className="b">{t.hero.h1b}</span></h1>
              <p data-hero-in className="ts-lead ts-hide-sm">{t.hero.lead}</p>
              <div data-hero-in style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href={appUrl} className="btn" style={heroBlue}>{x.heroCta}</a>
                <a href="#install" className="btn ts-ghost" style={heroGhost}>{x.heroHow}</a>
              </div>
            </div>
            <figure data-hero-in className="ts-cover-photo">
              <img src="/images/shelves/c19.webp" alt="Vintage Japanese toy collection on a shelf" width={619} height={1100} />
              <figcaption className="ts-tag" style={{ top: 22, left: -34 }}><small>{t.hero.origName}</small><b style={{ fontFamily: "var(--font-jp)" }}>ポピニカ コンドルアタッカー</b></figcaption>
              <figcaption className="ts-tag" style={{ bottom: 26, right: -30 }}><small>{t.hero.mint}</small><b>$500–700</b></figcaption>
            </figure>
          </div>
        </div>
      ),
    },
    {
      kind: "photo", src: "/images/shelves/collector-display-room-vintage-robots.webp", alt: "Collector display room with vintage Japanese robot toys on lit glass shelves", reveal: "shutters", textFx: "lines",
      content: <PageCopy no="02" eyebrow={t.showcase.eyebrow} title={t.showcase.h2} body={t.showcase.p} cta={t.showcase.browse.replace(/\s*→$/u, "")} href={appUrl} ghost={{ label: x.heroHow, href: "#install" }} />,
    },
    {
      kind: "photo", src: "/images/toys/t78.webp", alt: "Vintage Barbie number 3 doll with her box", reveal: "circle", textFx: "blur",
      content: (
        <div className="relative h-full">
          <PageCopy no="03" eyebrow={t.market.eyebrow} title={t.market.h2} body={t.market.p} cta={x.heroCta} href={appUrl} />
          <div data-hero-in className="ts-tag ts-listing"><small>{t.market.forSale} · @barbie_vault · Montréal</small><b>Vintage Barbie #3 Doll</b><span>$1,760</span></div>
        </div>
      ),
    },
    {
      kind: "designed", canvas: "none", reveal: "diagonal", textFx: "words",
      content: (
        <div className="relative h-full">
          <PageCopy no="04" eyebrow={t.built.eyebrow} title={t.built.h2} body={`${t.built.f1p}${/^(zh|ja)/u.test(lang) ? "" : " "}${t.built.f2p}`} cta={x.heroCta} href={appUrl} />
          <div data-hero-in className="ts-sheet" aria-hidden="true">
            {([["c07", "Capsule Chogokin and Sentai figures on a collector's shelf"], ["c10", "Mazinger Z and Great Mazinger toys on a shelf"], ["c17", "Voltron and the Power Rangers Command Center on a shelf"], ["c20", "Popynica boxes and the Skytank on a shelf"]] as const).map(([c, alt]) => <img key={c} src={`/images/shelves/${c}.webp`} alt={alt} width={619} height={1100} loading="lazy" />)}
          </div>
        </div>
      ),
    },
  ], [t, x, appUrl, lang]);
  return (
    <HeroStage
      slides={slides}
      className={`ts-hero ${HERO_H}`}
      overlay="var(--ts-hero-overlay)"
      designedBg="radial-gradient(90% 110% at 85% 30%, #1b2442 0%, #0D1017 60%)"
      accent="#8EA2DD"
    />
  );
}

function Index() {
  const { t, appUrl, lang } = useI18n();
  const x = INSTALL[lang];
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  useEffect(() => { setDaysLeft(foundingDaysLeft()); }, []);
  const faqs = faqList(lang);
  return (
    <div style={{ width: "100%" }}>
      <Nav />
      {/* HERO — Hero工廠 H10 Editorial Cover */}
      <HeroSlider key={lang} />

      <InstallSection />

      {/* HOW */}
      <div id="how" style={{ padding: "96px 0" }}>
        <div className="wrap" style={{ ...col, gap: 48 }}>
          <div style={{ ...col, gap: 12, maxWidth: 640 }}>
            <div className="eyebrow">{t.how.eyebrow}</div>
            <h2 className="h2">{t.how.h2}</h2>
          </div>
          <div className="three">
            <div className="step">
              <img loading="lazy" src={"/images/toys/t08.webp"} alt="Boxed 1978 Popynica toy photographed for scanning" style={{ width: "100%", height: 240, objectFit: "cover", display: "block" }} />
              <div className="step-body"><div className="n">01</div><h3>{t.how.s1t}</h3><p>{t.how.s1p}</p></div>
            </div>
            <div className="step">
              <div style={{ height: 240, background: "#EEF1F7", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
                <img loading="lazy" src={"/images/app/value.webp"} alt="ToyScope result screen showing the toy's details" style={{ width: 230, borderRadius: "22px 22px 0 0", display: "block", boxShadow: "0 10px 30px rgba(18,20,26,.15)" }} />
              </div>
              <div className="step-body"><div className="n">02</div><h3>{t.how.s2t}</h3><p>{t.how.s2p}</p></div>
            </div>
            <div className="step">
              <div style={{ height: 240, background: "var(--dark)", padding: 22, boxSizing: "border-box", ...col, justifyContent: "center", gap: 8, color: "#fff" }}>
                <div className="vrow"><span>{t.how.broken}</span><span>$40–70</span></div>
                <div className="vrow"><span>{t.how.looseGood}</span><span>$120–180</span></div>
                <div className="vrow"><span>{t.how.looseComplete}</span><span>$180–250</span></div>
                <div className="vrow" style={{ fontSize: 15, color: "#fff", fontWeight: 700, background: "rgba(56,81,163,.45)", margin: "0 -10px", padding: "6px 10px", borderRadius: 8 }}><span>{t.how.boxedYours}</span><span>$250–450</span></div>
                <div className="vrow"><span>{t.how.mint}</span><span>$500–700</span></div>
              </div>
              <div className="step-body"><div className="n">03</div><h3>{t.how.s3t}</h3><p>{t.how.s3p}</p></div>
            </div>
          </div>
        </div>
      </div>

      {/* INSIDE */}
      <div style={{ background: "#E9ECF3", padding: "96px 0 72px", overflow: "hidden" }}>
        <div className="wrap" style={{ ...col, gap: 40 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap" }}>
            <div style={{ ...col, gap: 12, maxWidth: 640 }}>
              <div className="eyebrow">{t.inside.eyebrow}</div>
              <h2 className="h2">{t.inside.h2}</h2>
            </div>
            <div className="swipe-desk" style={{ color: "var(--muted)", fontSize: 14 }}>{t.inside.swipe}</div>
          </div>
          <ShotCarousel swipeLabel={t.inside.swipe} shots={shotImgs.map(([img, alt], i) => ({ img, alt, title: t.inside.shots[i]?.[0] ?? "", text: t.inside.shots[i]?.[1] ?? "" }))} />
        </div>
      </div>

      {/* WHAT YOU GET */}
      <div style={{ background: "#fff", padding: "96px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap two">
          <div style={{ ...col, gap: 28 }}>
            <div style={{ ...col, gap: 12 }}>
              <div className="eyebrow">{t.built.eyebrow}</div>
              <h2 className="h2">{t.built.h2}</h2>
            </div>
            <div style={{ ...col, gap: 20 }}>
              <div className="feat"><div className="ico" style={{ fontFamily: "var(--font-jp)", fontWeight: 700 }}>あ</div><div><h3>{t.built.f1t}</h3><p>{t.built.f1p}</p></div></div>
              <div className="feat"><div className="ico"><svg {...svg}><path d="M12 8v4l3 2" /><circle cx="12" cy="12" r="9" /></svg></div><div><h3>{t.built.f2t}</h3><p>{t.built.f2p}</p></div></div>
              <div className="feat"><div className="ico"><svg {...svg}><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" /><path d="M9 12l2 2 4-4" /></svg></div><div><h3>{t.built.f3t}</h3><p>{t.built.f3p}</p></div></div>
              <div className="feat"><div className="ico"><svg {...svg}><path d="M4 7h16M4 12h16M4 17h10" /></svg></div><div><h3>{t.built.f4t}</h3><p>{t.built.f4p}</p></div></div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <PhoneMockup width={320} src={"/images/app/value.webp"} alt="ToyScope value screen with condition, confidence and missing accessories" />
          </div>
        </div>
      </div>

      {/* SHOWCASE */}
      <div id="showcase" style={{ padding: "96px 0" }}>
        <div className="wrap" style={{ ...col, gap: 40 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap" }}>
            <div style={{ ...col, gap: 12, maxWidth: 640 }}>
              <div className="eyebrow">{t.showcase.eyebrow}</div>
              <h2 className="h2">{t.showcase.h2}</h2>
              <p style={lead}>{t.showcase.p}</p>
            </div>
            <a href={appUrl} style={{ color: "var(--blue)", fontWeight: 600, textDecoration: "none", fontSize: 16, minHeight: 44, display: "inline-flex", alignItems: "center" }}>{t.showcase.browse}</a>
          </div>
          <div className="gallery">
            <div className="g-tall"><img loading="lazy" src={"/images/shelves/c19.webp"} alt="A shelf of Gatchaman toys" /><span className="pill" style={{ left: 12, bottom: 12, background: "rgba(0,0,0,.6)", fontWeight: 600, padding: "5px 10px" }}>@sonykun · {t.showcase.notForSale}</span></div>
            <div className="g-wide"><img loading="lazy" src={"/images/shelves/c04.webp"} alt="Metal Hero bikes and a Space Sheriff base" /></div>
            <div><img loading="lazy" src={"/images/shelves/c07.webp"} alt="Capsule Chogokin and Sentai figures" /></div>
            <div><img loading="lazy" src={"/images/shelves/c01.webp"} alt="VF-1S and Jetfire side by side" /></div>
            <div><img loading="lazy" src={"/images/shelves/c11.webp"} alt="Bioman base, Battle Fever and Goranger" /><span className="pill" style={{ left: 12, bottom: 12, background: "var(--gold-d)", padding: "5px 10px" }}>{t.showcase.offers}</span></div>
            <div className="g-wide"><img loading="lazy" src={"/images/shelves/c17.webp"} alt="Voltron and the Power Rangers Command Center" /></div>
            <div><img loading="lazy" src={"/images/shelves/c10.webp"} alt="Mazinger Z and Great Mazinger" /></div>
            <div><img loading="lazy" src={"/images/shelves/c20.webp"} alt="Popynica boxes and the Skytank" /></div>
          </div>
        </div>
      </div>

      {/* MARKETPLACE */}
      <div style={{ background: "#fff", padding: "96px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap" style={{ ...col, gap: 40 }}>
          <div style={{ ...col, gap: 12, maxWidth: 680 }}>
            <div className="eyebrow">{t.market.eyebrow}</div>
            <h2 className="h2">{t.market.h2}</h2>
            <p style={lead}>{t.market.p}</p>
          </div>
          <div className="listings">
            {listings.map(([img, alt, name, price, who]) => (
              <div className="listing" key={img}>
                <div style={{ position: "relative" }}><img loading="lazy" src={`/images/toys/${img}.webp`} alt={alt} /><span className="pill" style={{ left: 12, top: 12, background: "#16A34A" }}>{t.market.forSale}</span></div>
                <div style={{ padding: "16px 18px", ...col, gap: 4 }}>
                  <div style={{ fontWeight: 600 }}>{name}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700 }}>{price}</div>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>{who}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOUNDERS */}
      <div id="founders" style={{ background: "var(--dark)", color: "#fff", padding: "104px 0" }}>
        <div className="wrap" style={{ ...col, gap: 48 }}>
          <div style={{ ...col, gap: 12, maxWidth: 720 }}>
            <div className="eyebrow" style={{ color: "var(--gold)" }}>{t.founders.eyebrow}</div>
            <h2 className="h2" style={{ fontSize: 48, lineHeight: 1.05 }}>{t.founders.h2}</h2>
            <p style={{ ...lead, color: "#B7BDCB" }}>{t.founders.p}</p>
            <div className="betafree"><span className="ck" aria-hidden="true">✓</span><span>{x.betaFree}</span></div>
          </div>
          <div className="three">
            <div className="tier" style={{ background: "linear-gradient(180deg, #2A2210, #17140C)", border: "1px solid rgba(251,191,36,.45)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="badge" style={{ background: "#FEF3C7", color: "#92400E" }}>{t.founders.t1badge}</span><span style={{ color: "var(--gold)", fontWeight: 700, fontSize: 14 }}>{t.founders.t1left}</span></div>
              <div className="big">{t.founders.t1big}</div>
              <p style={{ color: "#D6CDB4" }}>{t.founders.t1p}</p>
              <div className="bar"><div style={{ width: "100%", background: "var(--gold)" }} /></div>
            </div>
            <div className="tier" style={{ background: "#161A24", border: "1px solid rgba(142,162,221,.45)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="badge" style={{ background: "#E0E7FF", color: "#3730A3" }}>{t.founders.t2badge}</span><span style={{ color: "#9DB0FF", fontWeight: 700, fontSize: 14 }}>{daysLeft === null ? "" : fill(t.founders.t2left, daysLeft)}</span></div>
              <div className="big">{t.founders.t2big}</div>
              <p style={{ color: "#B7BDCB" }}>{t.founders.t2p}</p>
                          </div>
            <div className="tier" style={{ background: "#12151D", border: "1px solid rgba(255,255,255,.12)" }}>
              <div style={{ display: "flex" }}><span className="badge" style={{ background: "rgba(255,255,255,.1)", color: "#C9CEDA" }}>{t.founders.t3badge}</span></div>
              <div className="big">{t.founders.t3big}</div>
              <p style={{ color: "#B7BDCB" }}>{t.founders.t3p}</p>
            </div>
          </div>
          <div className="keep">
            <div className="keep-head">
              <h3>{t.founders.keepTitle}</h3>
              <div className="keep-demo" aria-hidden="true">
                <span>{t.founders.keepBar}</span>
                <div className="keep-bar"><div style={{ width: "100%" }} /></div>
              </div>
            </div>
            <ol>
              {t.founders.keep.map((k, i) => (
                <li key={i}><span className="n">{i + 1}</span><span>{k}</span></li>
              ))}
            </ol>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <a href={appUrl} className="btn" style={{ background: "var(--gold)", color: "#1A1406", fontWeight: 700, fontSize: 17, padding: "16px 28px", borderRadius: 14, minHeight: 52 }}>{t.founders.cta}</a>
            <span style={{ color: "#8D94A5", fontSize: 14 }}>{t.founders.note}</span>
          </div>
        </div>
      </div>

      {/* FREE VS PRO */}
      <div style={{ padding: "96px 0" }}>
        <div className="wrap" style={{ ...col, gap: 32 }}>
          <h2 className="h2" style={{ fontSize: 40, lineHeight: 1.2 }}>{t.cmp.h2}</h2>
          <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 22, overflow: "hidden" }}>
            <div className="cmp" style={{ background: "var(--page)", fontWeight: 700, fontSize: 14, borderBottom: "1px solid var(--line)" }}><div /><div>{t.cmp.free}</div><div style={{ color: "var(--blue)" }}>{t.cmp.pro}</div></div>
            {cmpOrder.map((i) => { const f = t.cmp.rows[i]; return (
              <div className="cmp" key={i}><div>{f}</div>{cmpFree[i] ? <div><span className="cmpok">✓</span></div> : <div className="no">—</div>}<div><span className="cmpok">✓</span>{i === 3 ? " " + t.cmp.upTo30.replace(/^✓\s*/, "") : ""}</div></div>
            )})}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div id="faq" style={{ background: "#fff", padding: "96px 0", borderTop: "1px solid var(--line)" }}>
        <div className="wrap" style={{ ...col, gap: 36 }}>
          <h2 className="h2" style={{ fontSize: 40, lineHeight: 1.2 }}>{t.faq.h2}</h2>
          <div className="faq">
            {faqs.map(([q, a]) => (<div key={q}><h3>{q}</h3><p>{a}</p></div>))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: "var(--blue)", color: "#fff", padding: "80px 0" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <div style={{ ...col, gap: 10, maxWidth: 620 }}>
            <h2 className="h2" style={{ lineHeight: 1.05 }}>{t.cta.h2}</h2>
            <p style={{ margin: 0, fontSize: 18, color: "#DCE2F4" }}>{t.cta.p}</p>
          </div>
          <a href={appUrl} className="btn" style={{ background: "#fff", color: "var(--blue)", fontWeight: 700, fontSize: 17, padding: "16px 28px", borderRadius: 14, minHeight: 52 }}>{t.cta.btn}</a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
