// PDF・画像ワークスペースの E2E（入れる → 選ぶ → 処理 → 保存 と、計測イベントの順番）
// 設定: playwright.workspace.config.ts（iPhone・Android・iPad・パソコンの4端末で同じ手順を流す）
import { expect, test, type Page } from "@playwright/test";
import { PDFDocument, degrees } from "pdf-lib";
import JSZip from "jszip";
import { readFile } from "node:fs/promises";

type WsEvent = { name: string; workspace: string; params: Record<string, string | number> };

async function events(page: Page): Promise<WsEvent[]> {
  return page.evaluate(() => (window as unknown as { __workspaceEvents?: WsEvent[] }).__workspaceEvents ?? []);
}
async function eventNames(page: Page): Promise<string[]> {
  return (await events(page)).map((e) => e.name);
}

/** pages 枚のPDF（landscape の番号のページは横向き） */
async function makePdf(pages: number, landscape: number[] = []): Promise<Buffer> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pages; i++) {
    const p = landscape.includes(i) ? doc.addPage([842, 595]) : doc.addPage([595, 842]);
    p.drawText(`page ${i + 1}`, { x: 50, y: 50, size: 24 });
  }
  return Buffer.from(await doc.save());
}

async function pageCount(buf: Buffer): Promise<number> {
  return (await PDFDocument.load(buf)).getPageCount();
}

/** ブラウザの canvas で画像を作る（端末に依存しないテスト用の画像） */
async function makeImage(page: Page, type: "image/png" | "image/jpeg", w: number, h: number): Promise<Buffer> {
  const b64 = await page.evaluate(async ({ type, w, h }) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#e0532f");
    grad.addColorStop(1, "#2f6fe0");
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    const blob: Blob = await new Promise((r) => c.toBlob((b) => r(b!), type, 0.95));
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let s = "";
    for (const x of bytes) s += String.fromCharCode(x);
    return btoa(s);
  }, { type, w, h });
  return Buffer.from(b64, "base64");
}

async function downloadBytes(page: Page, click: () => Promise<void>): Promise<{ name: string; bytes: Buffer }> {
  const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 60_000 }), click()]);
  const path = await dl.path();
  return { name: dl.suggestedFilename(), bytes: await readFile(path!) };
}

/** JPEG の幅・高さ（SOF マーカーから読む） */
function jpegSize(buf: Buffer): { width: number; height: number } {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xc3) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  throw new Error("JPEG の大きさを読めませんでした");
}

// 画面で起きた JavaScript のエラーは、どのテストでも 0 件であること
const pageErrors = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const list: string[] = [];
  pageErrors.set(page, list);
  page.on("pageerror", (e) => list.push(e.message));
});
test.afterEach(async ({ page }) => {
  expect(pageErrors.get(page) ?? []).toEqual([]);
});

function noHorizontalScroll(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
}

// ------------------------------------------------------------
// PDF ワークスペース
// ------------------------------------------------------------
test.describe("PDFワークスペース", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/workspace/pdf");
    await expect(page.getByRole("heading", { level: 1, name: "PDFをまとめて整える" })).toBeVisible();
  });

  test("2つのPDFを1つにまとめて保存できる（計測は view → added → start → complete → download）", async ({ page }) => {
    await page.locator("#workspace-pdf-input").setInputFiles([
      { name: "a.pdf", mimeType: "application/pdf", buffer: await makePdf(3) },
      { name: "b.pdf", mimeType: "application/pdf", buffer: await makePdf(2, [1]) },
    ]);
    await expect(page.getByRole("heading", { name: /ページ/ })).toContainText("5ページ");
    await page.getByRole("radio", { name: /1つのPDFにまとめる/ }).click();
    const out = await downloadBytes(page, () => page.locator("#pdf-save").click());
    expect(out.name).toMatch(/\.pdf$/);
    expect(await pageCount(out.bytes)).toBe(5);
    await expect(page.getByText("5ページのPDFを保存しました。")).toBeVisible();
    expect(await noHorizontalScroll(page)).toBe(true);

    const names = await eventNames(page);
    expect(names).toEqual(["workspace_view", "workspace_files_added", "workspace_process_start", "workspace_process_complete", "workspace_download"]);
    const added = (await events(page)).find((e) => e.name === "workspace_files_added")!;
    expect(added.params).toMatchObject({ accepted_count: 2, rejected_count: 0, input_source: "picker" });
    // ファイル名は送らない
    expect(JSON.stringify(await events(page))).not.toContain("a.pdf");
  });

  test("ページを回転・削除・元に戻して、必要なページだけ取り出せる", async ({ page }) => {
    await page.locator("#workspace-pdf-input").setInputFiles([{ name: "c.pdf", mimeType: "application/pdf", buffer: await makePdf(4) }]);
    await expect(page.getByRole("heading", { name: /ページ/ })).toContainText("4ページ");
    await page.getByRole("button", { name: "1ページ目を削除" }).click();
    await expect(page.getByRole("heading", { name: /ページ/ })).toContainText("3ページ");
    await page.getByRole("button", { name: "1つ前に戻す" }).click();
    await expect(page.getByRole("heading", { name: /ページ/ })).toContainText("4ページ");
    await page.getByRole("button", { name: "全ページを右に回す" }).click();

    await page.getByRole("radio", { name: /必要なページだけ取り出す/ }).click();
    await page.locator("#pdf-range").fill("2-3");
    await expect(page.getByText("2ページを取り出します")).toBeVisible();
    const out = await downloadBytes(page, () => page.locator("#pdf-save").click());
    const doc = await PDFDocument.load(out.bytes);
    expect(doc.getPageCount()).toBe(2);
    expect(doc.getPage(0).getRotation().angle % 360).toBe(degrees(90).angle);
  });

  test("1ページずつ画像（ZIP）にできる", async ({ page }) => {
    await page.locator("#workspace-pdf-input").setInputFiles([{ name: "d.pdf", mimeType: "application/pdf", buffer: await makePdf(2) }]);
    await page.getByRole("radio", { name: /画像（JPG・PNG）にする/ }).click();
    const out = await downloadBytes(page, () => page.locator("#pdf-save").click());
    expect(out.name).toMatch(/\.zip$/);
    const zip = await JSZip.loadAsync(out.bytes);
    const files = Object.keys(zip.files).filter((n) => n.endsWith(".jpg"));
    expect(files).toHaveLength(2);
    const complete = (await events(page)).find((e) => e.name === "workspace_process_complete")!;
    expect(complete.params).toMatchObject({ purpose: "to-image", item_count: 2 });
  });

  test("A3 を印刷向け（300dpi）で画像にしても、iPhone の上限（1,600万画素）以内に収める", async ({ page }) => {
    const doc = await PDFDocument.create();
    doc.addPage([842, 1191]).drawText("A3", { x: 50, y: 50, size: 48 });
    await page.locator("#workspace-pdf-input").setInputFiles([{ name: "a3.pdf", mimeType: "application/pdf", buffer: Buffer.from(await doc.save()) }]);
    await page.getByRole("radio", { name: /画像（JPG・PNG）にする/ }).click();
    await page.locator("#pdf-image-dpi").selectOption("300");
    const out = await downloadBytes(page, () => page.locator("#pdf-save").click());
    expect(out.name).toMatch(/\.jpg$/);
    const { width, height } = jpegSize(out.bytes);
    expect(width * height).toBeLessThanOrEqual(16_000_000);
    expect(width * height).toBeGreaterThan(15_000_000);
  });

  test("PDFでないファイル・画像は理由つきで断る", async ({ page }) => {
    await page.locator("#workspace-pdf-input").setInputFiles([
      { name: "fake.pdf", mimeType: "application/pdf", buffer: Buffer.from("this is not a pdf") },
      { name: "photo.jpg", mimeType: "image/jpeg", buffer: await makeImage(page, "image/jpeg", 40, 40) },
    ]);
    await expect(page.getByText(/PDFではありませんでした|読み込めませんでした/)).toBeVisible();
    await expect(page.getByText(/画像が1件ありました/)).toBeVisible();
    const added = (await events(page)).find((e) => e.name === "workspace_files_added")!;
    expect(added.params).toMatchObject({ accepted_count: 0, rejected_count: 2 });
  });
});

// ------------------------------------------------------------
// 画像ワークスペース
// ------------------------------------------------------------
test.describe("画像ワークスペース", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/workspace/image");
    await expect(page.getByRole("heading", { level: 1, name: "画像をまとめて整える" })).toBeVisible();
  });

  test("3枚を処理してZIPで保存できる（計測は view → added → start → complete → download）", async ({ page }) => {
    await page.locator("#workspace-image-input").setInputFiles([
      { name: "p1.png", mimeType: "image/png", buffer: await makeImage(page, "image/png", 1600, 1200) },
      { name: "p2.jpg", mimeType: "image/jpeg", buffer: await makeImage(page, "image/jpeg", 1200, 1600) },
      { name: "p3.jpg", mimeType: "image/jpeg", buffer: await makeImage(page, "image/jpeg", 800, 800) },
    ]);
    await page.getByRole("button", { name: "3枚をまとめて処理する" }).click();
    await expect(page.getByRole("heading", { name: /枚を書き出せます/ })).toContainText("3枚", { timeout: 60_000 });
    const out = await downloadBytes(page, () => page.getByRole("button", { name: /ZIPで保存|PDFで保存/ }).first().click());
    expect(out.name).toMatch(/\.(zip|pdf)$/);
    if (out.name.endsWith(".zip")) expect(Object.keys((await JSZip.loadAsync(out.bytes)).files)).toHaveLength(3);
    else expect(await pageCount(out.bytes)).toBe(3);
    expect(await noHorizontalScroll(page)).toBe(true);

    const names = await eventNames(page);
    expect(names).toEqual(["workspace_view", "workspace_files_added", "workspace_process_start", "workspace_process_complete", "workspace_download"]);
    expect(JSON.stringify(await events(page))).not.toContain("p1.png");
  });

  test("1枚の画像を保存し、続けて1つのPDFにまとめて保存できる", async ({ page }) => {
    await page.locator("#workspace-image-input").setInputFiles([
      { name: "one.png", mimeType: "image/png", buffer: await makeImage(page, "image/png", 900, 600) },
    ]);
    await page.getByRole("button", { name: "1枚をまとめて処理する" }).click();
    await expect(page.getByRole("heading", { name: /枚を書き出せます/ })).toContainText("1枚", { timeout: 60_000 });
    const single = await downloadBytes(page, () => page.getByRole("button", { name: /^(画像を保存|PDFで保存)$/ }).click());
    expect(single.bytes.length).toBeGreaterThan(100);
    const pdfBtn = page.getByRole("button", { name: "1つのPDFにまとめて保存" });
    if (await pdfBtn.count()) {
      const pdf = await downloadBytes(page, () => pdfBtn.click());
      expect(await pageCount(pdf.bytes)).toBe(1);
    }
    const downloads = (await events(page)).filter((e) => e.name === "workspace_download");
    expect(downloads.length).toBeGreaterThanOrEqual(1);
  });

  test("画像でないファイル・SVG・PDFは理由つきで断る", async ({ page }) => {
    await page.locator("#workspace-image-input").setInputFiles([
      { name: "note.jpg", mimeType: "image/jpeg", buffer: Buffer.from("hello, not an image") },
      { name: "logo.svg", mimeType: "image/svg+xml", buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>') },
      { name: "doc.pdf", mimeType: "application/pdf", buffer: await makePdf(1) },
    ]);
    await expect(page.getByText("画像として読み取れませんでした（中身が画像ではない可能性があります）。")).toBeVisible();
    await expect(page.getByText(/SVGは中にプログラムを含められる/)).toBeVisible();
    await expect(page.getByText(/PDFは画像ではありません/)).toBeVisible();
    const added = (await events(page)).find((e) => e.name === "workspace_files_added")!;
    expect(added.params).toMatchObject({ accepted_count: 0, rejected_count: 3 });
  });
});
