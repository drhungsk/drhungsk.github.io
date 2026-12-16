# 瑋的個人網站（草稿）

和 drccyeh.com 同一套架構（Astro 靜態網站），但只放瑋的個人資訊，沒有文章、分類與 RSS。
這個資料夾和 `personal-website/`（葉嘉琪醫師自己的網站）完全分開，互不影響。

## 要填的資料都在 `src/consts.ts`
- 空白欄位會在頁面上顯示虛線框的「待填」，給 AI 的結構化資料也會自動略過空白欄位。
- 只填使用者提供的內容。
- 照片放在 `public/images/`，再把路徑填到 `PERSON.image`。
- 配色在 `src/styles/global.css` 最上面一段（目前是暫定的深藍色）。

## 給 AI 讀的設定
- 每頁有 schema.org 結構化資料（Person、WebSite、ProfilePage）
- `/llms.txt`：給 AI 的網站說明
- `/sitemap.xml`、`/robots.txt`（允許搜尋引擎與常見 AI 爬蟲）

## 決定網域後
把 `astro.config.mjs`、`src/consts.ts`、`public/robots.txt` 裡的 `drhungsk.github.io` 換成瑋的網域，把 src/consts.ts 的 NOINDEX 改成 false，再加 `public/CNAME`（內容一行網域）。

## 指令
- `npm install`、`npm run dev`、`npm run build`
- `.github/workflows/deploy.yml` 會在推上 GitHub 後自動發布到 GitHub Pages。儲存庫：GitHub 組織 drhungsk 的 drhungsk.github.io（和 drccyeh 帳號完全分開）。
