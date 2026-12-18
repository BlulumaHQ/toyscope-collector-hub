import { createFileRoute } from "@tanstack/react-router";
import { Nav, Footer } from "@/components/site";
import { useI18n } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { GG_AFFILIATE_ACTIVE, GG_CHECKED, GG_ITEMS, GG_NOINDEX, GG_TIERS, type GGItem, type GGTier } from "@/lib/gift-guide";

const TITLE = "Toy Gift Guide: Birthdays and Lunar New Year 2027 | ToyScope";
const DESC =
  "Fifteen toy picks at three budgets, up to $25, $50 and $100 CAD, for birthdays and Lunar New Year (Feb 6, 2027). Each price shows the store, the date we checked it and a link to the page.";

export const Route = createFileRoute("/gift-guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      ...(GG_NOINDEX ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: `${SITE_URL}/gift-guide` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/gift-guide` }],
  }),
  component: GiftGuide,
});

type L = "en" | "hant" | "hans";
const S = {
  en: {
    eyebrow: "Gift guide",
    h1: "Toy gifts by budget",
    lead: "Birthdays and Lunar New Year (Feb 6, 2027). Five picks each for up to $25, $50 and $100, all in Canadian dollars.",
    discTitle: "Affiliate disclosure",
    discNo: "ToyScope does not earn a commission from any link on this page today. The links go straight to the store's page. If that ever changes, this notice will say so before an affiliate link is added.",
    discYes: "Some links on this page are affiliate links. If you buy through them, ToyScope may earn a small commission at no extra cost to you.",
    prices: "Prices are in Canadian dollars (CAD), read from the store page named on each pick on",
    pricesTail: "They change often. Check the store page before you buy.",
    jump: "Jump to budget",
    upTo: "Up to",
    count: "5 picks",
    toConfirm: "Price to confirm",
    checked: "Checked",
    pageCopy: "page copy dated",
    ageLabel: "Age on store page",
    view: "View at",
    srcLabel: "Price source",
    notes: {
      preorderOos: "The store page showed this as pre-order and out of stock. Confirm it is available before you rely on it.",
      noPrice: "The store page did not show a price when we looked.",
      backorderJan21: "Store page says backorder, shipping by January 21, 2027.",
      exclusive: "Tagged Exclusives on LEGO.ca.",
    },
    appH: "Got the toy? Scan it with ToyScope.",
    appP: "Point your phone camera at a toy to see what it is and what it is worth in each condition. Free during the beta.",
    appCta: "Open ToyScope",
    foot: "Names and prices belong to the stores and brands. ToyScope is not affiliated with them.",
  },
  hant: {
    eyebrow: "禮物推薦",
    h1: "依預算挑玩具禮物",
    lead: "適合生日和農曆新年（2027 年 2 月 6 日）。$25、$50、$100 三個預算各 5 個選品，一律用加幣標價。",
    discTitle: "聯盟連結揭露",
    discNo: "目前本頁沒有任何連結會讓 ToyScope 獲得佣金，連結直接前往店家頁面。如果以後有變，會先在這裡說明，之後才加入聯盟連結。",
    discYes: "本頁部分連結為聯盟連結。透過連結購買，ToyScope 可能獲得少量佣金，您的價格不會因此增加。",
    prices: "價格為加幣（CAD），讀自每個選品標示的店家頁面，查詢日期",
    pricesTail: "價格常會變動，購買前請到店家頁面確認。",
    jump: "跳到預算",
    upTo: "",
    count: "5 個選品",
    toConfirm: "要再確認價格",
    checked: "查詢日期",
    pageCopy: "頁面存檔日期",
    ageLabel: "店家頁面標示年齡",
    view: "前往",
    srcLabel: "價格來源",
    notes: {
      preorderOos: "店家頁面顯示為預購且缺貨，下單前請先確認有貨。",
      noPrice: "查詢時店家頁面沒有顯示價格。",
      backorderJan21: "店家頁面標示缺貨預訂，預計 2027 年 1 月 21 日前出貨。",
      exclusive: "LEGO.ca 標示為 Exclusives。",
    },
    appH: "收到玩具後，用 ToyScope 掃一下。",
    appP: "用手機鏡頭對著玩具，就能看到它是什麼、各種品相值多少。測試期間免費。",
    appCta: "開啟 ToyScope",
    foot: "名稱與價格屬於各店家和品牌，ToyScope 與它們沒有關聯。",
  },
  hans: {
    eyebrow: "礼物推荐",
    h1: "按预算挑玩具礼物",
    lead: "适合生日和农历新年（2027 年 2 月 6 日）。$25、$50、$100 三个预算各 5 个选品，一律用加元标价。",
    discTitle: "联盟链接披露",
    discNo: "目前本页没有任何链接会让 ToyScope 获得佣金，链接直接前往店家页面。如果以后有变，会先在这里说明，之后才加入联盟链接。",
    discYes: "本页部分链接为联盟链接。通过链接购买，ToyScope 可能获得少量佣金，您的价格不会因此增加。",
    prices: "价格为加元（CAD），读自每个选品标示的店家页面，查询日期",
    pricesTail: "价格常会变动，购买前请到店家页面确认。",
    jump: "跳到预算",
    upTo: "",
    count: "5 个选品",
    toConfirm: "要再确认价格",
    checked: "查询日期",
    pageCopy: "页面存档日期",
    ageLabel: "店家页面标示年龄",
    view: "前往",
    srcLabel: "价格来源",
    notes: {
      preorderOos: "店家页面显示为预购且缺货，下单前请先确认有货。",
      noPrice: "查询时店家页面没有显示价格。",
      backorderJan21: "店家页面标示缺货预订，预计 2027 年 1 月 21 日前发货。",
      exclusive: "LEGO.ca 标示为 Exclusives。",
    },
    appH: "收到玩具后，用 ToyScope 扫一下。",
    appP: "用手机镜头对着玩具，就能看到它是什么、各种品相值多少。测试期间免费。",
    appCta: "打开 ToyScope",
    foot: "名称与价格属于各店家和品牌，ToyScope 与它们没有关联。",
  },
};

function pick(lang: string): L {
  if (lang === "zh-Hant") return "hant";
  if (lang === "zh-Hans") return "hans";
  return "en"; // other site languages fall back to English for this page
}

const money = (n: number) => `CA$${n.toFixed(2)}`;

function Pick({ it, s, l }: { it: GGItem; s: (typeof S)["en"]; l: L }) {
  return (
    <li className="gg-row">
      <div className="gg-main">
        <h3>{it.name}</h3>
        <p className="gg-meta">
          {it.brand ? <>{it.brand} · </> : null}
          {it.brand?.startsWith("LEGO") ? null : <>{it.retailer} · </>}
          {it.age ? <>{s.ageLabel}: {it.age}</> : null}
        </p>
        <p className="gg-blurb">{it.blurb[l]}</p>
        {it.note ? <p className="gg-note">{s.notes[it.note]}</p> : null}
      </div>
      <div className="gg-side">
        <div className={it.price === null ? "gg-price gg-tbc" : "gg-price"}>{it.price === null ? s.toConfirm : money(it.price)}</div>
        <p className="gg-check">
          {s.checked} {GG_CHECKED}
          {it.copyDate ? <> ({s.pageCopy} {it.copyDate})</> : null}
          <br />
          <a href={it.source} target="_blank" rel="noopener noreferrer">{s.srcLabel}</a>
        </p>
        <a className="gg-btn" href={it.buy} target="_blank" rel="noopener noreferrer">
          {s.view} {it.retailer}
        </a>
      </div>
    </li>
  );
}

function GiftGuide() {
  const { lang, appUrl } = useI18n();
  const l = pick(lang);
  const s = S[l];
  return (
    <div>
      <Nav />
      <main className="gg">
        <div className="wrap">
          <header className="gg-head">
            <p className="eyebrow">{s.eyebrow}</p>
            <h1 className="h1" style={{ fontSize: 56 }}>{s.h1}</h1>
            <p className="gg-lead">{s.lead}</p>
          </header>

          <aside className="gg-disc" aria-label={s.discTitle}>
            <b>{s.discTitle}</b>
            <p>{GG_AFFILIATE_ACTIVE ? s.discYes : s.discNo}</p>
            <p>{s.prices} {GG_CHECKED}. {s.pricesTail}</p>
          </aside>

          <nav className="gg-jump" aria-label={s.jump}>
            <span>{s.jump}</span>
            {GG_TIERS.map((t) => (
              <a key={t} href={`#under-${t}`}>{l === "en" ? `Up to $${t}` : `$${t} 以內`}</a>
            ))}
          </nav>

          {GG_TIERS.map((t: GGTier) => (
            <section key={t} id={`under-${t}`} className="gg-tier" aria-labelledby={`h-${t}`}>
              <div className="gg-tierhead">
                <h2 id={`h-${t}`} className="h2" style={{ fontSize: 36 }}>{l === "en" ? `Up to $${t}` : `$${t} 以內`}</h2>
                <span>{s.count}</span>
              </div>
              <ul className="gg-list">
                {GG_ITEMS.filter((i) => i.tier === t).map((it) => (
                  <Pick key={it.id} it={it} s={s} l={l} />
                ))}
              </ul>
            </section>
          ))}

          <section className="gg-app">
            <div>
              <h2 className="h2" style={{ fontSize: 30 }}>{s.appH}</h2>
              <p>{s.appP}</p>
            </div>
            <a href={appUrl} className="btn gg-appbtn">{s.appCta}</a>
          </section>
          <p className="gg-foot">{s.foot}</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
