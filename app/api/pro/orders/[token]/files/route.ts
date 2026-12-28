// ============================================================
// 顧客ファイルの受け渡し（§8）
//
//   POST … アップロード（multipart/form-data）
//   GET  … この注文に紐づくファイル一覧
//
// 認可は「注文トークンを知っていること」。
// トークンは32文字の暗号論的乱数で、注文ごとに独立に発行される。
// ============================================================
import { NextRequest } from "next/server";
import { handleRouteError, jsonError, jsonOk, requireOrder } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";
import { newFileId } from "@/lib/pro/ids";
import {
  MAX_FILES_PER_ORDER,
  MAX_FILE_SIZE_BYTES,
  buildFileMeta,
  safeDisplayName,
  validateFile,
} from "@/lib/pro/files";
import type { FileKind } from "@/lib/pro/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** 納品後にアップロードを受け付けると仕様変更の温床になるため状態で絞る。 */
const UPLOADABLE_STATUSES = [
  "PAID",
  "REQUIREMENTS_PENDING",
  "REQUIREMENTS_SUBMITTED",
  "CONFIRMATION_PENDING",
  "REVISION_REQUESTED",
];

export async function GET(_request: NextRequest, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    const order = await requireOrder(token);
    const files = await getStore().listFiles(order.id);
    return jsonOk({
      files: files.map((f) => ({
        id: f.id,
        name: f.originalName,
        kind: f.kind,
        sizeBytes: f.sizeBytes,
        uploadedAt: f.uploadedAt,
        expiresAt: f.expiresAt,
      })),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    const order = await requireOrder(token);

    if (!UPLOADABLE_STATUSES.includes(order.status)) {
      return jsonError("現在の状態ではファイルを追加できません。", 409);
    }

    const form = await request.formData();
    const kindRaw = form.get("kind");
    // 顧客が指定できる種別は2つだけ。delivery（納品物）は運用側しか作れない。
    const kind: FileKind = kindRaw === "customer_expected" ? "customer_expected" : "customer_input";

    const entries = form.getAll("file").filter((f): f is File => f instanceof File);
    if (entries.length === 0) {
      return jsonError("ファイルが選択されていません。", 400);
    }

    const store = getStore();
    const existing = await store.listFiles(order.id);
    if (existing.length + entries.length > MAX_FILES_PER_ORDER) {
      return jsonError(
        `1件のご注文でお預かりできるファイルは${MAX_FILES_PER_ORDER}個までです。`,
        400
      );
    }

    const saved: { id: string; name: string; sizeBytes: number }[] = [];
    const rejected: { name: string; message: string }[] = [];

    for (const entry of entries) {
      const displayName = safeDisplayName(entry.name);

      // サイズは読み込む前に確認する。巨大ファイルをメモリへ展開しない。
      if (entry.size > MAX_FILE_SIZE_BYTES) {
        rejected.push({ name: displayName, message: "ファイルサイズが上限を超えています。" });
        continue;
      }

      const bytes = new Uint8Array(await entry.arrayBuffer());
      const problem = validateFile({ name: displayName, size: bytes.byteLength, bytes });
      if (problem) {
        rejected.push({ name: displayName, message: problem });
        continue;
      }

      const meta = buildFileMeta({
        id: newFileId(),
        orderId: order.id,
        kind,
        originalName: displayName,
        sizeBytes: bytes.byteLength,
      });

      // ログへ顧客データを出さない（§8）。件数のみをサーバーログに残す方針。
      const stored = await store.putFile(meta, {
        bytes: Buffer.from(bytes),
        contentType: meta.contentType,
      });
      saved.push({ id: stored.id, name: stored.originalName, sizeBytes: stored.sizeBytes });
    }

    if (saved.length === 0) {
      return jsonError("お預かりできるファイルがありませんでした。", 400, { rejected });
    }

    return jsonOk({ saved, rejected });
  } catch (error) {
    return handleRouteError(error);
  }
}
