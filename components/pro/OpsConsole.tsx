"use client";
// ============================================================
// 制作運用コンソール（社内用・§10 / §12 / §15）
//
// 顧客向け画面ではないので装飾しない。必要なのは
//   いま何件動いているか / 次に何をすべきか / QAで何が残っているか
// の3つだけ。
//
// 合言葉はブラウザのメモリにだけ置き、保存しない。
// リロードで再入力になるが、共有端末で開いたまま離席する事故より軽い。
// ============================================================
import { useCallback, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { QA_CASES } from "@/lib/pro/qa";
import type { OrderStatus } from "@/lib/pro/types";

interface OpsOrder {
  id: string;
  accessToken: string;
  status: OrderStatus;
  email: string;
  amountJpy: number;
  testMode: boolean;
  createdAt: string;
  confirmedAt: string | null;
  hasStructured: boolean;
  qaPassed: boolean | null;
  outstandingQa: string[];
  internalNotes: string[];
  /** 顧客からのデータ削除依頼。未依頼なら null。 */
  deletionRequest: { requestedAt: string; note: string | null } | null;
}

interface Gate {
  purchaseEnabled: boolean;
  reason: string | null;
  remainingSlots: number;
  maxConcurrentOrders: number;
}

/**
 * キャンセルできる状態（遷移表 ALLOWED_TRANSITIONS と一致させている）。
 * 納品後はキャンセルではなく「完了にする」で閉じる。
 */
const CANCELLABLE: OrderStatus[] = [
  "PAID",
  "REQUIREMENTS_PENDING",
  "REQUIREMENTS_SUBMITTED",
  "CONFIRMATION_PENDING",
  "CONFIRMED",
];

/** 状態ごとに「次に押すボタン」を1つだけ出す。迷わせない。 */
const NEXT_ACTION: Partial<Record<OrderStatus, { to: OrderStatus; label: string }>> = {
  CONFIRMED: { to: "IN_PRODUCTION", label: "制作を開始" },
  QA: { to: "READY_FOR_DELIVERY", label: "納品準備へ（QA PASS必須）" },
  REVISION_REQUESTED: { to: "IN_PRODUCTION", label: "修正対応を開始" },
  READY_FOR_DELIVERY: { to: "DELIVERED", label: "納品済みにする" },
  DELIVERED: { to: "CLOSED", label: "完了にする" },
};

export function OpsConsole() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  /**
   * 合言葉の入力欄への参照。
   *
   * React の state だけを信頼しない理由:
   *   パスワードマネージャや自動操作は input.value を直接書き換えることがあり、
   *   その場合 onChange が発火せず state は空のままになる。
   *   結果、空の合言葉が送られて401（「認証が必要です」）になり、
   *   利用者からは「正しく入力したのに入れない」ように見える。
   *   送信時は必ずDOMの実値を読む。
   */
  const passwordRef = useRef<HTMLInputElement>(null);
  /** 認証後のAPI呼び出しで使う合言葉。state更新の反映待ちに依存しないよう保持する。 */
  const authedPassword = useRef("");
  const [orders, setOrders] = useState<OpsOrder[]>([]);
  const [gate, setGate] = useState<Gate | null>(null);
  const [driver, setDriver] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (pw?: string) => {
      // 合言葉の解決順:
      //   引数 → 入力欄の実値 → 認証時に保持した値 → state
      // 空文字は「指定なし」として次の候補へ落とす。
      //   （認証後は入力欄が外れており、state は自動入力だと空のままになり得るため、
      //     空を指定ありとして扱うと再読み込みが無言で失敗する）
      // 前後の空白は落とす（手順書からのコピーで混入しやすいため）。
      const candidates = [pw, passwordRef.current?.value, authedPassword.current, password];
      const resolved = (candidates.find((v) => typeof v === "string" && v.trim() !== "") ?? "").trim();
      if (resolved === "") {
        setError("合言葉を入力してください。");
        return false;
      }
      authedPassword.current = resolved;

      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/pro/ops/orders", {
          headers: { "x-pro-ops-password": resolved },
        });
        const data = await response.json();
        if (!response.ok || !data.ok) {
          setError(data.message ?? "読み込みに失敗しました。");
          setLoading(false);
          return false;
        }
        setOrders(data.orders);
        setGate(data.gate);
        setDriver(data.storeDriver);
        setAuthed(true);
        setLoading(false);
        return true;
      } catch {
        setError("通信に失敗しました。");
        setLoading(false);
        return false;
      }
    },
    [password]
  );

  /** 納品物などのファイル送信。JSONのact()とは別経路。 */
  const upload = async (path: string, form: FormData) => {
    setError(null);
    const response = await fetch(path, {
      method: "POST",
      headers: { "x-pro-ops-password": authedPassword.current },
      body: form,
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      setError(data.message ?? "アップロードに失敗しました。");
      return;
    }
    await load(authedPassword.current);
  };

  const act = async (path: string, body: unknown) => {
    setError(null);
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-pro-ops-password": authedPassword.current },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      setError(data.message ?? "操作に失敗しました。");
      return;
    }
    await load(authedPassword.current);
  };

  if (!authed) {
    return (
      <div className="max-w-sm mx-auto px-4 py-20">
        <h1 className="text-lg font-bold text-slate-900 dark:text-white mb-4">制作運用コンソール</h1>
        {/*
          実フォームにしている理由:
            Enterでの送信・パスワードマネージャの自動入力が正しく働く。
            値は送信時に passwordRef から読むため、入力方法を問わず成立する。
        */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            load();
          }}
        >
          <label htmlFor="ops-password" className="sr-only">
            合言葉
          </label>
          <input
            id="ops-password"
            name="ops-password"
            ref={passwordRef}
            type="password"
            autoComplete="current-password"
            defaultValue={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="合言葉"
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-900 dark:text-white"
          />
          {error && (
            <p role="alert" className="text-[13px] text-red-600 mt-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium"
          >
            {loading ? "確認中…" : "開く"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">制作運用コンソール</h1>
        <button
          type="button"
          onClick={() => load(authedPassword.current)}
          className="text-[13px] text-slate-500 hover:text-slate-800 dark:hover:text-zinc-200"
        >
          再読み込み
        </button>
      </header>

      {/* 受注枠の状況（§15） */}
      {gate && (
        <div className="rounded-xl border border-slate-200 dark:border-zinc-700 p-4 text-[13px]">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <span>
              販売:{" "}
              <strong className={gate.purchaseEnabled ? "text-emerald-600" : "text-amber-600"}>
                {gate.purchaseEnabled ? "受付中" : `停止中（${gate.reason}）`}
              </strong>
            </span>
            <span className="tabular-nums">
              残り枠: {gate.remainingSlots} / {gate.maxConcurrentOrders}
            </span>
            <span>保存先: {driver}</span>
          </div>
          <p className="text-[12px] text-slate-500 dark:text-zinc-400 mt-2">
            販売の停止・再開は環境変数 PRO_SALES_MODE（open / paused / closed）で切り替えます。
          </p>
        </div>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 dark:bg-red-950/30 px-4 py-3 text-[13px] text-red-700 dark:text-red-400">
          {error}
        </p>
      )}

      {orders.length === 0 && (
        <p className="text-[14px] text-slate-500 dark:text-zinc-400">ご注文はまだありません。</p>
      )}

      {orders.map((order) => (
        <OrderCard key={order.id} order={order} onAct={act} onUpload={upload} />
      ))}
    </div>
  );
}

function OrderCard({
  order,
  onAct,
  onUpload,
}: {
  order: OpsOrder;
  onAct: (path: string, body: unknown) => Promise<void>;
  onUpload: (path: string, form: FormData) => Promise<void>;
}) {
  const [qaOpen, setQaOpen] = useState(false);
  const [delivering, setDelivering] = useState(false);
  const next = NEXT_ACTION[order.status];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-zinc-700 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11.5px] font-medium">
              {order.status}
            </span>
            {order.testMode && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-[11px]">
                TEST
              </span>
            )}
            {order.qaPassed === true && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-[11px]">
                QA PASS
              </span>
            )}
          </div>
          <div className="text-[13px] text-slate-600 dark:text-zinc-400 truncate">{order.email}</div>
          <div className="text-[11.5px] text-slate-400 font-mono truncate">{order.id}</div>
        </div>
        <a
          href={`/orders/${order.accessToken}`}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-[12.5px] text-blue-600 hover:underline"
        >
          顧客画面を開く
        </a>
      </div>

      {/* 顧客からのデータ削除依頼。見落とすと信頼を損なうため最上部へ出す。 */}
      {order.deletionRequest && (
        <div className="mb-3 rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-3 py-2.5">
          <p className="text-[12.5px] font-medium text-amber-900 dark:text-amber-300">
            データ削除の依頼あり（
            {new Date(order.deletionRequest.requestedAt).toLocaleString("ja-JP")} 受付）
          </p>
          {order.deletionRequest.note && (
            <p className="mt-1 text-[12px] text-amber-800 dark:text-amber-400">
              {order.deletionRequest.note}
            </p>
          )}
        </div>
      )}

      {order.internalNotes.length > 0 && (
        <ul className="mb-3 space-y-1">
          {order.internalNotes.map((n) => (
            <li key={n} className="text-[12.5px] text-amber-700 dark:text-amber-400">
              ⚠ {n}
            </li>
          ))}
        </ul>
      )}

      {order.outstandingQa.length > 0 && order.hasStructured && (
        <p className="text-[12.5px] text-slate-500 dark:text-zinc-400 mb-3">
          QA未完了: {order.outstandingQa.join(", ")}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {/* 制作枠を解放する操作。遷移表で許可された状態でだけ出す。 */}
        {CANCELLABLE.includes(order.status) && (
          <button
            type="button"
            onClick={() => {
              if (!confirm("この注文をキャンセルしますか？（制作枠が解放されます）")) return;
              onAct(`/api/pro/ops/orders/${order.id}/status`, { status: "CANCELLED" });
            }}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 text-[13px] text-slate-600 dark:text-zinc-400"
          >
            キャンセル
          </button>
        )}
        {next && (
          <button
            type="button"
            onClick={() => onAct(`/api/pro/ops/orders/${order.id}/status`, { status: next.to })}
            className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[13px] font-medium"
          >
            {next.label}
          </button>
        )}
        {(order.status === "IN_PRODUCTION" || order.status === "QA") && (
          <button
            type="button"
            onClick={() => setQaOpen((v) => !v)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 text-[13px]"
          >
            {qaOpen ? "QA入力を閉じる" : "QA結果を記録"}
          </button>
        )}
      </div>

      {qaOpen && <QaForm order={order} onAct={onAct} />}

      {/* 納品物の登録。QA PASS後（READY_FOR_DELIVERY）だけ表示する。 */}
      {order.status === "READY_FOR_DELIVERY" && (
        <div className="mt-4 border-t border-slate-100 dark:border-zinc-800 pt-4">
          <p className="text-[13px] font-medium text-slate-800 dark:text-zinc-200 mb-1">
            納品物を登録
          </p>
          <p className="text-[11.5px] text-slate-500 dark:text-zinc-400 mb-2">
            登録すると顧客のご注文ページに表示され、状態が「納品済み」になります。
          </p>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 dark:border-zinc-700 px-4 py-2 text-[13px]">
            {delivering ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            {delivering ? "アップロード中…" : "ファイルを選んで納品する"}
            <input
              type="file"
              multiple
              className="sr-only"
              disabled={delivering}
              onChange={async (e) => {
                const selected = e.target.files;
                if (!selected || selected.length === 0) return;
                setDelivering(true);
                const form = new FormData();
                for (const file of Array.from(selected)) form.append("file", file);
                await onUpload(`/api/pro/ops/orders/${order.id}/delivery`, form);
                setDelivering(false);
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}

/**
 * QA記録フォーム。
 * expected_vs_actual だけは欄を出さない。サーバー側が
 * 顧客の期待値と実測値を突き合わせて判定するため（自己申告を受け付けない）。
 */
function QaForm({
  order,
  onAct,
}: {
  order: OpsOrder;
  onAct: (path: string, body: unknown) => Promise<void>;
}) {
  const cases = QA_CASES.filter((c) => c.id !== "expected_vs_actual");
  const [results, setResults] = useState<Record<string, { outcome: string; detail: string }>>({});
  const [actuals, setActuals] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    setSubmitting(true);
    // 「AC-01=1234560」を1行ずつ。運用の手間を最小にする。
    const parsed: Record<string, string> = {};
    for (const line of actuals.split("\n")) {
      const [id, ...rest] = line.split("=");
      if (id?.trim() && rest.length > 0) parsed[id.trim()] = rest.join("=").trim();
    }
    await onAct(`/api/pro/ops/orders/${order.id}/qa`, {
      cases: Object.entries(results).map(([caseId, v]) => ({ caseId, ...v })),
      actuals: parsed,
    });
    setSubmitting(false);
  };

  return (
    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800 space-y-3">
      {cases.map((c) => (
        <div key={c.id} className="grid sm:grid-cols-[1fr_auto] gap-2 items-start">
          <div>
            <div className="text-[13px] font-medium text-slate-800 dark:text-zinc-200">{c.title}</div>
            <div className="text-[11.5px] text-slate-500 dark:text-zinc-400 mb-1">{c.description}</div>
            <input
              type="text"
              placeholder="何を確認したか（PASSには必須）"
              value={results[c.id]?.detail ?? ""}
              onChange={(e) =>
                setResults((p) => ({
                  ...p,
                  [c.id]: { outcome: p[c.id]?.outcome ?? "pass", detail: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[13px]"
            />
          </div>
          <select
            value={results[c.id]?.outcome ?? "pass"}
            onChange={(e) =>
              setResults((p) => ({
                ...p,
                [c.id]: { outcome: e.target.value, detail: p[c.id]?.detail ?? "" },
              }))
            }
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[13px]"
          >
            <option value="pass">pass</option>
            <option value="fail">fail</option>
            <option value="skipped">skipped</option>
          </select>
        </div>
      ))}

      <div>
        <div className="text-[13px] font-medium text-slate-800 dark:text-zinc-200">
          期待値との照合（実測値）
        </div>
        <div className="text-[11.5px] text-slate-500 dark:text-zinc-400 mb-1">
          1行につき「AC-01=1234560」の形式。判定はサーバー側で行います。
        </div>
        <textarea
          rows={4}
          value={actuals}
          onChange={(e) => setActuals(e.target.value)}
          placeholder={"AC-01=1234560\nAC-02=286"}
          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[13px] font-mono"
        />
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={submitting}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-[13px] font-medium"
      >
        {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
        QA結果を記録
      </button>
    </div>
  );
}
