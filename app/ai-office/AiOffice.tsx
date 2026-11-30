"use client";
// ============================================================
// AI社員の小さなオフィス（画面の本体）
// 設定と作業ログはこの端末のブラウザ（localStorage）にだけ保存する
// ============================================================
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Check, ClipboardCopy, Plus, RotateCcw, Trash2, X } from "lucide-react";
import {
  COLORS,
  COLOR_KEYS,
  LOG_PROMPT,
  MAX_MEMBERS,
  MAX_TASKS,
  PHASE_LABEL,
  SAMPLE,
  STATUSES,
  clearOffice,
  effectiveStatus,
  loadOffice,
  newMember,
  parseLog,
  phaseForHour,
  sameName,
  saveOffice,
  statusLabel,
  type Member,
  type Office,
  type Phase,
  type StatusKey,
} from "@/lib/ai-office/office";
import { OfficeScene, VIEW_W, ceoZone, deskLayout, type Desk } from "./OfficeScene";
import s from "./ai-office.module.css";

type Preview = "auto" | "morning" | "evening" | "latenight";
const PREVIEWS: { key: Preview; label: string }[] = [
  { key: "auto", label: "いま" },
  { key: "morning", label: "朝" },
  { key: "evening", label: "夕方" },
  { key: "latenight", label: "深夜" },
];
const STATUS_DOT: Record<StatusKey, string> = {
  working: "#2f9e63",
  worked: "#2a9d8f",
  off: "#8a8578",
  judge: "#3d7bc4",
  waiting: "#d98a12",
};
const STATUS_LINES: Record<StatusKey, string[]> = {
  working: ["集中して作業中…", "もうすぐ形になるよ", "いい感じに進んでる！"],
  worked: ["今日の仕事、おわったよ", "報告、まとめておいたよ"],
  off: ["今日はのんびり…", "出番が来たら呼んでね"],
  judge: ["判断、待ってるよ", "どっちでいく？決めてね"],
  waiting: ["次の依頼、待ってるよ", "なんでも頼んでね"],
};
const DOZE_LINES = ["むにゃ…", "あと5分だけ…", "Zzz… ねむ…", "（うたた寝中）"];
const WEEK = ["日", "月", "火", "水", "木", "金", "土"];
const pad = (n: number) => String(n).padStart(2, "0");

/** 名札・アバター用の短い名前（英字は2文字、日本語は1文字） */
const initials = (name: string) => {
  const n = name.trim();
  if (!n) return "?";
  return /^[A-Za-z]/.test(n) ? n.slice(0, 2) : [...n][0];
};

/** 社員の色を、明るい表示とダーク表示の両方で使える CSS 変数にする */
const colorVars = (m: Member | undefined): CSSProperties | undefined => {
  if (!m) return undefined;
  const c = COLORS[m.color];
  return { "--c-bg": c.chipBg, "--c-fg": c.chipFg, "--c-bgd": c.chipBgDark, "--c-fgd": c.chipFgDark } as CSSProperties;
};

export function AiOffice() {
  const [office, setOffice] = useState<Office>(SAMPLE);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [preview, setPreview] = useState<Preview>("auto");
  const [selected, setSelected] = useState<string | null>(SAMPLE.members[0]?.id ?? null);
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLElement>(null);
  const promptRef = useRef<HTMLPreElement>(null);

  // 保存してある設定を読み込み、時計を動かす
  useEffect(() => {
    const saved = loadOffice();
    if (saved) {
      setOffice(saved);
      setSelected(saved.members[0]?.id ?? "ceo");
    }
    setReady(true);
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (ready && !office.isSample) saveOffice(office);
  }, [office, ready]);

  const update = useCallback((fn: (o: Office) => Office) => {
    setOffice((o) => ({ ...fn(o), isSample: false }));
  }, []);
  const updateMember = (id: string, patch: Partial<Member>) =>
    update((o) => ({ ...o, members: o.members.map((m) => (m.id === id ? { ...m, ...patch } : m)) }));

  const { entries, skipped } = useMemo(() => parseLog(office.log), [office.log]);
  const phase: Phase = preview !== "auto" ? preview : now ? phaseForHour(now.getHours()) : "day";
  const layout = deskLayout(office.members);
  const desks: Desk[] = layout.desks.map((d) => ({ ...d, status: effectiveStatus(d.member, entries) }));
  const statusOf = (m: Member) => effectiveStatus(m, entries);

  // 夜・深夜はソファでうたた寝する社員がひとり（出番なしの人、いなければいちばん後ろの席の人）
  const dozer =
    phase === "night" || phase === "latenight"
      ? (office.members.find((m) => statusOf(m) === "off") ?? office.members[office.members.length - 1] ?? null)
      : null;

  // ── 吹き出し（2つが交互に掛け合う） ──
  const [bubbles, setBubbles] = useState<{ text: string; x: number; y: number; show: boolean; key: number }[]>([
    { text: "", x: 0, y: 0, show: false, key: 0 },
    { text: "", x: 0, y: 0, show: false, key: 0 },
  ]);
  const bubbleState = useRef({ turn: 0, seq: 0, line: {} as Record<string, number> });
  const sceneRef = useRef({ desks, height: layout.height, loungeY: layout.loungeY, phase, dozer, entries });
  sceneRef.current = { desks, height: layout.height, loungeY: layout.loungeY, phase, dozer, entries };

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const say = () => {
      const { desks: ds, height, loungeY, phase: ph, dozer: dz, entries: es } = sceneRef.current;
      const st = bubbleState.current;
      const slot = st.turn % 2;
      st.turn++;
      let text = "";
      let x = 0;
      let y = 0;
      if (ph === "latenight" && dz) {
        const i = (st.line.doze ?? 0) % DOZE_LINES.length;
        st.line.doze = i + 1;
        text = DOZE_LINES[i];
        x = 27;
        y = ((440 + loungeY) / height) * 100;
      } else {
        const awake = ds.filter((d) => !dz || d.member.id !== dz.id);
        if (!awake.length) return;
        const d = awake[st.seq % awake.length];
        st.seq++;
        const mine = es.filter((e) => sameName(e.name, d.member.name)).map((e) => e.text);
        const pool = [d.member.line, ...d.member.tasks, ...mine.slice(-2), ...STATUS_LINES[d.status]].filter((t) => t && t.trim());
        const i = (st.line[d.member.id] ?? 0) % pool.length;
        st.line[d.member.id] = i + 1;
        text = pool[i];
        x = (d.cx / VIEW_W) * 100;
        y = ((d.headY - 34) / height) * 100;
      }
      setBubbles((b) => b.map((v, k) => (k === slot ? { text, x, y, show: true, key: v.key + 1 } : v)));
      timers.push(setTimeout(() => setBubbles((b) => b.map((v, k) => (k === slot ? { ...v, show: false } : v))), 3100));
    };
    timers.push(setTimeout(say, 700), setTimeout(say, 1900));
    const iv = setInterval(say, 2400);
    return () => {
      clearInterval(iv);
      timers.forEach(clearTimeout);
    };
  }, []);

  const select = (id: string) => {
    setSelected(id);
    if (typeof window !== "undefined" && window.innerWidth <= 920) {
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(LOG_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // コピーできない環境では、文面を選択状態にする
      const el = promptRef.current;
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(r);
      }
    }
  };

  const resetToSample = () => {
    clearOffice();
    setOffice(SAMPLE);
    setSelected(SAMPLE.members[0].id);
    setConfirmReset(false);
  };

  const company = office.company.trim() || "わたしの会社";
  const dateLabel = now ? `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日（${WEEK[now.getDay()]}）` : "";
  const clock = now ? { h: now.getHours(), m: now.getMinutes(), s: now.getSeconds() } : null;
  const sel = office.members.find((m) => m.id === selected);
  const selEntries = sel ? entries.filter((e) => sameName(e.name, sel.name)) : [];
  const memberByName = (name: string) => office.members.find((m) => sameName(m.name, name));
  const ceo = ceoZone(layout.height, layout.loungeY);
  const sceneLabel = `ドット絵風のオフィス。${office.members.length}人のAI社員がデスクにいる。${office.members
    .map((m) => `${m.name || "名前なし"}（${statusLabel(statusOf(m))}）`)
    .join("、")}`;

  return (
    <div className={s.wrap}>
      <div className={s.topstrip}>
        <div className={s.brand}>
          <div className={`${s.mark} ${s.maru}`} aria-hidden>
            {initials(company).slice(0, 1)}
          </div>
          <div style={{ minWidth: 0 }}>
            <h1 className={s.maru}>{company} 小さなオフィス</h1>
            <p>AI社員が働く様子を、作業ログから再現しています</p>
          </div>
        </div>
        <div className={s.topRight}>
          <div className={s.clockChip}>
            <span className={s.dot} />
            <b>{clock ? `${pad(clock.h)}:${pad(clock.m)}:${pad(clock.s)}` : "--:--:--"}</b>
            <span>{dateLabel}</span>
          </div>
          <div className={s.phaseChip}>
            {PHASE_LABEL[phase]}
            {preview !== "auto" ? "（プレビュー）" : ""}
          </div>
          <div className={s.phaseBtns} role="group" aria-label="時間帯のプレビュー">
            {PREVIEWS.map((p) => (
              <button key={p.key} type="button" aria-pressed={preview === p.key} onClick={() => setPreview(p.key)}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {office.isSample && (
        <p className={s.sampleNote}>
          これはサンプルです。下の設定から自分の会社に変えられます。
          <button type="button" className={s.linkBtn} onClick={() => settingsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
            設定へ進む
          </button>
        </p>
      )}

      <div className={s.layout}>
        {/* ── オフィス ── */}
        <section className={s.stageCard} aria-label="オフィスの様子">
          <div className={s.stage} data-phase={phase}>
            <OfficeScene
              desks={desks}
              height={layout.height}
              loungeY={layout.loungeY}
              phase={phase}
              company={company}
              goal={office.goal}
              dozer={dozer}
              clock={clock}
              label={sceneLabel}
            />
            <div className={s.nightveil} />
            {bubbles.map((b, i) => (
              <div key={`${i}-${b.key}`} className={`${s.bubble} ${b.show ? s.show : ""}`} style={{ left: `${b.x}%`, top: `${b.y}%` }} aria-hidden>
                {b.text}
              </div>
            ))}
            {desks.map((d) => (
              <button
                key={d.member.id}
                type="button"
                className={`${s.hotzone} ${selected === d.member.id ? s.sel : ""}`}
                style={{
                  left: `${((d.cx - 100) / VIEW_W) * 100}%`,
                  top: `${((d.headY - 44) / layout.height) * 100}%`,
                  width: `${(200 / VIEW_W) * 100}%`,
                  height: `${(160 / layout.height) * 100}%`,
                }}
                aria-label={`${d.member.name || "名前なし"}（${d.member.role || "役割なし"}）について見る`}
                onClick={() => select(d.member.id)}
              >
                <span className={s.tag}>
                  <i style={{ background: STATUS_DOT[d.status] }} />
                  {d.member.name || "名前なし"}
                  {d.member.role && <span className={s.tt}>{d.member.role}</span>}
                </span>
              </button>
            ))}
            <button
              type="button"
              className={`${s.hotzone} ${selected === "ceo" ? s.sel : ""}`}
              style={{ left: `${ceo.left}%`, top: `${ceo.top}%`, width: `${ceo.width}%`, height: `${ceo.height}%` }}
              aria-label="CEO（あなた）について見る"
              onClick={() => select("ceo")}
            >
              <span className={s.tag}>
                <i style={{ background: "#8a8578" }} />
                CEO
              </span>
            </button>
          </div>
          <div className={s.stageFoot}>
            <span className={s.legend}>
              {STATUSES.map((st) => (
                <span key={st.key}>
                  <i style={{ background: STATUS_DOT[st.key] }} />
                  {st.label}
                </span>
              ))}
            </span>
            <span>社員をタップすると、役割と今日の仕事が見られます。時刻ボタンで朝・夕方・深夜の様子も試せます。</span>
          </div>
        </section>

        {/* ── メンバー一覧・詳細・目標・今日の出来事 ── */}
        <aside className={s.panel}>
          <div className={s.card}>
            <h2 className={s.maru}>
              社員の様子 <span className={s.sub}>{dateLabel ? `${dateLabel}の作業ログより` : "今日の作業ログより"}</span>
            </h2>
            <div className={s.members}>
              {office.members.map((m) => {
                const st = statusOf(m);
                return (
                  <button key={m.id} type="button" className={`${s.member} ${selected === m.id ? s.sel : ""}`} onClick={() => select(m.id)}>
                    <span className={`${s.avatar} ${s.maru}`} data-c style={colorVars(m)}>
                      {initials(m.name)}
                    </span>
                    <span className={s.who}>
                      <b>{m.name || "名前なし"}</b>
                      <small>{m.role || "役割は未設定"}</small>
                    </span>
                    <span className={`${s.status} ${s[`st-${st}`]}`}>
                      <i />
                      {statusLabel(st)}
                    </span>
                  </button>
                );
              })}
              <button type="button" className={`${s.member} ${selected === "ceo" ? s.sel : ""}`} onClick={() => select("ceo")}>
                <span className={`${s.avatar} ${s.maru}`} style={{ background: "var(--gray-bg)", color: "var(--ink2)" }}>
                  あ
                </span>
                <span className={s.who}>
                  <b>あなた</b>
                  <small>CEO</small>
                </span>
                <span className={`${s.status} ${s["st-ceo"]}`}>
                  <i />
                  最終判断
                </span>
              </button>
            </div>
          </div>

          {(sel || selected === "ceo") && (
            <div className={`${s.card} ${s.detail}`} ref={detailRef} aria-live="polite" key={selected ?? ""}>
              <div className={s.detailHead}>
                <h2 className={s.maru}>{sel ? `${sel.name || "名前なし"} — ${statusLabel(statusOf(sel))}` : "あなた"}</h2>
                <button type="button" className={s.close} aria-label="閉じる" onClick={() => setSelected(null)}>
                  <X size={16} aria-hidden />
                </button>
              </div>
              <div className={s.dtitle}>
                <span className={s.lab}>役割</span>
                <span>{sel ? sel.role || "未設定" : "CEO"}</span>
              </div>
              {sel ? (
                <>
                  <h3>今日のタスク</h3>
                  {sel.tasks.filter((t) => t.trim()).length ? (
                    <ul>
                      {sel.tasks
                        .filter((t) => t.trim())
                        .map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                    </ul>
                  ) : (
                    <p className={s.empty}>タスクはまだありません。下の設定で追加できます。</p>
                  )}
                  {selEntries.length > 0 && (
                    <>
                      <h3>今日の作業ログ</h3>
                      <ul>
                        {selEntries.map((e, i) => (
                          <li key={i}>
                            {e.time} {e.text}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </>
              ) : (
                <p>このオフィスの社長です。AI社員への指示と、最終判断はあなたの仕事。席はたいてい空席です。</p>
              )}
            </div>
          )}

          <div className={s.card}>
            <h2 className={s.maru}>
              今月の目標 <span className={s.sub}>ホワイトボードより</span>
            </h2>
            <div className={s.goalbar}>
              <div className={s.row}>
                <span>{office.goal.title || "目標は未設定"}</span>
                <span>{office.goal.progress}%</span>
              </div>
              <div className={s.track} role="progressbar" aria-valuenow={office.goal.progress} aria-valuemin={0} aria-valuemax={100} aria-label="目標の進み具合">
                <div className={s.fill} style={{ width: `${office.goal.progress}%` }} />
              </div>
              {office.goal.memo && <small>{office.goal.memo}</small>}
            </div>
          </div>

          <div className={s.card}>
            <h2 className={s.maru}>
              今日の出来事 <span className={s.sub}>作業ログ {entries.length}件</span>
            </h2>
            {entries.length ? (
              <ul className={s.feed}>
                {entries.map((e, i) => {
                  const m = memberByName(e.name);
                  return (
                    <li key={i}>
                      <time>{e.time}</time>
                      <span className={s.fdot} style={{ background: m ? COLORS[m.color].shirt : "#8a8578" }} />
                      <span className={s.what}>
                        <span className={s.who2} data-c={m ? "" : undefined} style={colorVars(m)}>
                          {e.name}
                        </span>
                        {e.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className={s.empty}>まだ出来事はありません。下の「作業ログ」欄に貼り付けると、ここに並びます。</p>
            )}
          </div>
        </aside>
      </div>

      {/* ── 作業ログ・設定 ── */}
      <div className={s.lower}>
        <section className={s.card} aria-labelledby="aio-log">
          <h2 id="aio-log" className={s.maru}>
            作業ログを貼り付ける
          </h2>
          <p className={s.lead}>「時刻 | 社員名 | 内容」の形で1行に1件。貼るとすぐ「今日の出来事」に並び、名前が出た社員は（ステータスが未設定なら）「今日働いた」になります。</p>
          <textarea
            className={s.textarea}
            value={office.log}
            onChange={(e) => update((o) => ({ ...o, log: e.target.value }))}
            placeholder={"09:12 | チャッピー | 今週の優先順位を整理\n10:05 | Claude君 | モチコ共有ページの修正に着手"}
            aria-label="作業ログ"
            spellCheck={false}
          />
          <p className={s.hint}>
            {entries.length}件を読み取りました。
            {skipped > 0 && <span className={s.warn}>形の違う行が{skipped}行あったので、飛ばしました（例：09:12 | 名前 | 内容）。</span>}
          </p>
          <div className={s.btnRow} style={{ marginTop: 8 }}>
            <button type="button" className={s.btn} onClick={() => update((o) => ({ ...o, log: "" }))} disabled={!office.log}>
              ログを空にする
            </button>
          </div>
          <div className={s.promptBox}>
            <h3>AIにログを書いてもらうお願い文</h3>
            <pre ref={promptRef}>{LOG_PROMPT}</pre>
            <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={copyPrompt}>
              <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                {copied ? <Check size={16} aria-hidden /> : <ClipboardCopy size={16} aria-hidden />}
                {copied ? "コピーしました" : "お願い文をコピー"}
              </span>
            </button>
            <p className={s.hint}>ChatGPT・Claude・Geminiなど、各AIにこの文を送ると、そのまま貼れる形でログを返してくれます。</p>
          </div>
        </section>

        <section className={s.card} ref={settingsRef} aria-labelledby="aio-settings" style={{ scrollMarginTop: 80 }}>
          <h2 id="aio-settings" className={s.maru}>
            設定（自分の会社に変える）
          </h2>
          <div className={s.fields} style={{ marginTop: 8 }}>
            <label className={`${s.field} ${s.full}`}>
              <span>会社名</span>
              <input className={s.input} value={office.company} maxLength={24} onChange={(e) => update((o) => ({ ...o, company: e.target.value }))} placeholder="例：わたしのAI商店" />
            </label>
            <label className={s.field}>
              <span>今月の目標</span>
              <input className={s.input} value={office.goal.title} maxLength={24} onChange={(e) => update((o) => ({ ...o, goal: { ...o.goal, title: e.target.value } }))} placeholder="例：ブログ30記事" />
            </label>
            <label className={s.field}>
              <span>進み具合 {office.goal.progress}%</span>
              <input
                className={s.range}
                type="range"
                min={0}
                max={100}
                step={1}
                value={office.goal.progress}
                onChange={(e) => update((o) => ({ ...o, goal: { ...o.goal, progress: Number(e.target.value) } }))}
              />
            </label>
            <label className={`${s.field} ${s.full}`}>
              <span>進み具合のメモ（任意）</span>
              <input className={s.input} value={office.goal.memo} maxLength={60} onChange={(e) => update((o) => ({ ...o, goal: { ...o.goal, memo: e.target.value } }))} placeholder="例：今週は12記事まで" />
            </label>
          </div>

          {office.members.map((m, idx) => (
            <details key={m.id} className={s.editor} open={idx === 0}>
              <summary className={s.editorHead}>
                <b>
                  {idx + 1}. {m.name || "名前なし"}
                </b>
                <span className={s.sub}>{m.role}</span>
              </summary>
              <div className={s.fields}>
                <label className={s.field}>
                  <span>名前</span>
                  <input className={s.input} value={m.name} maxLength={16} onChange={(e) => updateMember(m.id, { name: e.target.value })} />
                </label>
                <label className={s.field}>
                  <span>役割</span>
                  <input className={s.input} value={m.role} maxLength={24} onChange={(e) => updateMember(m.id, { role: e.target.value })} placeholder="例：リサーチ担当" />
                </label>
                <div className={`${s.field} ${s.full}`}>
                  <span id={`aio-color-${m.id}`}>服の色</span>
                  <div className={s.swatches} role="radiogroup" aria-labelledby={`aio-color-${m.id}`}>
                    {COLOR_KEYS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        role="radio"
                        aria-checked={m.color === c}
                        aria-label={COLORS[c].label}
                        title={COLORS[c].label}
                        className={s.swatch}
                        style={{ background: COLORS[c].shirt }}
                        onClick={() => updateMember(m.id, { color: c })}
                      />
                    ))}
                  </div>
                </div>
                <label className={s.field}>
                  <span>ステータス</span>
                  <select className={s.select} value={m.status} onChange={(e) => updateMember(m.id, { status: e.target.value as StatusKey | "" })}>
                    <option value="">未設定（ログに名前があれば「今日働いた」）</option>
                    {STATUSES.map((st) => (
                      <option key={st.key} value={st.key}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={s.field}>
                  <span>吹き出しの台詞（任意）</span>
                  <input className={s.input} value={m.line} maxLength={30} onChange={(e) => updateMember(m.id, { line: e.target.value })} placeholder="例：今日もがんばるよ！" />
                </label>
                {Array.from({ length: MAX_TASKS }, (_, i) => (
                  <label key={i} className={`${s.field} ${s.full}`}>
                    <span>今日のタスク {i + 1}</span>
                    <input
                      className={s.input}
                      value={m.tasks[i] ?? ""}
                      maxLength={60}
                      onChange={(e) => {
                        const tasks = Array.from({ length: MAX_TASKS }, (_, k) => m.tasks[k] ?? "");
                        tasks[i] = e.target.value;
                        updateMember(m.id, { tasks });
                      }}
                    />
                  </label>
                ))}
              </div>
              <div className={s.btnRow}>
                <button
                  type="button"
                  className={s.btn}
                  disabled={office.members.length <= 1}
                  onClick={() => {
                    update((o) => ({ ...o, members: o.members.filter((x) => x.id !== m.id) }));
                    if (selected === m.id) setSelected(null);
                  }}
                >
                  <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                    <Trash2 size={15} aria-hidden />
                    この社員を外す
                  </span>
                </button>
              </div>
            </details>
          ))}

          <div className={s.btnRow} style={{ marginTop: 12 }}>
            <button
              type="button"
              className={`${s.btn} ${s.btnPrimary}`}
              disabled={office.members.length >= MAX_MEMBERS}
              onClick={() => {
                const m = newMember(office.members);
                update((o) => ({ ...o, members: [...o.members, m] }));
                setSelected(m.id);
              }}
            >
              <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                <Plus size={16} aria-hidden />
                社員を追加（{office.members.length}/{MAX_MEMBERS}人）
              </span>
            </button>
            {confirmReset ? (
              <>
                <button type="button" className={s.btn} onClick={resetToSample}>
                  はい、サンプルに戻す
                </button>
                <button type="button" className={s.btn} onClick={() => setConfirmReset(false)}>
                  やめる
                </button>
              </>
            ) : (
              <button type="button" className={s.btn} onClick={() => setConfirmReset(true)}>
                <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                  <RotateCcw size={15} aria-hidden />
                  サンプルに戻す
                </span>
              </button>
            )}
          </div>
          {confirmReset && <p className={s.hint}>保存してある設定と作業ログが消えて、最初のサンプルに戻ります。</p>}
          <p className={s.privacy}>
            入力した内容は、この端末のブラウザの中だけに保存されます。サーバーには送信されず、ログインも会員登録もいりません。別の端末やブラウザでは、最初のサンプルから始まります。
          </p>
        </section>
      </div>
    </div>
  );
}
