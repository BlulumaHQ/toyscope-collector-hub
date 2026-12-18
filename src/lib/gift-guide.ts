// Gift guide data. Prices are copied from the retailer pages named in `source`, nothing is estimated.
// price === null means no current price could be read: the page shows "to confirm", never a number.
// Ages are shown only when the retailer page prints them (ageNote).

export const GG_CHECKED = "2026-12-18";
export const GG_EVENT_DATE = "2027-02-06";

/** Branch preview only. Flip to false (and add the route to public/sitemap.xml) when Sony approves go-live. */
export const GG_NOINDEX = true;

/** Affiliate status. Keep false until a programme is approved AND tracking links are added. */
export const GG_AFFILIATE_ACTIVE = false;

export type GGTier = 25 | 50 | 100;

export type GGItem = {
  id: string;
  tier: GGTier;
  name: string;
  brand?: string;
  retailer: string;
  price: number | null;
  /** Age as printed on the retailer page, e.g. "7+". */
  age?: string;
  /** Page said something that affects buying (backorder, pre-order, tag). Key into the dictionary. */
  note?: "preorderOos" | "noPrice" | "backorderJan21" | "exclusive";
  /** Plain retailer product link. No affiliate parameters. */
  buy: string;
  /** Page the price was read from. */
  source: string;
  /** Date of the stored page copy when it differs from GG_CHECKED. */
  copyDate?: string;
  blurb: { en: string; hant: string; hans: string };
};

const LEGO = "https://www.lego.com/en-ca/product/";
const LEGO_U25 = "https://www.lego.com/en-ca/categories/price-under-25-cad";
const LEGO_25_50 = "https://www.lego.com/en-ca/categories/price-25-50-cad";
const LEGO_BDAY = "https://www.lego.com/en-ca/gifts/birthday-gifts";

export const GG_ITEMS: GGItem[] = [
  // ---- up to $25
  {
    id: "needoh-candy-swirl",
    tier: 25,
    name: "NeeDoh Candy Swirl Nice Cube",
    retailer: "Indigo",
    price: 9.0,
    note: "preorderOos",
    buy: "https://www.indigo.ca/products/candy-swirl-nice-cube-needoh",
    source: "https://www.indigo.ca/products/candy-swirl-nice-cube-needoh",
    blurb: {
      en: "A squishy fidget cube that fits in a birthday card envelope.",
      hant: "可以捏的方塊玩具，放得進生日卡的信封。",
      hans: "可以捏的方块玩具，放得进生日卡的信封。",
    },
  },
  {
    id: "lego-hamster-31376",
    tier: 25,
    name: "Cute Hamster with a Flower",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 12.99,
    age: "7+",
    buy: LEGO + "cute-hamster-with-a-flower-31376",
    source: LEGO_U25,
    blurb: {
      en: "A small build for a kid who likes animals.",
      hant: "給喜歡動物的孩子，小小一盒就能拼完。",
      hans: "给喜欢动物的孩子，小小一盒就能拼完。",
    },
  },
  {
    id: "lego-toucan-31173",
    tier: 25,
    name: "Wild Animals: Tropical Toucan",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 17.99,
    age: "7+",
    buy: LEGO + "wild-animals-tropical-toucan-31173",
    source: LEGO_U25,
    blurb: {
      en: "A bright bird to build, then keep on the desk.",
      hant: "顏色鮮豔的鳥，拼好後可以擺在書桌上。",
      hans: "颜色鲜艳的鸟，拼好后可以摆在书桌上。",
    },
  },
  {
    id: "lego-retro-console-31380",
    tier: 25,
    name: "Retro Gaming Console",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 24.99,
    age: "8+",
    buy: LEGO + "retro-gaming-console-31380",
    source: LEGO_U25,
    blurb: {
      en: "For the kid, or the adult, who likes old game hardware.",
      hant: "給喜歡老遊戲主機的孩子，或大人。",
      hans: "给喜欢老游戏主机的孩子，或大人。",
    },
  },
  {
    id: "pokemon-30th-mini-tin",
    tier: 25,
    name: "Pokémon TCG: 30th Celebration Mini Tin (random art)",
    brand: "Pokémon",
    retailer: "Best Buy Canada",
    price: null,
    note: "noPrice",
    buy: "https://www.bestbuy.ca/en-ca/product/pokemon-tcg-30th-celebration-mini-tin-random-art/20192918",
    source: "https://www.bestbuy.ca/en-ca/product/pokemon-tcg-30th-celebration-mini-tin-random-art/20192918",
    copyDate: "2026-12-15",
    blurb: {
      en: "A small tin for a card collector. Check the price on the store page: it was not shown when we looked.",
      hant: "給收卡的人的小鐵盒。查價時店家頁面沒有顯示價格，請到店家頁面確認。",
      hans: "给收卡的人的小铁盒。查价时店家页面没有显示价格，请到店家页面确认。",
    },
  },

  // ---- up to $50
  {
    id: "lego-time-machine-77256",
    tier: 50,
    name: "Time Machine from Back to the Future",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 34.99,
    age: "9+",
    buy: LEGO + "time-machine-from-back-to-the-future-77256",
    source: LEGO_25_50,
    copyDate: "2026-12-14",
    blurb: {
      en: "A small movie car for a fan of the films.",
      hant: "給電影迷的小型電影座駕。",
      hans: "给电影迷的小型电影座驾。",
    },
  },
  {
    id: "lego-bike-van-60512",
    tier: 50,
    name: "Mountain Bike Adventure Van",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 27.99,
    age: "7+",
    buy: LEGO + "mountain-bike-adventure-van-60512",
    source: LEGO_25_50,
    copyDate: "2026-12-14",
    blurb: {
      en: "A van and bikes for a kid who plays out stories.",
      hant: "一台車加幾輛單車，適合會自己編故事的孩子。",
      hans: "一台车加几辆单车，适合会自己编故事的孩子。",
    },
  },
  {
    id: "lego-red-panda-31394",
    tier: 50,
    name: "Cute Animals: Red Panda",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 42.99,
    age: "8+",
    buy: LEGO + "cute-animals-red-panda-31394",
    source: LEGO_25_50,
    copyDate: "2026-12-14",
    blurb: {
      en: "A red panda to build, small enough for a shelf.",
      hant: "拼出一隻小熊貓，大小剛好放書架。",
      hans: "拼出一只小熊猫，大小刚好放书架。",
    },
  },
  {
    id: "lego-supra-77260",
    tier: 50,
    name: "The Fast and The Furious Toyota Supra MK4",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 42.99,
    age: "10+",
    buy: LEGO + "the-fast-and-the-furious-toyota-supra-mk4-77260",
    source: LEGO_25_50,
    copyDate: "2026-12-14",
    blurb: {
      en: "A car model for a teen who follows the films.",
      hant: "給看這系列電影的青少年的車模。",
      hans: "给看这系列电影的青少年的车模。",
    },
  },
  {
    id: "lego-yoda-bust-75438",
    tier: 50,
    name: "Yoda™ Bust",
    brand: "LEGO Star Wars",
    retailer: "LEGO.ca",
    price: 49.99,
    age: "18+",
    buy: LEGO + "yoda-bust-75438",
    source: LEGO_25_50,
    copyDate: "2026-12-14",
    blurb: {
      en: "A display piece for a grown-up Star Wars collector, just under the $50 line.",
      hant: "給成年星際大戰收藏者的擺設，剛好在 $50 以內。",
      hans: "给成年星球大战收藏者的摆设，刚好在 $50 以内。",
    },
  },

  // ---- up to $100
  {
    id: "lego-segagenesis-40926",
    tier: 100,
    name: "SEGA® Genesis™ Console",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 54.99,
    age: "12+",
    note: "exclusive",
    buy: LEGO + "sega-genesis-console-40926",
    source: LEGO_BDAY,
    blurb: {
      en: "A console to build for a retro-game fan.",
      hant: "給復古遊戲迷的主機積木。",
      hans: "给复古游戏迷的主机积木。",
    },
  },
  {
    id: "lego-love-birds-21365",
    tier: 100,
    name: "Love Birds",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 64.99,
    age: "18+",
    note: "backorderJan21",
    buy: LEGO + "love-birds-21365",
    source: LEGO_BDAY,
    blurb: {
      en: "A display build for an adult. The page says backorder, so order early.",
      hant: "給成人的擺設積木。頁面標示缺貨預訂，要早點下單。",
      hans: "给成人的摆设积木。页面标示缺货预订，要早点下单。",
    },
  },
  {
    id: "lego-game-boy-72046",
    tier: 100,
    name: "Game Boy™",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 79.99,
    age: "18+",
    buy: LEGO + "game-boy-72046",
    source: LEGO_BDAY,
    blurb: {
      en: "For an adult who grew up with the handheld.",
      hant: "給從小玩這台掌機長大的大人。",
      hans: "给从小玩这台掌机长大的大人。",
    },
  },
  {
    id: "lego-pink-bouquet-10342",
    tier: 100,
    name: "Pretty Pink Flower Bouquet",
    brand: "LEGO",
    retailer: "LEGO.ca",
    price: 79.99,
    age: "18+",
    buy: LEGO + "pretty-pink-flower-bouquet-10342",
    source: LEGO_BDAY,
    blurb: {
      en: "A bouquet that does not wilt, for a birthday or a visit.",
      hant: "不會枯萎的花束，生日或拜年探訪都適合。",
      hans: "不会枯萎的花束，生日或拜年探访都适合。",
    },
  },
  {
    id: "lego-stitch-43249",
    tier: 100,
    name: "Stitch",
    brand: "LEGO Disney",
    retailer: "LEGO.ca",
    price: 84.99,
    age: "9+",
    buy: LEGO + "stitch-43249",
    source: LEGO + "stitch-43249",
    blurb: {
      en: "A Stitch to build and then display.",
      hant: "拼好之後可以直接擺著的 Stitch。",
      hans: "拼好之后可以直接摆着的 Stitch。",
    },
  },
];

export const GG_TIERS: GGTier[] = [25, 50, 100];
