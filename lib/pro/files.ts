// ============================================================
// 顧客ファイルの受け入れ検証（§8）
//
// ここを通過しないバイト列はストアへ到達しない。
// 「とりあえず保存してから考える」をしない。
// ============================================================
import { CUSTOMER_FILE_RETENTION_DAYS, STANDARD_LIMITS } from "./product";
import type { FileKind, StoredFile } from "./types";

/** 1ファイルの上限。商品境界の maxFileSizeMb と一致させる。 */
export const MAX_FILE_SIZE_BYTES = STANDARD_LIMITS.maxFileSizeMb * 1024 * 1024;

/**
 * 1注文あたりの受け入れ上限。
 * 入力ファイル上限 + 期待値ファイルの余裕分。
 * 無制限にすると、注文1件でストレージを埋められる。
 */
export const MAX_FILES_PER_ORDER = STANDARD_LIMITS.maxFiles + 4;

/**
 * 受け入れる拡張子。
 * CSV/TSV/TXT のみ。Launch時点で実際に処理できる形式に限定する
 * （Supported Matrix と揃える。xlsxは未検証のため受け付けない）。
 *
 * ブラウザが送る MIME タイプは環境差が大きく信用できないため、
 * 判定は拡張子で行い、MIMEは保存時の参考値としてのみ扱う。
 */
const ALLOWED_EXTENSIONS = [".csv", ".tsv", ".txt"] as const;

/** 保存時に使う Content-Type。顧客が申告した値をそのまま信じない。 */
const SAFE_CONTENT_TYPE = "text/plain; charset=utf-8";

export interface FileValidationError {
  fileName: string;
  message: string;
}

/**
 * 表示用に安全な名前へ整える。
 *
 * 重要: この戻り値も保存パスには使わない（保存キーは orderId/fileId のみ）。
 * ここでの整形は、画面・ログへ出したときの事故を防ぐためのもの。
 *   - パス区切りと親ディレクトリ参照を除去
 *   - 制御文字を除去（ログ偽装・端末エスケープ対策）
 *   - 長さを制限
 */
export function safeDisplayName(raw: string): string {
  const base = raw.split(/[/\\]/).pop() ?? "file";
  const cleaned = base
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/^\.+/, "")
    .trim();
  const safe = cleaned === "" ? "file" : cleaned;
  return safe.length > 120 ? `${safe.slice(0, 117)}...` : safe;
}

function extensionOf(name: string): string {
  const idx = name.lastIndexOf(".");
  return idx < 0 ? "" : name.slice(idx).toLowerCase();
}

export interface IncomingFile {
  name: string;
  size: number;
  bytes: Uint8Array;
}

/**
 * 1ファイルの検証。
 * 問題があればメッセージを返し、無ければ null。
 */
export function validateFile(file: IncomingFile): string | null {
  if (file.size === 0) return "ファイルが空です。";
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `ファイルサイズが上限（${STANDARD_LIMITS.maxFileSizeMb}MB）を超えています。`;
  }

  const ext = extensionOf(file.name);
  if (!ALLOWED_EXTENSIONS.includes(ext as (typeof ALLOWED_EXTENSIONS)[number])) {
    return `この形式のファイルは受け付けていません（${ALLOWED_EXTENSIONS.join(" / ")} のみ）。`;
  }

  // 中身がテキストであることの最低限の確認。
  // 拡張子を .csv に変えただけの実行ファイル・画像を弾く。
  // NUL バイトはテキストCSVには現れない。
  const head = file.bytes.subarray(0, 8192);
  if (head.includes(0x00)) {
    return "テキストファイルとして読み取れませんでした。CSVとして保存し直してください。";
  }

  return null;
}

/** 保存時のメタ情報を組み立てる。contentType は常に安全な固定値にする。 */
export function buildFileMeta(params: {
  id: string;
  orderId: string;
  kind: FileKind;
  originalName: string;
  sizeBytes: number;
  now?: Date;
}): Omit<StoredFile, "storageKey"> {
  const now = params.now ?? new Date();
  const expires = new Date(now.getTime() + CUSTOMER_FILE_RETENTION_DAYS * 24 * 60 * 60 * 1000);
  return {
    id: params.id,
    orderId: params.orderId,
    kind: params.kind,
    originalName: safeDisplayName(params.originalName),
    sizeBytes: params.sizeBytes,
    contentType: SAFE_CONTENT_TYPE,
    uploadedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };
}

/** 保持期限を過ぎているか。削除フローの判定に使う。 */
export function isExpired(file: StoredFile, now: Date = new Date()): boolean {
  return new Date(file.expiresAt).getTime() < now.getTime();
}

/**
 * ダウンロード時のヘッダー。
 * どんな内容でもブラウザで実行されないようにする:
 *   - Content-Type は固定（HTMLとして解釈させない）
 *   - X-Content-Type-Options: nosniff
 *   - attachment 固定（インライン表示させない）
 * 顧客のCSVにHTML/JSが混ざっていた場合の保存型XSSを防ぐ。
 */
export function downloadHeaders(file: StoredFile): Record<string, string> {
  // ファイル名はRFC 5987形式で渡す。ASCII外の文字とダブルクォートの
  // 混入によるヘッダー分割を避ける。
  const asciiFallback = file.originalName.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");
  return {
    "Content-Type": SAFE_CONTENT_TYPE,
    "Content-Length": String(file.sizeBytes),
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; sandbox",
    "Content-Disposition":
      `attachment; filename="${asciiFallback}"; ` +
      `filename*=UTF-8''${encodeURIComponent(file.originalName)}`,
    // 顧客の業務データをCDN・プロキシへ残さない。
    "Cache-Control": "private, no-store",
  };
}
