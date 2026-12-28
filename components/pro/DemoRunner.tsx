"use client";
// ============================================================
// デモ（§2 / CEO Product Direction）
//
// 画像ギャラリーにしない。実際にブラウザ上でエンジンを動かし、
//   いまの作業 → 起きている問題 → ツールが行う処理 → 実行結果 → 消える作業
// という順序で見せる。
//
// 納品するツールと同じ engine/ を使っているので、ここで見えた挙動が
// そのまま商品の挙動になる（デモ専用の作り込みをしない）。
//
// 見た目は「技術デモ」ではなく「業務資料」に寄せる。
// 実行ボタンは各デモに1つだけ。装飾で注意を引かない。
// ============================================================
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { runAggregation, type RunResult } from "@/lib/pro/engine/aggregate";
import { DEMOS, type DemoDefinition } from "@/lib/pro/demo/fixtures";
import { trackProDemoRun } from "@/lib/analytics/track";
import { QUIET_BUTTON, SECONDARY_BUTTON, SURFACE, TEXT } from "./ui";

function formatCell(value: string | number): string {
  return typeof value === "number" ? value.toLocaleString("ja-JP") : value;
}

function DemoCard({ demo, index }: { demo: DemoDefinition; index: number }) {
  const [result, setResult] = useState<RunResult | null>(null);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const [activeTable, setActiveTable] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const files = demo.build();
  const totalRows = files.reduce((acc, f) => acc + f.data.rows.length, 0);

  const run = () => {
    setError(null);
    try {
      const started = performance.now();
      const out = runAggregation(
        files.map((f) => ({ name: f.name, header: f.data.header, rows: f.data.rows })),
        demo.rules
      );
      setElapsedMs(performance.now() - started);
      setResult(out);
      setActiveTable(0);
      trackProDemoRun(demo.id);
    } catch (e) {
      // デモが落ちても商品ページ全体を壊さない。
      setError(e instanceof Error ? e.message : "処理に失敗しました。");
    }
  };

  const reset = () => {
    setResult(null);
    setElapsedMs(null);
    setError(null);
  };

  return (
    <article className={`rounded-xl border ${SURFACE.border} overflow-hidden`}>
      {/* 見出し */}
      <header className={`border-b ${SURFACE.border} ${SURFACE.subtle} px-5 py-4 sm:px-6`}>
        <p className={`text-[12.5px] font-medium ${TEXT.meta} mb-1`}>例 {index + 1}</p>
        <h3 className={`text-[15.5px] font-semibold leading-[1.6] ${TEXT.heading}`}>{demo.title}</h3>
      </header>

      <div className="px-5 py-5 sm:px-6 sm:py-6 space-y-6">
        {/* いまの作業 / 問題 */}
        <dl className="space-y-4">
          <div>
            <dt className={`text-[12.5px] font-medium ${TEXT.muted} mb-1.5`}>いまの作業</dt>
            <dd className={`text-[14.5px] leading-[1.85] ${TEXT.body}`}>{demo.before}</dd>
          </div>
          <div>
            <dt className={`text-[12.5px] font-medium ${TEXT.muted} mb-1.5`}>起きている問題</dt>
            <dd className={`text-[14.5px] leading-[1.85] ${TEXT.body}`}>{demo.problem}</dd>
          </div>
          <div>
            <dt className={`text-[12.5px] font-medium ${TEXT.muted} mb-2`}>ツールが行う処理</dt>
            <dd>
              <ol className="space-y-1.5">
                {demo.processing.map((step, i) => (
                  <li key={step} className={`flex gap-2.5 text-[14px] leading-[1.8] ${TEXT.body}`}>
                    <span className={`tabular-nums ${TEXT.meta} shrink-0`}>{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </dd>
          </div>
        </dl>

        {/* 入力と実行 */}
        <div className={`rounded-lg border ${SURFACE.border} px-4 py-3.5`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={`text-[13.5px] leading-[1.7] ${TEXT.muted}`}>
              入力: {demo.inputDescription}
              <span className={TEXT.meta}>（{totalRows.toLocaleString("ja-JP")}行）</span>
            </p>
            {result ? (
              <button type="button" onClick={reset} className={QUIET_BUTTON}>
                最初に戻す
              </button>
            ) : (
              <button type="button" onClick={run} className={SECONDARY_BUTTON}>
                このデモを実行
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-800">
            {error}
          </p>
        )}

        {/* 実行結果 */}
        {result && (
          <div>
            <p className={`text-[12.5px] font-medium ${TEXT.muted} mb-3`}>実行結果</p>

            {/* 処理の内訳。何行がどう扱われたかを必ず見せる。 */}
            <dl className={`flex flex-wrap gap-x-6 gap-y-1.5 mb-4 text-[13.5px] ${TEXT.muted}`}>
              <div className="flex gap-1.5">
                <dt>読み込み</dt>
                <dd className={`tabular-nums font-medium ${TEXT.heading}`}>
                  {result.summary.totalRows.toLocaleString("ja-JP")}行
                </dd>
              </div>
              <div className="flex gap-1.5">
                <dt>集計対象</dt>
                <dd className={`tabular-nums font-medium ${TEXT.heading}`}>
                  {result.summary.usedRows.toLocaleString("ja-JP")}行
                </dd>
              </div>
              {elapsedMs !== null && (
                <div className="flex gap-1.5">
                  <dt>処理時間</dt>
                  <dd className={`tabular-nums font-medium ${TEXT.heading}`}>
                    {elapsedMs < 1 ? "1" : Math.round(elapsedMs)}ミリ秒
                  </dd>
                </div>
              )}
            </dl>

            {result.warnings.length > 0 && (
              <ul className={`mb-4 space-y-1.5 rounded-lg ${SURFACE.subtle} border ${SURFACE.border} px-4 py-3`}>
                {result.warnings.map((w) => (
                  <li key={w} className={`text-[13px] leading-[1.75] ${TEXT.muted}`}>
                    {w}
                  </li>
                ))}
              </ul>
            )}

            {/* 出力される集計表 */}
            {result.tables.length > 1 && (
              <div className="mb-3 flex flex-wrap gap-2" role="tablist" aria-label="集計表の切り替え">
                {result.tables.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={i === activeTable}
                    onClick={() => setActiveTable(i)}
                    className={`rounded-md border px-3 py-1.5 text-[13px] transition-colors ${
                      i === activeTable
                        ? "border-slate-400 bg-slate-100 font-medium text-slate-900"
                        : `${SURFACE.border} ${TEXT.muted} hover:bg-slate-50`
                    }`}
                  >
                    {t.title}
                  </button>
                ))}
              </div>
            )}

            {/* 横に長い表は、ページ全体ではなく表の中だけを横スクロールさせる。 */}
            <div className={`overflow-x-auto rounded-lg border ${SURFACE.border}`}>
              <table className="w-full border-collapse text-[13.5px]">
                <caption className="sr-only">{result.tables[activeTable]?.title}</caption>
                <thead>
                  <tr className={SURFACE.subtle}>
                    {result.tables[activeTable]?.columns.map((c, i) => (
                      <th
                        key={c}
                        scope="col"
                        className={`whitespace-nowrap px-3.5 py-2.5 font-medium ${TEXT.muted} ${
                          i === 0 ? "text-left" : "text-right"
                        }`}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.tables[activeTable]?.rows.slice(0, 8).map((row, ri) => (
                    <tr key={ri} className={`border-t ${SURFACE.border}`}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`whitespace-nowrap px-3.5 py-2.5 ${
                            ci === 0
                              ? `text-left ${TEXT.body}`
                              : `text-right tabular-nums font-medium ${TEXT.heading}`
                          }`}
                        >
                          {formatCell(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {(result.tables[activeTable]?.rows.length ?? 0) > 8 && (
              <p className={`mt-2 text-[12.5px] ${TEXT.meta}`}>
                全{result.tables[activeTable].rows.length}行のうち先頭8行を表示しています。
              </p>
            )}
          </div>
        )}

        {/* 毎月の作業から消えるもの */}
        <div className={`border-t ${SURFACE.border} pt-5`}>
          <p className={`text-[12.5px] font-medium ${TEXT.muted} mb-2.5`}>
            毎月の作業から消えるもの
          </p>
          <ul className="space-y-2">
            {demo.disappears.map((d) => (
              <li key={d} className={`flex gap-3 text-[14px] leading-[1.8] ${TEXT.body}`}>
                <span
                  aria-hidden="true"
                  className="mt-[10px] h-[3px] w-[3px] shrink-0 rounded-full bg-slate-400"
                />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function DemoRunner() {
  return (
    <div className="space-y-5">
      {DEMOS.map((demo, i) => (
        <DemoCard key={demo.id} demo={demo} index={i} />
      ))}
    </div>
  );
}
