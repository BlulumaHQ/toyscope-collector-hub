# ToyScope Collector Hub DECISIONS

新的放最上面。格式：`- YYYY-MM-DD：決定內容（為什麼）`。資料來源：README、AGENTS.md、commit 訊息、程式碼註解。

- 2026-12-14：首頁 hero 用 Hero工廠 H10 重做，換成真實照片，依裝置調整大小。
- 2026-12-12：UI 檢查：中文標題平衡換行（避免孤字）、筆電第一屏要看得到 hero CTA、圖片改 WebP、beta 條與 footer 文字最小 14px、404 套用品牌樣式。
- 2026-12-10：SEO 加 SoftwareApplication + Organization JSON-LD 與圖片 alt 文字。
- 2026-12-01：加入 GA4、Search Console 與 Bing 驗證、sitemap.xml。
- 2026-11-19：Founder 優惠改為：貼 1 張照片即鎖定、Founding 優惠開放到 2026-12-15，不設 200 名上限。
- 2026-11-18：比較表中「Share to Showcase」改為免費並移到 Scan 之上，勾號改綠色。
- 2026-11-17：落地頁與價格區標示 beta 期間全部免費，價格改成「上線後方案」呈現（7 種語言）。
- 2026-11-16：改用真正的 Terms、Privacy、Refund 頁，網頁版付款由 Paddle 當 merchant of record。
- 2026-11-16：定價：一般 CA$49.99 / 年，Founding CA$24.99 / 年，並加當地貨幣說明。
- 2026-11-16：Founder 規則：30 天內貼 10 張照片、終身半價、保留名額步驟（後於 11-19 簡化為 1 張照片）。
- 2026-11-16：頁面內語言切換從 EN、繁中、简中、ES、FR、KO 擴到加入日文；App 連結帶上訪客語言。
- 2026-11-16：Founder 名額從資料庫即時讀取。
- 2026-11-16：公開 beta 訊息、逐步的主畫面安裝教學、「幫我們測試」區塊。
- 2026-11-16：客服信箱統一為落地頁上顯示的 support 信箱；品牌藍色、更大的 logo 與新 App 截圖。
- 2026-11-13：以 TanStack Start 模板開始，11-16 建成落地頁與三個文字頁。

## 早期（日期不明）
- 落地頁是靜態行銷站，無自有後端，只有讀取 Founder 名額這一個 Supabase 唯讀呼叫（README 原始規格寫「no backend」，之後加了名額讀取）。
- 文案、版面、顏色依核准的參考設計重現，圖片使用 app.toyscope.app 的公開網址（README）。
- 不改寫已推送的 git 歷史（AGENTS.md）。
