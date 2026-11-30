// ============================================================
// Product #01 共通UIプリミティブ
//
// CEO Product Direction に基づく Design Language:
//   白基調 / 余白広め / カード乱用しない / 装飾で階層を作らない
//   階層は Typography・Spacing・薄いBorder だけで作る。
//
// ここは「Product #01の販売体験」専用。
// 既存ToolBoxJPの Design System を置き換えるものではない（DO NOT）。
//
// dark: バリアントを書かない理由:
//   これらの画面は forcedTheme="light" で白基調に固定している。
//   dark: を書くと「効かないコード」が残り、後から読む人を迷わせる。
// ============================================================
import Link from "next/link";

// ------------------------------------------------------------
// カラー / タイポグラフィの申し合わせ
//
// 可読性は心理的安全性の一部（CEO Direction）。
// 本文に slate-400/500 を使わない。最も薄い本文でも slate-600
// （白背景に対して約 7:1）までに留める。
// ------------------------------------------------------------
export const TEXT = {
  heading: "text-slate-900",
  body: "text-slate-700",
  /** 補足説明。これより薄い色を本文に使わない。 */
  muted: "text-slate-600",
  /** ラベル・単位などの短い添え字のみ。文章には使わない。 */
  meta: "text-slate-500",
} as const;

export const SURFACE = {
  border: "border-slate-200",
  subtle: "bg-slate-50",
} as const;

/** キーボード操作でも現在位置が分かるようにする。 */
export const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

// ------------------------------------------------------------
// レイアウト
// ------------------------------------------------------------

/** 読みやすい行長に制限する。詰め込まないことを構造で担保する。 */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[680px] px-5 sm:px-6 ${className}`}>{children}</div>;
}

/**
 * 節。
 * 区切りはカードの箱ではなく、余白と細いボーダーで表現する。
 */
export function Section({
  id,
  title,
  lead,
  children,
  bordered = true,
}: {
  id?: string;
  title?: string;
  lead?: string;
  children: React.ReactNode;
  /** 上端に区切り線を引くか。連続する節の境目にだけ使う。 */
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={`py-12 sm:py-14 ${bordered ? `border-t ${SURFACE.border}` : ""}`}
    >
      {title && (
        <h2 className={`text-[19px] sm:text-[21px] font-semibold tracking-tight ${TEXT.heading} mb-2`}>
          {title}
        </h2>
      )}
      {lead && <p className={`text-[14.5px] leading-[1.85] ${TEXT.muted} mb-7`}>{lead}</p>}
      {!lead && title && <div className="mb-7" />}
      {children}
    </section>
  );
}

// ------------------------------------------------------------
// ボタン
// ------------------------------------------------------------

const BUTTON_BASE =
  `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors ${FOCUS} ` +
  "disabled:cursor-not-allowed";

/**
 * Primary。
 * ページ全体を支配しない一色。落ち着いた濃いブルーを、
 * 「次に進む1箇所」だけに使う。
 */
export const PRIMARY_BUTTON =
  `${BUTTON_BASE} bg-blue-700 text-white hover:bg-blue-800 active:bg-blue-900 ` +
  "disabled:bg-slate-200 disabled:text-slate-500 px-6 py-3.5 text-[15.5px]";

export const SECONDARY_BUTTON =
  `${BUTTON_BASE} border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 ` +
  "disabled:text-slate-400 px-5 py-3 text-[14.5px] font-medium";

export const QUIET_BUTTON =
  `${BUTTON_BASE} text-slate-600 hover:text-slate-900 hover:bg-slate-100 ` +
  "disabled:opacity-40 px-4 py-2.5 text-[14px] font-medium";

/** 主導線のリンクボタン。押すと何が起きるかを label に書ききる。 */
export function PrimaryLink({
  href,
  children,
  full = false,
}: {
  href: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <Link href={href} className={`${PRIMARY_BUTTON} ${full ? "w-full" : "w-full sm:w-auto"}`}>
      {children}
    </Link>
  );
}

// ------------------------------------------------------------
// 情報表示
// ------------------------------------------------------------

/**
 * 事実を並べる枠。
 * 「安心してください」と書く代わりに、確認できる事実を置くための器。
 */
export function Panel({
  children,
  className = "",
  tone = "plain",
}: {
  children: React.ReactNode;
  className?: string;
  /** plain=白 / subtle=薄いグレー / notice=注意喚起（控えめ） */
  tone?: "plain" | "subtle" | "notice";
}) {
  const toneClass =
    tone === "subtle"
      ? `${SURFACE.subtle} ${SURFACE.border}`
      : tone === "notice"
        ? "bg-amber-50 border-amber-200"
        : `bg-white ${SURFACE.border}`;
  return <div className={`rounded-xl border ${toneClass} p-5 sm:p-6 ${className}`}>{children}</div>;
}

/** 定義リストの1行。ラベルと値の対応を崩さずモバイルでも読める。 */
export function DefRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[168px_1fr] sm:gap-5 py-2.5">
      <dt className={`text-[13.5px] ${TEXT.muted}`}>{label}</dt>
      <dd className={`text-[14.5px] leading-[1.8] ${TEXT.body} break-words`}>{children}</dd>
    </div>
  );
}

/** 箇条書き。装飾記号を主張させない。 */
export function Bullets({
  items,
  className = "",
}: {
  items: React.ReactNode[];
  className?: string;
}) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className={`flex gap-3 text-[14.5px] leading-[1.8] ${TEXT.body}`}>
          <span aria-hidden="true" className="mt-[10px] h-[3px] w-[3px] shrink-0 rounded-full bg-slate-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** テスト決済中である事実の告知。本番では呼び出し側が描画しない。 */
export function TestModeNotice({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13.5px] leading-[1.7] text-amber-900 ${className}`}
    >
      <span className="font-semibold">テストモードで表示しています。</span>{" "}
      お支払いは発生せず、ご注文も正式なものにはなりません。
    </div>
  );
}
