// 遠征枠の行き先を1件ずつ開き、想定したエリアのページかを確かめる（npm run check:affiliate-areas）
import { AREAS, jalanAreaUrl, type AreaKey } from "../lib/affiliate/areas";
import { PLACEMENTS } from "../lib/affiliate/placements";

async function main() {
  let bad = 0;
  for (const key of Object.keys(AREAS) as AreaKey[]) {
    const stop = Object.values(PLACEMENTS).flatMap((p) => p.stops ?? []).find((st) => st.area === key);
    const res = await fetch(jalanAreaUrl(key, stop?.from));
    const html = new TextDecoder("shift_jis").decode(await res.arrayBuffer());
    const title = html.match(/<title>([^<]*)/)?.[1] ?? "";
    const day = html.match(/name="stayDay" value="(\d+)"/)?.[1];
    const ok = res.ok && title.includes(AREAS[key].title) && (!stop || Number(day) === Number(stop.from.slice(8)));
    if (!ok) bad++;
    console.warn(ok ? "OK" : "NG", key, res.status, title, stop?.from ?? "", `${html.replace(/<[^>]+>/g, " ").match(/(\d+)\s*軒ありました/)?.[1] ?? "?"}軒`);
    await new Promise((r) => setTimeout(r, 700));
  }
  if (bad) process.exit(1);
}
void main();
