// ============================================================
// CSV読み込み（文字コード判定・区切り判定・RFC4180準拠パース）
//
// この層は「顧客のファイルがそのまま入ってくる」場所なので、
// 壊れた入力で例外を投げず、必ず診断可能なエラーとして返す。
//
// ブラウザとNode.jsの両方で動く必要がある（デモはブラウザ、QAはNode）ため、
// TextDecoder / Uint8Array のみを使い、Node固有APIは使わない。
// ============================================================

export type Encoding = "utf-8" | "shift_jis";
export type Delimiter = "," | "\t";

export interface ParsedCsv {
  header: string[];
  rows: string[][];
  encoding: Encoding;
  delimiter: Delimiter;
  /** ヘッダーと列数が食い違った行。捨てずに件数を残す（顧客への説明に使う）。 */
  malformedRowCount: number;
}

export class CsvError extends Error {
  constructor(
    message: string,
    /** 顧客へそのまま見せる日本語メッセージ。 */
    readonly userMessage: string
  ) {
    super(message);
    this.name = "CsvError";
  }
}

/**
 * 文字コードを判定する。
 * UTF-8としてstrictにデコードできれば UTF-8、できなければ CP932 とみなす。
 * 日本のEC/POSからの書き出しは実質この2種類であり、
 * 総当たりの文字コード推定は入れない（誤判定のほうが害が大きい）。
 */
export function detectEncoding(bytes: Uint8Array): Encoding {
  // BOM付きUTF-8は確定。
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return "utf-8";
  }
  try {
    new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return "utf-8";
  } catch {
    return "shift_jis";
  }
}

export function decodeBytes(bytes: Uint8Array, encoding: Encoding): string {
  let text: string;
  try {
    text = new TextDecoder(encoding).decode(bytes);
  } catch {
    throw new CsvError(
      `decode failed: ${encoding}`,
      "ファイルの文字コードを判別できませんでした。UTF-8 または Shift_JIS で保存し直してください。"
    );
  }
  // BOMは値として残さない（先頭列名が "﻿注文番号" になる事故を防ぐ）。
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

/**
 * 区切り文字を判定する。
 * 先頭の非空行で、引用符の外にあるカンマとタブの数を比較する。
 * 「引用符の中のカンマ」を数えてしまうと、住所を含むCSVで必ず誤判定するため
 * 単純な split は使わない。
 */
export function detectDelimiter(text: string): Delimiter {
  let inQuotes = false;
  let comma = 0;
  let tab = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      // "" は引用符のエスケープなので状態を変えない。
      if (inQuotes && text[i + 1] === '"') { i++; continue; }
      inQuotes = !inQuotes;
    } else if (!inQuotes) {
      if (ch === ",") comma++;
      else if (ch === "\t") tab++;
      else if (ch === "\n") break;
    }
  }
  return tab > comma ? "\t" : ",";
}

/**
 * RFC4180準拠のパース。
 * 引用符内の改行・区切り文字・エスケープされた引用符をすべて扱う。
 * 行ごとに split する実装は必ずこれらで壊れるため採用しない。
 */
export interface RawParseResult {
  rows: string[][];
  /**
   * 引用符が閉じないままファイルが終わったか。
   * この場合、閉じ忘れ以降の行はすべて1つのフィールドへ吸い込まれており、
   * 行数も金額も信用できない。
   */
  unterminatedQuote: boolean;
}

export function parseRows(text: string, delimiter: Delimiter): RawParseResult {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  let i = 0;

  const pushField = () => { row.push(field); field = ""; };
  const pushRow = () => { row.push(field); field = ""; rows.push(row); row = []; };

  while (i < text.length) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQuotes = false; i++; continue;
      }
      field += ch; i++; continue;
    }

    if (ch === '"' && field === "") { inQuotes = true; i++; continue; }
    if (ch === delimiter) { pushField(); i++; continue; }
    if (ch === "\r") {
      // CRLF / CR のどちらでも1行の終わりとして扱う。
      if (text[i + 1] === "\n") i++;
      pushRow(); i++; continue;
    }
    if (ch === "\n") { pushRow(); i++; continue; }

    field += ch; i++;
  }

  // 最終行に改行が無い場合を取りこぼさない。
  if (field !== "" || row.length > 0) pushRow();

  return { rows, unterminatedQuote: inQuotes };
}

export interface ParseOptions {
  /** 明示指定。省略時は自動判定。 */
  encoding?: Encoding;
  delimiter?: Delimiter;
}

/** バイト列からヘッダー付きCSVとして読み込む。 */
export function parseCsv(bytes: Uint8Array, options: ParseOptions = {}): ParsedCsv {
  if (bytes.length === 0) {
    throw new CsvError("empty file", "ファイルが空です。");
  }

  const encoding = options.encoding ?? detectEncoding(bytes);
  const text = decodeBytes(bytes, encoding);
  const delimiter = options.delimiter ?? detectDelimiter(text);
  const { rows: all, unterminatedQuote } = parseRows(text, delimiter);

  // 引用符の閉じ忘れは警告で済ませない。
  // 閉じ忘れ以降の行は1つのフィールドへ吸い込まれ、集計から黙って消える。
  // 「合計が少し足りない表」を渡すより、読めないと伝えるほうが誠実。
  if (unterminatedQuote) {
    throw new CsvError(
      "unterminated quote",
      "ファイルの途中で引用符（\")が閉じられていないため、以降の行を正しく読み取れませんでした。ファイルを確認して保存し直してください。"
    );
  }

  // 完全な空行は意味を持たないので落とす（末尾の改行由来のものを含む）。
  const meaningful = all.filter((r) => r.some((c) => c.trim() !== ""));
  if (meaningful.length === 0) {
    throw new CsvError("no rows", "ファイルに読み取れる行がありませんでした。");
  }

  const header = meaningful[0].map((h) => h.trim());
  if (header.every((h) => h === "")) {
    throw new CsvError("no header", "1行目に列名が見つかりませんでした。");
  }

  const body = meaningful.slice(1);
  const rows: string[][] = [];
  let malformedRowCount = 0;
  for (const r of body) {
    if (r.length !== header.length) {
      malformedRowCount++;
      // 列数が合わない行も捨てずに、足りない分を空文字で埋めて残す。
      // 「1行だけ列がずれていて集計から黙って消えた」が一番危険なため。
      const fixed = r.slice(0, header.length);
      while (fixed.length < header.length) fixed.push("");
      rows.push(fixed);
    } else {
      rows.push(r);
    }
  }

  return { header, rows, encoding, delimiter, malformedRowCount };
}
