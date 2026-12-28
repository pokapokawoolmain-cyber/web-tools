import { sendGAEvent } from "@next/third-parties/google";

// ============================================================
// ワークフロー（/workspace/*）の「保存した手順」まわりの計測。
//
// 処理の開始・完了・失敗は既存の tool_started / tool_completed / tool_failed
// （lib/analytics/track.ts）を tool_id="workspace-image" で送る。ここで扱うのは
// 「同じ作業を繰り返す人がどれだけいるか」＝有料化（Image Pro）の判断材料だけ。
//
// 送るのは件数と種類だけ。手順の名前・ファイル名・画像の中身は受け取れない
// signature にしてある（名前は利用者が自由に入力するため個人情報が入り得る）。
// ============================================================

export type WorkflowId = "image";

export const WORKFLOW_EVENT_REGISTRY = {
  workflow_recipe_saved: {
    eventName: "workflow_recipe_saved",
    category: "engagement",
    description: "ワークフローの設定を「手順」として端末に保存した。recipe_count は保存後の件数。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  workflow_recipe_applied: {
    eventName: "workflow_recipe_applied",
    category: "engagement",
    description: "保存済みの手順を呼び出した（＝同じ作業の繰り返し）。リピート利用の指標。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  workflow_entry_click: {
    eventName: "workflow_entry_click",
    category: "engagement",
    description: "既存の画像ツールの処理完了後の案内から、ワークスペースへ移動した。source_tool_id は案内を出したツール。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  workflow_rerun: {
    eventName: "workflow_rerun",
    category: "engagement",
    description: "処理の完了後に「同じ設定で別の画像」または「設定を変えて同じ画像をやり直す」を押した。rerun_kind で区別。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
} as const;

export type WorkflowEventName = keyof typeof WORKFLOW_EVENT_REGISTRY;

/** 例外は投げない（計測の失敗で作業を止めない）。 */
function send(name: WorkflowEventName, params: Record<string, string | number>): void {
  try {
    if (typeof window === "undefined") return;
    sendGAEvent("event", name, params);
  } catch (e) {
    console.warn(`[analytics] ${name} send failed:`, e instanceof Error ? e.message : e);
  }
}

export function trackRecipeSaved(workflow: WorkflowId, recipeCount: number): void {
  send("workflow_recipe_saved", { workflow, recipe_count: recipeCount });
}

export function trackRecipeApplied(workflow: WorkflowId, recipeCount: number): void {
  send("workflow_recipe_applied", { workflow, recipe_count: recipeCount });
}

export function trackRerun(workflow: WorkflowId, kind: "same_settings" | "same_files"): void {
  send("workflow_rerun", { workflow, rerun_kind: kind });
}

export function trackWorkflowEntry(workflow: WorkflowId, sourceToolId: string): void {
  send("workflow_entry_click", { workflow, source_tool_id: sourceToolId });
}
