// PDF・画像ワークスペース（/workspace/pdf・/workspace/image）の E2E 設定
//
// 実行手順:
//   1. 開発サーバーを起動する（例: npx next dev -p 3110）
//   2. WS_E2E_BASE=http://localhost:3110 npx playwright test -c playwright.workspace.config.ts
// 本番には向けない（ファイルは端末内で処理されるが、計測イベントが本番の GA4 に入るため）。
// インストール済みの Chrome を使い、端末の大きさ・タッチ・UA を切り替えて主要端末を再現する。
import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.WS_E2E_BASE ?? "http://localhost:3110";
if (/toolboxjp\.com/.test(baseURL)) throw new Error("本番には向けないでください（WS_E2E_BASE）");

export default defineConfig({
  testDir: "./e2e/workspace",
  timeout: 120_000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL,
    channel: "chrome",
    trace: "retain-on-failure",
    acceptDownloads: true,
  },
  projects: [
    { name: "iphone", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium", channel: "chrome" } },
    { name: "android", use: { ...devices["Pixel 7"], channel: "chrome" } },
    { name: "ipad", use: { ...devices["iPad (gen 7)"], defaultBrowserType: "chromium", channel: "chrome" } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
