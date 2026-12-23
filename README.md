# AI 學習指南（AI Learning Guide）

協助學生建立正確 AI 素養與獨立思考習慣的師生互動學習平台，包含學生端（課程單元、隨堂測驗、AI 使用指引、作業繳交、匿名師生對話、個人成長紀錄、校園活動）與教師管理端（總覽儀表板、作業批改、對話回覆、活動管理與新增）。

> 本專案目前為純前端 SPA（Single-Page Application），所有狀態與示範資料透過 `src/data/seedData.ts` 初始化，並儲存在瀏覽器 `localStorage`。

## 技術棧

- **框架**：React 19 + TypeScript 7
- **建置工具**：Vite 8（含 `@vitejs/plugin-react`）
- **樣式**：Tailwind CSS v4（`@tailwindcss/vite`）
- **字型與圖示**：Google Fonts（`Noto Sans TC`、`Mulish`、`Source Code Pro`、`Material Symbols Outlined`）
- **部署**：GitHub Actions + GitHub Pages

## 專案結構

```text
AI-Learning-Guide/
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages 自動建置與部署工作流程
├── design/                 # 設計稿 HTML 與原始提示參考
├── src/
│   ├── components/         # 共用介面元件（AppShell、Icon、Toast）
│   ├── data/seedData.ts    # 初始示範資料
│   ├── pages/              # 學生端與教師端各頁面元件
│   ├── store/useAppStore.ts# 前端狀態管理與 localStorage 持久化
│   ├── App.tsx             # 根元件與頁面切換邏輯
│   ├── index.css           # Tailwind CSS 與設計 Token
│   ├── main.tsx            # React 進入點
│   └── types.ts            # 共用 TypeScript 型別定義
├── .env.example            # 環境變數範本（未來串接後端或 API 用）
├── .gitignore              # Git 忽略規則
├── index.html              # HTML 入口
├── package.json            # 專案套件與指令設定
├── tsconfig.json           # TypeScript 設定
└── vite.config.ts          # Vite 建置與 base 路徑設定
```

## 本機開發

### 環境需求

- **Node.js**：`>= 20.19.0`（GitHub Actions 使用 Node.js 22）
- **npm**：隨 Node.js 安裝

### 安裝與啟動

```bash
# 1. 安裝相依套件
npm install

# 2. 啟動開發伺服器（預設 http://localhost:3000/）
npm run dev
```

> **Windows PowerShell 提示**：若執行 `npm` 時出現「因為這個系統上已停用指令碼執行，所以無法載入 `npm.ps1`」錯誤，請改用 `npm.cmd`（例如 `npm.cmd install`、`npm.cmd run dev`），或改用 CMD / Git Bash 執行。

### 常用指令（`package.json`）

| 指令 | 說明 |
| :--- | :--- |
| `npm run dev` | 啟動 Vite 開發伺服器（`--port=3000 --host=0.0.0.0`） |
| `npm run build` | 建置正式版靜態檔案至 `dist/` |
| `npm run preview` | 本機預覽正式版建置結果（`--port=4173`） |
| `npm run typecheck` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run lint` | 同 `typecheck`，相容原有指令名稱 |
| `npm run clean` | 跨平台刪除 `dist/` 建置輸出資料夾 |

## GitHub Actions 自動部署（GitHub Pages）

部署流程定義於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，會自動執行：

1. 檢出程式碼並設定 Node.js 22（啟用 npm 快取）
2. 透過 `actions/configure-pages@v5` 取得部署的 `base_path`
3. 執行 `npm ci` 安裝套件與 `npm run typecheck` 型別檢查
4. 以 `VITE_BASE_PATH` 動態指定 Vite `base` 路徑建置 `dist/`，並複製 `dist/index.html` 為 `dist/404.html` 作為備援
5. 上傳 `dist/` 並部署至 GitHub Pages

### 首次啟用步驟

1. 前往 GitHub 儲存庫的 **Settings → Pages**
2. 在 **Build and deployment → Source** 選擇 **GitHub Actions**
3. 將程式碼推送至 `main` 分支（或到 **Actions** 分頁手動觸發 **Deploy to GitHub Pages → Run workflow**）
4. 部署完成後即可於 Pages 顯示的網址存取（預設為 `https://xjia1109.github.io/AI-Learning-Guide/`）

> **環境變數說明**：目前應用不需要任何 API Key 或 Secrets 即可部署。若未來串接 Gemini API 或自建後端，建議透過後端代理呼叫，切勿將金鑰直接寫入前端或提交至 Git。

## `.gitignore` 忽略範圍說明

[`.gitignore`](.gitignore) 已排除以下不必要的資料夾、暫存檔與隱私檔：

- **相依套件**：`node_modules/`、`.pnp/`、`.yarn/*` 等
- **建置與測試產物**：`dist/`、`dist-ssr/`、`build/`、`out/`、`.vite/`、`*.tsbuildinfo`、`coverage/`、`playwright-report/`、`test-results/`
- **日誌檔案**：`logs/`、`*.log`、`npm-debug.log*`、`yarn-error.log*`、`pnpm-debug.log*` 等
- **環境變數與隱私憑證**：`.env`、`.env.*`、`.env*.local`（保留 `.env.example`）、`*.pem`、`*.key`、`*.crt`、`*.p12`、`*.pfx`、`*.jks`、`secrets/`、`*.secret`
- **編輯器設定**：`.vscode/*`（保留 `.vscode/extensions.json`）、`.idea/`、`*.suo`、`*.sw?` 等
- **作業系統與暫存檔**：`.DS_Store`、`Thumbs.db`、`Desktop.ini`、`$RECYCLE.BIN/`、`*.tmp`、`*.temp`、`*.bak`、`.cache/`
- **部署平台快取**：`.vercel/`、`.netlify/`、`.turbo/`、`.eslintcache`

> 提交前建議執行 `git status` 確認沒有誤加敏感檔案。

## 專案建置與設定記錄

### 2026-12-23

1. **重整 `package.json` 與 `vite.config.ts`**
   - 專案名稱由範本預設 `react-example` 更新為 `ai-learning-guide`，版本設為 `0.1.0`，補齊 `description` 與 `engines`（`node >= 20.19.0`）。
   - 將建置工具 `@tailwindcss/vite`、`@vitejs/plugin-react`、`vite` 移至 `devDependencies`，`dependencies` 僅保留執行期套件 `react`、`react-dom`。
   - 移除 `src/` 未使用的範本套件：`@google/genai`、`express`、`dotenv`、`@types/express`、`tsx`、`esbuild`、`autoprefixer`、`lucide-react`（若日後需整合後端或 Gemini API，可依需求重新安裝）。
   - 新增 `typecheck` 指令，並將 `clean` 改為跨平台 Node.js 指令（取代僅限類 Unix 的 `rm -rf`）。
   - `vite.config.ts` 新增 `base: process.env.VITE_BASE_PATH || '/'` 支援 GitHub Pages 子路徑部署；移除 `optimizeDeps.include` 中的 `lucide-react`；將 `__dirname` 改為 `import.meta.dirname` 消除 Vite 8 警告。
   - 執行 `npm.cmd install` 完成安裝（新增 43 個套件，共稽核 50 個套件，`0 vulnerabilities`）並產生 `package-lock.json`。
2. **驗證開發環境與建置**
   - `npm.cmd run typecheck`：通過，無型別錯誤。
   - `npm.cmd run build`：通過（`vite v8.4.5`），產出 `dist/index.html`、`dist/assets/index-*.css`、`dist/assets/index-*.js`。
   - `VITE_BASE_PATH=/AI-Learning-Guide/` 建置：通過且無警告，靜態資源路徑正確加上 `/AI-Learning-Guide/` 前綴。
   - `npm.cmd run clean`：確認成功清除 `dist/`。
   - 啟動 Vite 開發伺服器並探測本機 `http://127.0.0.1:3000/`、`/src/main.tsx`、`/src/App.tsx`：皆回傳 HTTP `200`，頁面含 `#root` 掛載點。
3. **新增 GitHub Actions 自動部署**
   - 建立 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，於推送至 `main` 分支或手動觸發時執行型別檢查、建置並部署至 GitHub Pages。
4. **擴充 `.gitignore`**
   - 補足相依套件、建置輸出、測試報告、日誌、`.env` 與憑證金鑰、IDE 設定、Windows/macOS 暫存檔及部署快取的忽略規則，並保留 `.env.example`。
5. **撰寫 `README.md`**
   - 整理專案介紹、本機啟動教學（含 Windows PowerShell 注意事項）、指令說明、GitHub Pages 部署步驟、`.gitignore` 規則與本次操作記錄。
