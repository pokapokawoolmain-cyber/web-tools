// ============================================================
// AI社員の小さなオフィス：データの形・サンプル・作業ログの読み取り・保存
//
// 保存先はブラウザの localStorage だけ（サーバーには送らない）。
// 将来の有料オプション（追加テーマ・家具パック・社員枠の拡張）は
// Office.theme / MAX_MEMBERS / COLORS を差し替えて足せる形にしてある。
// ============================================================

export const MAX_MEMBERS = 6;
export const MAX_TASKS = 3;
export const STORAGE_KEY = "toolboxjp:ai-office:v1";

/** ステータス。"" は未設定（作業ログに名前があれば「今日働いた」とみなす） */
export type StatusKey = "working" | "worked" | "off" | "judge" | "waiting";
export const STATUSES: { key: StatusKey; label: string }[] = [
  { key: "working", label: "働いています" },
  { key: "worked", label: "今日働いた" },
  { key: "off", label: "今日は出番なし" },
  { key: "judge", label: "判断待ち" },
  { key: "waiting", label: "依頼待ち" },
];
export const statusLabel = (k: StatusKey) => STATUSES.find((s) => s.key === k)?.label ?? "";

/** 服の色のプリセット（見本オフィスの社員の服の色） */
export type ColorKey = "green" | "navy" | "rust" | "mustard" | "slate" | "teal" | "rose";
export const COLORS: Record<ColorKey, { label: string; shirt: string; chair: string; chairIn: string; chipBg: string; chipFg: string; chipBgDark: string; chipFgDark: string }> = {
  green: { label: "みどり", shirt: "#2f7d5b", chair: "#5f7a61", chairIn: "#6f8f72", chipBg: "#e6f2ec", chipFg: "#1f6b4a", chipBgDark: "#173a28", chipFgDark: "#8fd6ae" },
  navy: { label: "あお", shirt: "#3d5a96", chair: "#4a5a78", chairIn: "#5a6d8f", chipBg: "#e2ecfa", chipFg: "#2c5b96", chipBgDark: "#1c2f47", chipFgDark: "#9cc2f2" },
  rust: { label: "しゅいろ", shirt: "#c2502a", chair: "#8a4a3a", chairIn: "#a05a48", chipBg: "#fde3d9", chipFg: "#b23c17", chipBgDark: "#4a2417", chipFgDark: "#ffb59d" },
  mustard: { label: "からし", shirt: "#cf9432", chair: "#8a6d3b", chairIn: "#a5854e", chipBg: "#f7e8c8", chipFg: "#8a5f10", chipBgDark: "#3d2f12", chipFgDark: "#eec27a" },
  slate: { label: "はいいろ", shirt: "#46536b", chair: "#3f4656", chairIn: "#525b70", chipBg: "#dde3ee", chipFg: "#33415e", chipBgDark: "#232c3d", chipFgDark: "#a9bde0" },
  teal: { label: "ターコイズ", shirt: "#2a9d8f", chair: "#6d5a7a", chairIn: "#82708f", chipBg: "#d9f0ec", chipFg: "#14665c", chipBgDark: "#123330", chipFgDark: "#7fd1c4" },
  rose: { label: "ローズ", shirt: "#c94f7c", chair: "#94405e", chairIn: "#ab5573", chipBg: "#fbe0ea", chipFg: "#9c2f57", chipBgDark: "#3d1a29", chipFgDark: "#f2a4c0" },
};
export const COLOR_KEYS = Object.keys(COLORS) as ColorKey[];

export type Member = {
  id: string;
  name: string;
  role: string;
  color: ColorKey;
  status: StatusKey | "";
  tasks: string[];
  /** 吹き出しの台詞（任意） */
  line: string;
  /** 見た目（髪型・モニター）の番号。追加順に割り当てる */
  look: number;
};

export type Office = {
  version: 1;
  company: string;
  goal: { title: string; progress: number; memo: string };
  members: Member[];
  /** 貼り付けた作業ログ（そのままの文字列） */
  log: string;
  /** 将来のテーマ追加用。v1 は "classic" のみ */
  theme: "classic";
  /** サンプルのまま（一度も編集していない）か */
  isSample: boolean;
};

export const SAMPLE: Office = {
  version: 1,
  company: "akamaru Corp.",
  goal: { title: "副業で単月 ¥100,000", progress: 34, memo: "Phase 1 進行中。進み具合はここに書いておく" },
  members: [
    {
      id: "chappy",
      name: "チャッピー",
      role: "チーフ／戦略本部長",
      color: "green",
      status: "judge",
      tasks: ["全体の進行と優先順位の判断", "みんなの報告をまとめて確認", "次の一手を数字で決める"],
      line: "優先順位はこれでいこう",
      look: 0,
    },
    {
      id: "claude",
      name: "Claude君",
      role: "CTO・開発部長",
      color: "navy",
      status: "working",
      tasks: ["新しい無料ツールの実装", "テストと公開前の最終チェック", "頼まれた修正の対応"],
      line: "ビルド通った！次いこう",
      look: 1,
    },
    {
      id: "muse",
      name: "Muse",
      role: "COO・広報部長",
      color: "rust",
      status: "working",
      tasks: ["Threads・Xの投稿づくり", "ツールの実物チェック", "Claude君への依頼文づくり"],
      line: "投稿の下書き、できたよ！",
      look: 2,
    },
  ],
  log: [
    "09:12 | チャッピー | 今週の優先順位を整理",
    "10:05 | Claude君 | モチコ共有ページの修正に着手",
    "13:40 | Muse | Threadsにリスト共有を投稿",
    "15:20 | Claude君 | テストが全部通り、本番に反映",
    "17:05 | Muse | 新しいツールの告知文を下書き",
    "18:30 | チャッピー | 今日の報告を見て、明日の方針を決定",
  ].join("\n"),
  theme: "classic",
  isSample: true,
};

/** AIにログを書かせるためのお願い文（仕様書の文面そのまま） */
export const LOG_PROMPT =
  "今日あなたがやった作業を、次の形式で1行ずつ書き出してください。時刻は作業したおおよその時刻でOKです。\n形式: HH:MM | あなたの名前 | やったこと（30字以内）";

// ------------------------------------------------------------
// 作業ログの読み取り
// ------------------------------------------------------------
export type LogEntry = { time: string; minutes: number; name: string; text: string };

/** 「時刻 | 社員名 | 内容」を1行ずつ読む。全角の｜・：、前後の空白、1桁の時も受け付ける */
export function parseLog(text: string): { entries: LogEntry[]; skipped: number } {
  const entries: LogEntry[] = [];
  let skipped = 0;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const parts = line.split(/\s*[|｜]\s*/);
    const m = parts[0]?.match(/^(\d{1,2})[:：](\d{2})$/);
    if (parts.length < 3 || !m) {
      skipped++;
      continue;
    }
    const h = Number(m[1]);
    const min = Number(m[2]);
    const name = parts[1].trim();
    const body = parts.slice(2).join(" | ").trim();
    if (h > 23 || min > 59 || !name || !body) {
      skipped++;
      continue;
    }
    entries.push({ time: `${String(h).padStart(2, "0")}:${m[2]}`, minutes: h * 60 + min, name, text: body });
  }
  entries.sort((a, b) => a.minutes - b.minutes);
  return { entries, skipped };
}

/** 画面に出すステータス。未設定なら、ログに名前があれば「今日働いた」、なければ「今日は出番なし」 */
export function effectiveStatus(m: Member, entries: LogEntry[]): StatusKey {
  if (m.status) return m.status;
  return entries.some((e) => sameName(e.name, m.name)) ? "worked" : "off";
}

export const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

// ------------------------------------------------------------
// 保存と復元（壊れたデータは読み捨ててサンプルに戻す）
// ------------------------------------------------------------
const str = (v: unknown, max: number, fallback = "") => (typeof v === "string" ? v.slice(0, max) : fallback);

export function sanitize(data: unknown): Office | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  if (d.version !== 1 || !Array.isArray(d.members)) return null;
  const goal = (d.goal ?? {}) as Record<string, unknown>;
  const members: Member[] = (d.members as unknown[]).slice(0, MAX_MEMBERS).map((x, i) => {
    const m = (x ?? {}) as Record<string, unknown>;
    const color = COLOR_KEYS.includes(m.color as ColorKey) ? (m.color as ColorKey) : COLOR_KEYS[i % COLOR_KEYS.length];
    const status = STATUSES.some((s) => s.key === m.status) ? (m.status as StatusKey) : "";
    const tasks = Array.isArray(m.tasks) ? m.tasks.slice(0, MAX_TASKS).map((t) => str(t, 60)) : [];
    return {
      id: str(m.id, 40) || `m${i}-${Date.now()}`,
      name: str(m.name, 16),
      role: str(m.role, 24),
      color,
      status,
      tasks,
      line: str(m.line, 30),
      look: typeof m.look === "number" && Number.isFinite(m.look) ? Math.abs(Math.floor(m.look)) % 7 : i % 7,
    };
  });
  const progress = typeof goal.progress === "number" && Number.isFinite(goal.progress) ? Math.min(100, Math.max(0, Math.round(goal.progress))) : 0;
  return {
    version: 1,
    company: str(d.company, 24),
    goal: { title: str(goal.title, 24), progress, memo: str(goal.memo, 60) },
    members,
    log: str(d.log, 20000),
    theme: "classic",
    isSample: d.isSample === true,
  };
}

export function loadOffice(): Office | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function saveOffice(o: Office): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(o));
  } catch {
    // 保存できない環境（プライベートブラウズなど）では、その場の表示だけ変わる
  }
}

export function clearOffice(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 何もしない
  }
}

/** 次に追加する社員（空いている色と見た目を使う） */
export function newMember(existing: Member[]): Member {
  const usedColors = new Set(existing.map((m) => m.color));
  const usedLooks = new Set(existing.map((m) => m.look));
  const color = COLOR_KEYS.find((c) => !usedColors.has(c)) ?? COLOR_KEYS[existing.length % COLOR_KEYS.length];
  const look = [0, 1, 2, 3, 4, 5, 6].find((l) => !usedLooks.has(l)) ?? existing.length % 7;
  return { id: `m${Date.now().toString(36)}`, name: `社員${existing.length + 1}`, role: "", color, status: "", tasks: [], line: "", look };
}

// ------------------------------------------------------------
// 時間帯
// ------------------------------------------------------------
export type Phase = "morning" | "day" | "evening" | "night" | "latenight";
export const PHASE_LABEL: Record<Phase, string> = {
  morning: "朝のオフィス",
  day: "昼のオフィス",
  evening: "夕方のオフィス",
  night: "夜のオフィス",
  latenight: "深夜のオフィス",
};
export function phaseForHour(h: number): Phase {
  if (h >= 5 && h < 11) return "morning";
  if (h >= 11 && h < 17) return "day";
  if (h >= 17 && h < 19) return "evening";
  if (h >= 19 && h < 22) return "night";
  return "latenight";
}
