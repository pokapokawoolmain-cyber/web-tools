import { sendGAEvent } from "@next/third-parties/google";
import { createGaQueue, isGaReady } from "@/lib/analytics/ga-queue";

// ============================================================
// PDF・画像ワークスペース（/workspace/pdf・/workspace/image）の利用ファネル。
//
//   workspace_view → workspace_files_added → workspace_process_start
//     → workspace_process_complete（または workspace_process_fail / workspace_cancel）
//     → workspace_download
//
// GA4 の管理画面で「カスタム ディメンション」を登録しなくても段階ごとに数えられるよう、
// 段階ごとに別のイベント名にしている。PDF と画像の区別はページのパス（/workspace/pdf か
// /workspace/image）で取れる。端末・OS・ブラウザは GA4 の標準の項目で取れる。
// 各イベントの workspace / purpose / count などの値は、あとで GA4 にカスタム ディメンション
// として登録すれば内訳も見られる（登録しなくても件数の集計はできる）。
//
// 送るのは件数・種類・目的の ID・エラーの種類だけ。ファイル名・ページの中身・画像は
// 受け取れない signature にしてある（個人情報を GA4 に入れない）。
// ============================================================

export type WorkspaceId = "pdf" | "image";

/** ファイルの入れ方 */
export type WorkspaceInputSource = "picker" | "drop" | "paste" | "handoff";

export const WORKSPACE_EVENT_REGISTRY = {
  workspace_view: {
    eventName: "workspace_view",
    description: "ワークスペースの画面を開いた（ファネルの入口）。",
    version: 1,
  },
  workspace_files_added: {
    eventName: "workspace_files_added",
    description: "ファイルを入れた。accepted_count は受け付けた数、rejected_count は断った数、reject_reason は断った理由の種類（最初の1件）。",
    version: 1,
  },
  workspace_process_start: {
    eventName: "workspace_process_start",
    description: "処理（画像は変換、PDFは書き出し）を始めた。purpose は選んだ目的の ID。",
    version: 1,
  },
  workspace_process_complete: {
    eventName: "workspace_process_complete",
    description: "処理が1件以上成功して終わった。item_count は成功した数、failed_count は失敗した数。",
    version: 1,
  },
  workspace_process_fail: {
    eventName: "workspace_process_fail",
    description: "処理が1件も成功せずに終わった、または書き出しで例外が出た。error_code はエラーの種類。",
    version: 1,
  },
  workspace_cancel: {
    eventName: "workspace_cancel",
    description: "処理の途中で中断した。",
    version: 1,
  },
  workspace_download: {
    eventName: "workspace_download",
    description: "結果を端末に保存した（保存の操作を実行した）。output は pdf / zip / file。",
    version: 1,
  },
} as const;

export type WorkspaceEventName = keyof typeof WORKSPACE_EVENT_REGISTRY;

// 画面を開いた瞬間の workspace_view は GA の準備より先に起きるので、準備を待ってから送る
const enqueue = createGaQueue<[WorkspaceEventName, Record<string, string | number>]>(
  ([name, params]) => sendGAEvent("event", name, params),
  { isReady: isGaReady },
);

/** 例外は投げない（計測の失敗で作業を止めない）。 */
function send(name: WorkspaceEventName, workspace: WorkspaceId, params: Record<string, string | number> = {}): void {
  try {
    if (typeof window === "undefined") return;
    enqueue([name, { workspace, ...params }]);
    // 開発・E2E 検証用：送ったイベントを window に記録する（GA が読み込まれていない環境でも確かめられる）
    const w = window as unknown as { __workspaceEvents?: { name: string; workspace: WorkspaceId; params: Record<string, string | number> }[] };
    (w.__workspaceEvents ??= []).push({ name, workspace, params });
  } catch (e) {
    console.warn(`[analytics] ${name} send failed:`, e instanceof Error ? e.message : e);
  }
}

export function trackWorkspaceView(workspace: WorkspaceId): void {
  send("workspace_view", workspace);
}

export function trackWorkspaceFilesAdded(
  workspace: WorkspaceId,
  p: { source: WorkspaceInputSource; acceptedCount: number; rejectedCount: number; rejectReason?: string },
): void {
  send("workspace_files_added", workspace, {
    input_source: p.source,
    accepted_count: p.acceptedCount,
    rejected_count: p.rejectedCount,
    ...(p.rejectReason ? { reject_reason: p.rejectReason } : {}),
  });
}

export function trackWorkspaceProcessStart(workspace: WorkspaceId, p: { purpose: string; itemCount: number }): void {
  send("workspace_process_start", workspace, { purpose: p.purpose, item_count: p.itemCount });
}

export function trackWorkspaceProcessComplete(
  workspace: WorkspaceId,
  p: { purpose: string; itemCount: number; failedCount?: number; durationMs: number },
): void {
  send("workspace_process_complete", workspace, {
    purpose: p.purpose,
    item_count: p.itemCount,
    failed_count: p.failedCount ?? 0,
    duration_ms: Math.max(0, Math.round(p.durationMs)),
  });
}

export function trackWorkspaceProcessFail(workspace: WorkspaceId, p: { purpose: string; errorCode: string }): void {
  send("workspace_process_fail", workspace, { purpose: p.purpose, error_code: p.errorCode });
}

export function trackWorkspaceCancel(workspace: WorkspaceId, p: { purpose: string }): void {
  send("workspace_cancel", workspace, { purpose: p.purpose });
}

export function trackWorkspaceDownload(workspace: WorkspaceId, p: { purpose: string; output: "pdf" | "zip" | "file"; fileCount: number }): void {
  send("workspace_download", workspace, { purpose: p.purpose, output: p.output, file_count: p.fileCount });
}
