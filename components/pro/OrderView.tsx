"use client";
// ============================================================
// ご注文ページ本体（§9 / §7 / §12 / §13）
//
// 【Operation 04.1】Server Component から Client Component へ移した。
//
// 理由:
//   以前はページ側で store を直接読んでいたが、Vercel では
//   ページの関数とAPIの関数が別インスタンスになるため、
//   fsストアの /tmp が共有されず購入直後に404になっていた。
//   store へ触る経路を /api/pro/orders/[token] の1本に集約する。
//
// 表示内容・文言・レイアウトは変更していない（P0修正のみ）。
// ============================================================
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Download, Loader2 } from "lucide-react";
import { ORDER_STATUS_LABEL, type OrderStatus, type StructuredRequirements } from "@/lib/pro/types";
import { ConfirmPanel } from "./ConfirmPanel";
import { RevisionPanel } from "./RevisionPanel";
import { Container, PrimaryLink, SURFACE, TEXT, TestModeNotice } from "./ui";
import { DeletionRequestPanel, type DeletionRequestView } from "./DeletionRequestPanel";
import { BUG_WARRANTY_DAYS, CUSTOMER_FILE_RETENTION_DAYS } from "@/lib/pro/product";

interface CustomerFile {
  id: string;
  name: string;
  sizeBytes: number;
}

interface DeliveryFile extends CustomerFile {
  expiresAt: string;
}

interface QaCaseView {
  caseId: string;
  outcome: "pass" | "fail" | "skipped";
  detail: string;
}

interface OrderView {
  accessToken: string;
  status: OrderStatus;
  testMode: boolean;
  confirmedAt: string | null;
  structured: StructuredRequirements | null;
  qa: { passed: boolean; cases: QaCaseView[] } | null;
  deletionRequest: DeletionRequestView | null;
}

/** 顧客に見せる進行段階。内部の13状態をそのまま並べない。 */
const TIMELINE: { label: string; statuses: OrderStatus[] }[] = [
  { label: "お申し込み", statuses: ["PAID"] },
  { label: "内容のご記入", statuses: ["REQUIREMENTS_PENDING", "REQUIREMENTS_SUBMITTED"] },
  { label: "仕様のご確認", statuses: ["CONFIRMATION_PENDING"] },
  { label: "制作・動作確認", statuses: ["CONFIRMED", "IN_PRODUCTION", "QA", "REVISION_REQUESTED"] },
  { label: "納品", statuses: ["READY_FOR_DELIVERY", "DELIVERED", "CLOSED"] },
];

function stageIndex(status: OrderStatus): number {
  const index = TIMELINE.findIndex((s) => s.statuses.includes(status));
  return index < 0 ? 0 : index;
}

/**
 * 「次に何が起きるか」「自分は何をすればよいか」を状態ごとに1文で言い切る。
 * 顧客が待っていてよいのか、行動が必要なのかを迷わせない。
 */
const NEXT_ACTION: Record<OrderStatus, { youDo: string | null; weDo: string }> = {
  PAID: { youDo: "作成するツールの内容をご記入ください。", weDo: "ご記入をお待ちしています。" },
  REQUIREMENTS_PENDING: {
    youDo: "作成するツールの内容をご記入ください。",
    weDo: "ご記入をお待ちしています。",
  },
  REQUIREMENTS_SUBMITTED: {
    youDo: null,
    weDo: "ご記入内容から仕様を組み立てています。まもなくご確認いただけます。",
  },
  CONFIRMATION_PENDING: {
    youDo: "仕様をご確認のうえ、制作開始にご同意ください。",
    weDo: "ご確認をお待ちしています。同意されるまで制作は始まりません。",
  },
  CONFIRMED: { youDo: null, weDo: "制作の準備をしています。" },
  IN_PRODUCTION: { youDo: null, weDo: "制作を進めています。完了後、動作確認に入ります。" },
  QA: {
    youDo: null,
    weDo: "10項目の動作確認を行っています。お客様の期待値との照合も実施します。",
  },
  READY_FOR_DELIVERY: { youDo: null, weDo: "動作確認が完了しました。まもなく納品します。" },
  DELIVERED: {
    youDo: "納品物をダウンロードのうえ、実際のファイルでお試しください。",
    weDo: `納品から${BUG_WARRANTY_DAYS}日間、合意した動作を満たしていない箇所を無償で修正します。`,
  },
  REVISION_REQUESTED: { youDo: null, weDo: "ご申告の内容を確認しています。" },
  CLOSED: { youDo: null, weDo: "このご注文は完了しています。" },
  CANCELLED: { youDo: null, weDo: "このご注文はキャンセルされています。" },
  REFUNDED: { youDo: null, weDo: "このご注文は返金済みです。" },
};

export function OrderView({ token }: { token: string }) {
  const [order, setOrder] = useState<OrderView | null>(null);
  const [customerFiles, setCustomerFiles] = useState<CustomerFile[]>([]);
  const [deliveryFiles, setDeliveryFiles] = useState<DeliveryFile[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "notfound" | "error">("loading");

  const load = useCallback(async () => {
    try {
      const response = await fetch(`/api/pro/orders/${token}`, { cache: "no-store" });
      if (response.status === 404) {
        setState("notfound");
        return;
      }
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setState("error");
        return;
      }
      setOrder(data.order as OrderView);
      setCustomerFiles(data.files ?? []);
      setDeliveryFiles(data.deliveryFiles ?? []);
      setState("ready");
    } catch {
      setState("error");
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  if (state === "loading") {
    return (
      <Container className="py-20 text-center">
        <Loader2 aria-hidden="true" className="mx-auto mb-4 h-6 w-6 animate-spin text-slate-400" />
        <p className={`text-[14.5px] ${TEXT.muted}`}>ご注文の情報を読み込んでいます…</p>
      </Container>
    );
  }

  if (state === "notfound" || state === "error") {
    return (
      <Container className="py-14">
        <h1 className={`text-[22px] font-semibold tracking-tight ${TEXT.heading} mb-4`}>
          {state === "notfound" ? "ご注文が見つかりませんでした" : "読み込みに失敗しました"}
        </h1>
        <p className={`text-[15px] leading-[1.9] ${TEXT.body} mb-6`}>
          {state === "notfound"
            ? "URLが正しいかご確認ください。お申し込み完了画面に表示されたURLからお入りください。"
            : "通信に問題が発生しました。少し時間をおいて、ページを再読み込みしてください。"}
        </p>
        <button type="button" onClick={load} className={`text-[14px] ${TEXT.muted} underline hover:text-slate-900`}>
          もう一度読み込む
        </button>
      </Container>
    );
  }

  if (!order) return null;

  const current = stageIndex(order.status);
  const structured = order.structured;
  const action = NEXT_ACTION[order.status];

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-9">
        <p className={`text-[13px] ${TEXT.muted} mb-2`}>ご注文ページ</p>
        <h1 className={`text-[23px] font-semibold tracking-tight ${TEXT.heading} mb-4`}>
          EC / CSV 月次締めオートパック
        </h1>
        <p
          className={`inline-flex items-center rounded-md border ${SURFACE.border} ${SURFACE.subtle} px-3 py-1.5 text-[13.5px] font-medium ${TEXT.heading}`}
        >
          {ORDER_STATUS_LABEL[order.status]}
        </p>
      </header>

      {order.testMode && <TestModeNotice className="mb-8" />}

      {/* ---------- 進行状況 ---------- */}
      <section className={`rounded-xl border ${SURFACE.border} p-5 sm:p-6 mb-6`}>
        <h2 className={`text-[14px] font-semibold ${TEXT.heading} mb-4`}>進行状況</h2>
        <ol className="space-y-3.5">
          {TIMELINE.map((stage, i) => {
            const stageState = i < current ? "done" : i === current ? "current" : "todo";
            return (
              <li key={stage.label} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[11.5px] font-semibold tabular-nums ${
                    stageState === "done"
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : stageState === "current"
                        ? "border-blue-700 bg-blue-700 text-white"
                        : `${SURFACE.border} bg-white ${TEXT.meta}`
                  }`}
                >
                  {stageState === "done" ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={`text-[14.5px] ${
                    stageState === "current"
                      ? `font-semibold ${TEXT.heading}`
                      : stageState === "done"
                        ? TEXT.muted
                        : TEXT.meta
                  }`}
                >
                  {stage.label}
                </span>
                {stageState === "current" && <span className="sr-only">（現在の段階）</span>}
              </li>
            );
          })}
        </ol>
      </section>

      {/* ---------- 次に何が起きるか ---------- */}
      <section className={`rounded-xl border ${SURFACE.border} ${SURFACE.subtle} p-5 sm:p-6 mb-8`}>
        <dl className="space-y-4">
          {action.youDo && (
            <div>
              <dt className={`text-[12.5px] font-medium ${TEXT.muted} mb-1`}>
                お客様に行っていただくこと
              </dt>
              <dd className={`text-[15px] font-medium leading-[1.8] ${TEXT.heading}`}>{action.youDo}</dd>
            </div>
          )}
          <div>
            <dt className={`text-[12.5px] font-medium ${TEXT.muted} mb-1`}>この後の流れ</dt>
            <dd className={`text-[14px] leading-[1.85] ${TEXT.body}`}>{action.weDo}</dd>
          </div>
        </dl>

        {(order.status === "PAID" || order.status === "REQUIREMENTS_PENDING") && (
          <div className="mt-5">
            <PrimaryLink href={`/orders/${token}/requirements`}>記入をはじめる</PrimaryLink>
            <p className={`mt-2.5 text-[13px] ${TEXT.muted}`}>
              選択式が中心で、10分ほどで終わります。途中で中断しても、このページから再開できます。
            </p>
          </div>
        )}
      </section>

      {/* ---------- 制作する内容（構造化結果） ---------- */}
      {structured && (
        <section className="mb-8">
          <h2 className={`text-[18px] font-semibold tracking-tight ${TEXT.heading} mb-1.5`}>
            制作する内容
          </h2>
          <p className={`text-[13.5px] leading-[1.8] ${TEXT.muted} mb-5`}>
            ご記入いただいた内容をもとに整理しました。ここに書かれていることが、完成後の確認基準になります。
          </p>

          <div className="space-y-5">
            <SpecBlock title="入力するファイル">
              <SpecRow label="ファイル形式" value={structured.input.fileFormat} />
              <SpecRow label="文字コード" value={structured.input.encoding} />
              <SpecRow
                label="想定する規模"
                value={`最大${structured.input.fileCountMax}ファイル / 最大${structured.input.rowCountMax.toLocaleString("ja-JP")}行`}
              />
              <SpecRow label="日付として使う列" value={structured.input.dateColumn} />
              <SpecRow label="金額として使う列" value={structured.input.amountColumn} />
              {structured.input.columns.length > 0 && (
                <SpecRow label="列名" value={structured.input.columns.join("、")} />
              )}
            </SpecBlock>

            <SpecBlock title="行う処理">
              <SpecList label="そろえる内容" items={structured.process.normalizationRules} />
              <SpecRow label="重複の扱い" value={structured.process.duplicateRule} />
              <SpecRow label="空欄の扱い" value={structured.process.missingRule} />
              <SpecRow label="返品・取消の扱い" value={structured.process.returnHandling} />
              {structured.process.targetStatuses.length > 0 && (
                <SpecRow label="集計対象のステータス" value={structured.process.targetStatuses.join("、")} />
              )}
              <SpecRow label="集計の軸" value={structured.process.aggregationAxes.join("、")} />
              <SpecRow label="集計する数値" value={structured.process.aggregationMeasures.join("、")} />
            </SpecBlock>

            <SpecBlock title="出力する集計表">
              <SpecRow label="形式" value={structured.output.format} />
              <SpecList label="作成する表" items={structured.output.tables} />
              {structured.output.notes && <SpecRow label="軸と列の対応" value={structured.output.notes} />}
            </SpecBlock>

            {structured.acceptanceCriteria.length > 0 && (
              <SpecBlock title="完成の確認基準">
                <p className={`text-[13px] leading-[1.8] ${TEXT.muted} pb-1`}>
                  納品前に、この数字とツールの実行結果を1件ずつ照合し、結果をご報告します。
                </p>
                <ul className="divide-y divide-slate-200">
                  {structured.acceptanceCriteria.map((c) => (
                    <li
                      key={c.id}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5"
                    >
                      <span className={`text-[14px] ${TEXT.body}`}>
                        <span className={`mr-2 tabular-nums ${TEXT.meta}`}>{c.id}</span>
                        {c.description}
                      </span>
                      <span className={`text-[14.5px] font-semibold tabular-nums ${TEXT.heading}`}>
                        {c.expectedValue}
                      </span>
                    </li>
                  ))}
                </ul>
              </SpecBlock>
            )}

            <SpecBlock title="今回は行わないこと">
              <ul className="space-y-2">
                {structured.outOfScope.map((item) => (
                  <li key={item} className={`flex gap-3 text-[13.5px] leading-[1.8] ${TEXT.muted}`}>
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[3px] w-[3px] shrink-0 rounded-full bg-slate-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </SpecBlock>
          </div>

          {order.status === "CONFIRMATION_PENDING" && (
            <div className="mt-6 space-y-4">
              <ConfirmPanel token={token} onConfirmed={load} />
              <Link
                href={`/orders/${token}/requirements`}
                className={`inline-block text-[14px] ${TEXT.muted} underline hover:text-slate-900`}
              >
                記入内容を修正する
              </Link>
            </div>
          )}

          {order.confirmedAt && (
            <p className={`mt-5 text-[13px] ${TEXT.muted}`}>
              {new Date(order.confirmedAt).toLocaleString("ja-JP")} に、この内容でご確認いただきました。
            </p>
          )}
        </section>
      )}

      {/* ---------- 動作確認の結果 ---------- */}
      {order.qa && (
        <section className="mb-8">
          <h2 className={`text-[18px] font-semibold tracking-tight ${TEXT.heading} mb-1.5`}>
            動作確認の結果
          </h2>
          <p className={`text-[13.5px] leading-[1.8] ${TEXT.muted} mb-5`}>
            {order.qa.passed
              ? "すべての項目を確認し、問題がないことを確認しました。"
              : "現在確認を進めています。"}
          </p>
          <ul className={`divide-y divide-slate-200 rounded-xl border ${SURFACE.border}`}>
            {order.qa.cases.map((c) => (
              <li key={c.caseId} className="flex gap-3 px-5 py-3">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 text-[13px] font-semibold ${
                    c.outcome === "pass"
                      ? "text-emerald-700"
                      : c.outcome === "fail"
                        ? "text-red-700"
                        : TEXT.meta
                  }`}
                >
                  {c.outcome === "pass" ? "✓" : c.outcome === "fail" ? "×" : "—"}
                </span>
                <span className={`text-[13.5px] leading-[1.8] ${TEXT.body}`}>{c.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- 納品物 ---------- */}
      {deliveryFiles.length > 0 && (
        <section className="mb-8">
          <h2 className={`text-[18px] font-semibold tracking-tight ${TEXT.heading} mb-1.5`}>納品物</h2>
          <p className={`text-[13.5px] leading-[1.8] ${TEXT.muted} mb-5`}>
            ダウンロードしてお使いください。ツールはお客様のパソコンの中だけで動きます。
          </p>
          <ul className="space-y-2.5">
            {deliveryFiles.map((f) => (
              <li key={f.id}>
                <a
                  href={`/api/pro/orders/${token}/files/${f.id}`}
                  className={`flex items-center gap-3 rounded-lg border ${SURFACE.border} px-4 py-3.5 transition-colors hover:border-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2`}
                >
                  <Download aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-700" />
                  <span className={`min-w-0 flex-1 truncate text-[14.5px] font-medium ${TEXT.heading}`}>
                    {f.name}
                  </span>
                  <span className={`shrink-0 text-[12.5px] tabular-nums ${TEXT.meta}`}>
                    {Math.max(1, Math.round(f.sizeBytes / 1024)).toLocaleString("ja-JP")} KB
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className={`mt-3 text-[13px] ${TEXT.muted}`}>
            ダウンロードの期限は
            {new Date(deliveryFiles[0].expiresAt).toLocaleDateString("ja-JP")}
            までです。期限内に保存してください。
          </p>
        </section>
      )}

      {/* ---------- 修正・質問 ---------- */}
      {(order.status === "DELIVERED" || order.status === "REVISION_REQUESTED") && (
        <section className="mb-8">
          <RevisionPanel
            token={token}
            criteria={structured?.acceptanceCriteria ?? []}
            onSubmitted={load}
          />
        </section>
      )}

      {/* ---------- お預かりしているデータ ----------
          ファイル未提出でも、ご記入内容などはお預かりしている。
          そのため削除依頼の導線は、ファイルの有無にかかわらず常に出す。 */}
      <section className={`border-t ${SURFACE.border} pt-7`}>
        <h2 className={`text-[14px] font-semibold ${TEXT.heading} mb-3`}>
          お預かりしているデータ
        </h2>

        {customerFiles.length > 0 ? (
          <>
            <p className={`text-[13px] ${TEXT.muted} mb-2`}>ご提出いただいたファイル</p>
            <ul className="space-y-1.5 mb-3">
              {customerFiles.map((f) => (
                <li key={f.id} className={`truncate text-[13.5px] ${TEXT.body}`}>
                  {f.name}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className={`text-[13.5px] leading-[1.8] ${TEXT.muted} mb-3`}>
            現在お預かりしているファイルはありません。ご記入いただいた内容はお預かりしています。
          </p>
        )}

        <p className={`text-[12.5px] leading-[1.8] ${TEXT.muted} mb-4`}>
          お預かりしたファイルは{CUSTOMER_FILE_RETENTION_DAYS}日間保管し、その後削除します。
          期間内でも、下のボタンからいつでも削除をご依頼いただけます。
        </p>

        {/* 案内した導線を、必ず同じ画面に実在させる（文言と画面の不一致を作らない）。 */}
        <DeletionRequestPanel token={token} request={order.deletionRequest} onSubmitted={load} />
      </section>
    </Container>
  );
}

function SpecBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl border ${SURFACE.border} overflow-hidden`}>
      <h3
        className={`border-b ${SURFACE.border} ${SURFACE.subtle} px-5 py-3 text-[13.5px] font-semibold ${TEXT.heading}`}
      >
        {title}
      </h3>
      <dl className="px-5 py-4">{children}</dl>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="grid gap-1 py-2 sm:grid-cols-[150px_1fr] sm:gap-5">
      <dt className={`text-[13px] ${TEXT.muted}`}>{label}</dt>
      <dd className={`text-[14px] leading-[1.8] ${TEXT.body} break-words`}>{value}</dd>
    </div>
  );
}

function SpecList({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="grid gap-1 py-2 sm:grid-cols-[150px_1fr] sm:gap-5">
      <dt className={`text-[13px] ${TEXT.muted}`}>{label}</dt>
      <dd>
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li key={item} className={`text-[14px] leading-[1.8] ${TEXT.body}`}>
              {item}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}
