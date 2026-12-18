// ============================================================
// 画像ワークスペースの「保存した手順」（純関数）
//
// 毎週の商品写真・毎月の報告書の写真など、同じ仕上げ方を繰り返す人が
// 次回は「画像を入れる → 保存した手順を選ぶ → 処理」の3手で終わるようにする。
//
// 保存先は利用者のブラウザ（localStorage）だけ。サーバーには送らない。
// localStorage の中身は利用者や拡張機能が書き換えられるため、読み込むときは
// 必ず sanitizeRecipe() で検証してから使う（壊れた値で処理を落とさない）。
// ============================================================
import { DEFAULT_JOB_OPTIONS, type AspectFit, type AspectRatio, type ImageJobOptions, type OutputFormat, type ResizeMode } from "./image-plan";
import type { OutputMode } from "./suggest";

export const RECIPE_STORAGE_KEY = "toolboxjp.workspace.image.recipes.v1";
export const MAX_RECIPES = 10;
export const MAX_RECIPE_NAME = 30;

export interface SavedRecipe {
  id: string;
  name: string;
  options: ImageJobOptions;
  output: OutputMode;
  /** 保存した時刻（ms） */
  savedAt: number;
}

const RESIZE_MODES: ResizeMode[] = ["none", "long", "width", "height", "percent"];
const RATIOS: AspectRatio[] = ["none", "1:1", "4:3", "3:4", "16:9", "9:16"];
const FITS: AspectFit[] = ["pad", "crop"];
const FORMATS: (OutputFormat | "keep")[] = ["keep", "jpeg", "png", "webp", "avif"];
const OUTPUTS: OutputMode[] = ["files", "zip", "pdf"];

const pick = <T>(list: readonly T[], v: unknown, fallback: T): T => (list.includes(v as T) ? (v as T) : fallback);
const num = (v: unknown, min: number, max: number, fallback: number): number => {
  const n = typeof v === "number" ? v : Number.NaN;
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
};

/** 名前の整形（制御文字を除き、前後の空白を落とし、長さを制限）。空なら null */
export function cleanRecipeName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const s = raw.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, MAX_RECIPE_NAME);
  return s || null;
}

/** 信用できない値から設定を組み立て直す。範囲外は丸め、不明な値は既定に戻す */
export function sanitizeOptions(raw: unknown): ImageJobOptions {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const r = (o.resize && typeof o.resize === "object" ? o.resize : {}) as Record<string, unknown>;
  const a = (o.aspect && typeof o.aspect === "object" ? o.aspect : {}) as Record<string, unknown>;
  const mode = pick(RESIZE_MODES, r.mode, DEFAULT_JOB_OPTIONS.resize.mode);
  const maxValue = mode === "percent" ? 400 : 12_000;
  return {
    resize: { mode, value: mode === "none" ? 0 : num(r.value, 1, maxValue, mode === "percent" ? 50 : 1600) },
    aspect: { ratio: pick(RATIOS, a.ratio, "none"), fit: pick(FITS, a.fit, "pad") },
    format: pick(FORMATS, o.format, "keep"),
    quality: num(o.quality, 1, 100, DEFAULT_JOB_OPTIONS.quality),
    targetBytes: num(o.targetBytes, 0, 50 * 1024 * 1024, 0),
    background: typeof o.background === "string" && /^#[0-9a-fA-F]{6}$/.test(o.background) ? o.background.toLowerCase() : DEFAULT_JOB_OPTIONS.background,
  };
}

export function sanitizeRecipe(raw: unknown): SavedRecipe | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const name = cleanRecipeName(o.name);
  if (!name || typeof o.id !== "string" || !/^[a-z0-9-]{1,40}$/.test(o.id)) return null;
  return {
    id: o.id,
    name,
    options: sanitizeOptions(o.options),
    output: pick(OUTPUTS, o.output, "files"),
    savedAt: num(o.savedAt, 0, Number.MAX_SAFE_INTEGER, 0),
  };
}

/** 保存文字列を読む。壊れていても例外は投げず、読めたものだけ返す */
export function parseRecipes(text: string | null): SavedRecipe[] {
  if (!text) return [];
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  const seen = new Set<string>();
  const out: SavedRecipe[] = [];
  for (const item of data) {
    const r = sanitizeRecipe(item);
    if (r && !seen.has(r.id)) {
      seen.add(r.id);
      out.push(r);
    }
    if (out.length >= MAX_RECIPES) break;
  }
  return out;
}

/**
 * 手順を追加する。同じ名前があれば上書きして先頭へ。上限を超えたら古いものから落とす。
 * 戻り値は新しい一覧（元の配列は変えない）
 */
export function upsertRecipe(list: SavedRecipe[], recipe: SavedRecipe): SavedRecipe[] {
  const rest = list.filter((r) => r.id !== recipe.id && r.name !== recipe.name);
  return [recipe, ...rest].slice(0, MAX_RECIPES);
}

export function removeRecipe(list: SavedRecipe[], id: string): SavedRecipe[] {
  return list.filter((r) => r.id !== id);
}

export function newRecipeId(now: number, rand: number): string {
  return `r-${now.toString(36)}-${Math.floor(rand * 1e8).toString(36)}`;
}

// ─── 処理の順番を言葉にする（画面の「この順で処理します」） ─────────

const MB = 1024 * 1024;
const FORMAT_NAME: Record<OutputFormat, string> = { jpeg: "JPG", png: "PNG", webp: "WebP", avif: "AVIF" };
const RATIO_NAME: Record<Exclude<AspectRatio, "none">, string> = { "1:1": "1:1（正方形）", "4:3": "4:3", "3:4": "3:4", "16:9": "16:9", "9:16": "9:16" };

function bytesLabel(n: number): string {
  return n >= MB ? `${Number((n / MB).toFixed(1))}MB` : `${Math.round(n / 1024)}KB`;
}

export interface RecipeStep {
  key: "aspect" | "resize" | "format" | "compress" | "save";
  label: string;
}

/**
 * 実際の処理順（image-core の planDraw → 書き出し → 目標サイズまで画質を下げる → 保存）に合わせて並べる。
 * 「変えない」項目は出さない。保存は必ず最後に入る。
 */
export function describeSteps(opts: ImageJobOptions, output: OutputMode, count: number): RecipeStep[] {
  const steps: RecipeStep[] = [];
  if (opts.aspect.ratio !== "none") {
    steps.push({ key: "aspect", label: `縦横比を${RATIO_NAME[opts.aspect.ratio]}に（${opts.aspect.fit === "pad" ? "余白を足す" : "はみ出しを切る"}）` });
  }
  const v = opts.resize.value;
  if (opts.resize.mode !== "none" && v > 0) {
    const label = {
      long: `長い辺を${v.toLocaleString()}pxに`,
      width: `横幅を${v.toLocaleString()}pxに`,
      height: `高さを${v.toLocaleString()}pxに`,
      percent: `大きさを${v}%に`,
    }[opts.resize.mode];
    steps.push({ key: "resize", label });
  }
  // PDF にまとめるときは JPG（PNG 指定なら PNG）で書き出す（ImageWorkspace.run と同じ規則）
  const fmt = output === "pdf" && opts.format !== "png" ? "jpeg" : opts.format;
  steps.push({ key: "format", label: fmt === "keep" ? "形式はそのまま" : `${FORMAT_NAME[fmt]}で書き出す` });
  if (opts.targetBytes > 0) steps.push({ key: "compress", label: `1枚${bytesLabel(opts.targetBytes)}以内まで軽くする` });
  else if (fmt !== "png") steps.push({ key: "compress", label: `画質${opts.quality}で軽くする` });
  const save = output === "pdf" ? "1つのPDFにまとめて保存" : output === "zip" || count > 1 ? "ZIPにまとめて保存" : "画像のまま保存";
  steps.push({ key: "save", label: save });
  return steps;
}

/** 手順の要約（一覧で名前の下に出す1行） */
export function summarizeRecipe(r: SavedRecipe): string {
  return describeSteps(r.options, r.output, 2).map((s) => s.label).join(" → ");
}
