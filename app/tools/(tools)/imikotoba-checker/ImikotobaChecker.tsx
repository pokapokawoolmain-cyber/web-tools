"use client";
import { useMemo, useState } from "react";
import { AlertTriangle, CircleCheck, Trash2 } from "lucide-react";
import { IMI_SCENES, findImikotoba, wordsForScene, type ImiScene, type ImiWord } from "@/lib/imikotoba";

type Group = { word: ImiWord; forms: string[]; count: number };

export function ImikotobaChecker() {
  const [scene, setScene] = useState<ImiScene>("wedding");
  const [text, setText] = useState("");
  const config = IMI_SCENES.find((s) => s.id === scene)!;

  const hits = useMemo(() => findImikotoba(text, scene), [text, scene]);

  const groups = useMemo(() => {
    const map = new Map<string, Group>();
    for (const h of hits) {
      const g = map.get(h.word.word) ?? { word: h.word, forms: [], count: 0 };
      g.count += 1;
      if (!g.forms.includes(h.text)) g.forms.push(h.text);
      map.set(h.word.word, g);
    }
    // はっきり避けたい言葉を先に出す
    return [...map.values()].sort((a, b) => Number(!!a.word.soft) - Number(!!b.word.soft) || b.count - a.count);
  }, [hits]);

  const parts: { text: string; hit: boolean; soft?: boolean }[] = [];
  let pos = 0;
  for (const h of hits) {
    if (h.start > pos) parts.push({ text: text.slice(pos, h.start), hit: false });
    parts.push({ text: h.text, hit: true, soft: h.word.soft });
    pos = h.end;
  }
  parts.push({ text: text.slice(pos), hit: false });

  const reasonOf = (w: ImiWord) =>
    w.category === "忌み数字" ? `「${w.word.includes("4") ? "死" : "苦"}」と同じ音のため、金額や個数で避けられます。`
    : w.category === "生死の直接表現" ? "生死を直接表すため、やわらかい言葉に替えます。"
    : w.category === "重ね言葉" ? `繰り返しの言葉で、${scene === "wedding" ? "再婚" : scene === "funeral" ? "不幸が重なること" : "病気の再発"}を連想させます。`
    : `${config.reason}を連想させるため、避けられます。`;

  return (
    <div className="space-y-6">
      {/* 場面選択 */}
      <div role="group" aria-label="場面" className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-slate-100 dark:bg-zinc-800 rounded-2xl p-1.5">
        {IMI_SCENES.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={scene === s.id}
            onClick={() => setScene(s.id)}
            className={`min-h-11 py-2 px-2 rounded-xl text-[13px] font-semibold transition-colors ${
              scene === s.id
                ? "bg-slate-800 dark:bg-zinc-100 text-white dark:text-zinc-900"
                : "bg-transparent text-slate-600 dark:text-zinc-400"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* テキストエリア */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-700 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 dark:border-zinc-800">
          <label htmlFor="imi-input" className="text-sm font-medium text-slate-700 dark:text-slate-300">文章を入力</label>
          <button type="button" onClick={() => setText("")} aria-label="入力を消す" className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <textarea
          id="imi-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={config.placeholder}
          className="w-full h-56 p-4 text-base text-slate-900 dark:text-white bg-transparent resize-y focus:outline-none leading-relaxed placeholder:text-slate-400 dark:placeholder:text-zinc-600"
        />
      </div>
      {!text && (
        <button type="button" onClick={() => setText(config.sample)} className="min-h-11 px-4 rounded-xl border border-slate-200 dark:border-zinc-700 text-[13px] font-medium text-slate-700 dark:text-zinc-300 hover:border-slate-400 transition-colors">
          例文で試す（{config.label}）
        </button>
      )}

      {/* 結果 */}
      {text.trim() && (
        <div className="space-y-4">
          <div
            role="status"
            className={`rounded-2xl border p-4 flex items-center gap-3 ${
              groups.length > 0
                ? "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40"
                : "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40"
            }`}
          >
            {groups.length > 0 ? (
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            ) : (
              <CircleCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            )}
            <p className={`text-sm font-semibold ${groups.length > 0 ? "text-amber-800 dark:text-amber-300" : "text-emerald-800 dark:text-emerald-300"}`}>
              {groups.length > 0
                ? `${groups.length}種類・計${hits.length}箇所の言葉が見つかりました`
                : `「${config.label}」の忌み言葉${wordsForScene(scene).length}語の中には、当てはまるものがありませんでした`}
            </p>
          </div>

          {groups.length > 0 && (
            <>
              <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-700 p-4">
                <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">本文の該当箇所</p>
                <div className="text-sm text-slate-700 dark:text-zinc-300 leading-loose whitespace-pre-wrap break-words">
                  {parts.map((p, i) =>
                    p.hit ? (
                      <mark key={i} className={`rounded px-0.5 ${p.soft ? "bg-slate-200 dark:bg-zinc-700 text-slate-800 dark:text-zinc-100" : "bg-amber-200 dark:bg-amber-800/60 text-amber-900 dark:text-amber-200"}`}>{p.text}</mark>
                    ) : (
                      <span key={i}>{p.text}</span>
                    ),
                  )}
                </div>
              </div>

              <div className="space-y-2">
                {groups.map((g) => (
                  <div key={g.word.word} className="bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-700 p-4">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span className="font-bold text-slate-800 dark:text-zinc-100">{g.forms.map((f) => `「${f}」`).join("")}</span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400">{g.word.category}</span>
                        {g.word.soft && <span className="text-[11px] text-slate-500 dark:text-zinc-400">文脈しだい</span>}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-zinc-400 whitespace-nowrap">{g.count}箇所</span>
                    </div>
                    <p className="text-[13px] text-slate-600 dark:text-zinc-400">{reasonOf(g.word)}{g.word.soft && "気にしない人も多い言葉です。"}</p>
                    <p className="text-[13px] text-blue-700 dark:text-blue-400 mt-1">
                      言い換え：{!g.word.alt || g.word.alt === "（文を書き換える）" ? "置き換えにくい言葉です。別の言い方で文ごと書き直しましょう" : g.word.alt}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <p className="text-[12px] text-slate-500 dark:text-zinc-500 px-1 leading-relaxed">
        ※ 入力した文章は外部に送信されません。代表的な言葉を機械的に探すため、意味の違う言葉を拾ったり、見落としたりすることがあります。最後はご自身で読み返してください。
      </p>
    </div>
  );
}
