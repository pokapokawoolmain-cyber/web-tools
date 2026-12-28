// ============================================================
// AI からの受付窓口（MCP・Streamable HTTP）: https://www.toolboxjp.com/api/mcp
//
// - ログイン不要・読み取り専用・状態を持たない。DB や外部サービスには接続しない
// - 記録するのは、呼ばれたツール名と成否だけ（入力と結果は記録しない）
// ============================================================
import { createMcpHandler } from "mcp-handler";
import { AI_TOOLS, AiToolInputError } from "@/lib/ai-tools/tools";

export const runtime = "nodejs";
export const maxDuration = 10;

/** 本文は最大5,000字の文章なので、これを超える要求は受け付けない */
const MAX_BODY_BYTES = 64 * 1024;

const handler = createMcpHandler(
  (server) => {
    for (const tool of AI_TOOLS) {
      server.registerTool(
        tool.name,
        {
          title: tool.title,
          description: tool.description,
          inputSchema: tool.inputSchema,
          annotations: { title: tool.title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        },
        async (input: unknown) => {
          try {
            const out = tool.run(input);
            // eslint-disable-next-line no-console -- 使われたツール名だけを残す
            console.info(`[ai-tools] ${tool.name} ok`);
            return { content: [{ type: "text" as const, text: JSON.stringify(out) }], structuredContent: out as unknown as Record<string, unknown> };
          } catch (e) {
            const known = e instanceof AiToolInputError;
            // eslint-disable-next-line no-console -- 同上
            console.info(`[ai-tools] ${tool.name} ${known ? "input_error" : "error"}`);
            return { isError: true, content: [{ type: "text" as const, text: known ? e.message : "計算中に問題が起きました。入力を確かめて、もう一度お試しください。" }] };
          }
        },
      );
    }
  },
  { serverInfo: { name: "ToolBoxJP", version: "1.0.0" } },
);

export { handler as GET, handler as DELETE };

export async function POST(request: Request): Promise<Response> {
  // Content-Length が無い・偽っている要求もあるため、実際の長さで確かめる
  const body = await request.arrayBuffer();
  if (body.byteLength > MAX_BODY_BYTES) return Response.json({ error: "リクエストが大きすぎます" }, { status: 413 });
  return handler(new Request(request.url, { method: "POST", headers: request.headers, body }));
}
