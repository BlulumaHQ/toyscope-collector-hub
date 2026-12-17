# ToyScope Collector Hub STATUS

最後更新：2026-12-17

## 一句話
ToyScope 的行銷落地頁 repo：掃描玩具、查原始日文名稱與各品相價值與歷史，並有收藏家社群可展示與買賣。App 本身在另一個 repo（toyscope-app），本 repo 只有落地頁與法律頁。

## 網址
- 落地頁：toyscope.app（來源：README）
- App：https://app.toyscope.app（所有「Open the app」按鈕都連過去）
- 圖片素材大部分直接引用 app.toyscope.app 的公開網址（README）

## 目前狀態：上線（公開 beta）
- 落地頁顯示 beta 期間全部免費；價格以「上線後方案」呈現（2026-11-17）。
- 付款：網頁版由 Paddle 當 merchant of record（2026-11-16）。
- repo 內沒有訪客數、註冊數或營收數字：要再確認。

## 技術
- TanStack Start（TypeScript）+ React 19 + Tailwind + bun，部署成 Cloudflare Worker `toyscope-collector-hub`（`wrangler.jsonc`，含 `nodejs_compat`）。
- 路由：`/`、`/privacy`、`/terms`、`/refunds`、`/support`。
- 文案在 `src/lib/i18n.tsx`，頁面內切換 EN、繁中、简中、ES、FR、KO、JA 共 7 種語言，並把訪客語言帶到 App 連結。
- Founder 名額從 Supabase 的 `founding_spots()` 函式即時讀取（只用公開的 publishable key，唯讀）。
- 追蹤與驗證：GA4、Search Console、Bing 驗證、sitemap.xml。
- SEO：SoftwareApplication + Organization JSON-LD、hero 圖與 App icon 的 alt 文字。

## 已完成
- 完整落地頁：hero（Hero工廠 H10，真實照片，2026-12-14）、How it works、App 手機畫面橫向捲動、展示牆、Founders 三個等級、Free vs Pro 比較表、FAQ、結尾 CTA、footer。
- 手機版：App 畫面一次滑一頁、循環並露出鄰頁、頁面圓點與滑動提示；堆疊式商店徽章。
- 真正的 Terms、Privacy、Refund 頁；support 頁。
- Founder 規則（2026-11-16 至 11-19）：Founder #1–20 Pro 永久免費；2026-12-15 前加入的 Founding 會員前 6 個月免費、之後永遠半價（目前 CA$24.99 / 年）；加入後 30 天內貼 1 張照片即鎖定。一般價 CA$49.99 / 年。
- 2026-12-12 UI 檢查：中文標題平衡換行、筆電第一屏看得到 hero CTA、圖片轉 WebP、beta 條與 footer 最小 14px、品牌化 404。

## 已知問題／要再確認
- Founding 優惠依程式碼在 2026-12-15 結束（`FOUNDING_DEADLINE`，溫哥華時間）。今天已過期，但落地頁文案仍多處寫「join before Dec 15」「Founding · join by Dec 15」。是否要改文案、延長或換成新的優惠：要再確認，repo 內沒有記載。
- README 最上方是最初的建站指令（設計稿與規格），不是目前狀態的說明。
- 連到 Supabase 的專案網址寫在 `src/lib/spots.ts`（公開 key，非機密）。

## 下一步
- repo 內沒有明確記載下一步。上面的 Founding 優惠結束後的文案處理是最明顯的待辦。

## 重要規則
- 不改寫已推送的 git 歷史（AGENTS.md）。
- 資料庫與產生的檔案由平台管理，不手動改 `supabase/migrations/` 或標示自動產生的檔案（AGENTS.md）。
- 不把 secret 值放進 repo。
- 頁面內 Privacy / Terms / Support 連結用站內路由。

詳細決定紀錄見 `DECISIONS.md`。
