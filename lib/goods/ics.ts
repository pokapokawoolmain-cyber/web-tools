// ============================================================
// カレンダー登録用の .ics（iCalendar）を作る（端末の標準カレンダーに追加。通知はカレンダー側の設定）
//   * 開催日 = 終日の予定。予約開始・予約締切・販売開始 = 時刻つき（時刻なしは終日）
//   * 日時は日本時間で書く（TZID=Asia/Tokyo。VTIMEZONE を同梱）
//   * 何も設定されていなければ null（ファイルを作らない）
// ============================================================
import { appTr } from "@/lib/mochico/i18n/app-tr";
import type { Locale } from "@/lib/mochico/i18n/locales";
import { normalizeTime, type Schedule } from "./schedule";

interface IcsInput {
  eventId: string;
  title: string;
  startDate: string | null;
  endDate: string | null;
  schedule: Schedule;
  /** イベント画面の URL（説明に入れる） */
  url: string;
  /** 予定の名前に付ける「予約締切」などの言語。省くと日本語 */
  locale?: Locale;
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const ymd = (d: string) => d.replace(/-/g, "");
function nextDay(d: string): string {
  const t = new Date(`${d}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() + 1);
  return t.toISOString().slice(0, 10);
}
/** 75 オクテットで折り返す（UTF-8 の文字の途中では切らない） */
function fold(line: string): string {
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const b = new TextEncoder().encode(ch).length;
    if (bytes + b > 73) {
      out.push(cur);
      cur = " " + ch;
      bytes = 1 + b;
    } else {
      cur += ch;
      bytes += b;
    }
  }
  out.push(cur);
  return out.join("\r\n");
}

export function buildEventIcs(input: IcsInput, now = new Date()): string | null {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const items: { uid: string; summary: string; lines: string[] }[] = [];
  const s = input.schedule;
  const tr = appTr(input.locale ?? "ja");

  if (input.startDate) {
    items.push({
      uid: "live",
      summary: input.title,
      lines: [`DTSTART;VALUE=DATE:${ymd(input.startDate)}`, `DTEND;VALUE=DATE:${ymd(nextDay(input.endDate ?? input.startDate))}`],
    });
  }
  const point = (key: string, label: string, date: string | null, time: string | null, fallbackTime?: string) => {
    if (!date) return;
    const t = normalizeTime(time) ?? fallbackTime ?? null;
    const lines = t
      ? (() => {
          const [h, m] = t.split(":");
          const start = `${ymd(date)}T${h}${m}00`;
          return [`DTSTART;TZID=Asia/Tokyo:${start}`, `DURATION:PT30M`];
        })()
      : [`DTSTART;VALUE=DATE:${ymd(date)}`, `DTEND;VALUE=DATE:${ymd(nextDay(date))}`];
    items.push({ uid: key, summary: `【${label}】${input.title}`, lines });
  };
  point("reserve-start", tr("予約開始"), s.reserveStartDate, s.reserveStartTime);
  point("reserve-end", tr("予約締切"), s.reserveEndDate, s.reserveEndTime);
  point("sale-start", tr("販売開始"), s.saleStartDate, s.saleStartTime);
  if (items.length === 0) return null;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ToolBoxJP//Mochico//JA",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Tokyo",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0900",
    "TZOFFSETTO:+0900",
    "TZNAME:JST",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];
  for (const it of items) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${it.uid}-${input.eventId}@mochico.toolboxjp.com`,
      `DTSTAMP:${stamp}`,
      ...it.lines,
      fold(`SUMMARY:${esc(it.summary)}`),
      fold(`DESCRIPTION:${esc(tr("Mochico のリスト: {url}", { url: input.url }))}`),
      fold(`URL:${input.url}`),
      "END:VEVENT"
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
