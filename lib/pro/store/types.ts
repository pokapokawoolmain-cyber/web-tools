// ============================================================
// 永続化の抽象（Store Adapter）
//
// 決済と同じ考え方で、注文データの保存先も差し替え可能にする（§4の方針を
// 永続化にも適用）。「Supabaseプロジェクトがまだ無いから注文フローを作れない」
// という状態にしないための構造。
//
//   fs       … ローカルJSON。開発・E2Eテスト用。
//   supabase … 本番。Postgres + Storage。
//
// 画面とAPIはこのインターフェースしか知らない。
// ============================================================
import type { Order, OrderStatus, StoredFile } from "../types";
import type { RevisionRequest } from "../types";

export interface FileBlob {
  /** 実データ。大きいファイルはストリームにしたくなるが、上限20MBのため
   *  Buffer で扱い切る（複雑さを持ち込まない）。 */
  bytes: Buffer;
  contentType: string;
}

export interface ProStore {
  readonly driverName: "fs" | "supabase";

  // --- Order ---
  createOrder(order: Order): Promise<Order>;
  getOrderById(orderId: string): Promise<Order | null>;
  /** 顧客URL用。存在しないトークンでは必ず null を返す（例外を投げない）。 */
  getOrderByToken(token: string): Promise<Order | null>;
  /** 決済セッションIDからの逆引き。二重注文の生成を防ぐ（§11 冪等性）。 */
  getOrderByPaymentSession(sessionId: string): Promise<Order | null>;
  updateOrder(order: Order): Promise<Order>;
  listOrders(): Promise<Order[]>;
  countOrdersByStatus(statuses: OrderStatus[]): Promise<number>;

  // --- File ---
  /**
   * ファイルを保存する。storageKey はストア側が決める。
   * 呼び出し側は顧客由来の文字列を保存先パスに使えない（型で防いでいる）。
   */
  putFile(meta: Omit<StoredFile, "storageKey">, blob: FileBlob): Promise<StoredFile>;
  /**
   * ファイルを読む。orderId を必ず受け取り、所属が一致しないものは null。
   * 「fileId さえ知っていれば他人のファイルが読める」を構造的に防ぐ（§8）。
   */
  getFile(orderId: string, fileId: string): Promise<{ meta: StoredFile; blob: FileBlob } | null>;
  listFiles(orderId: string): Promise<StoredFile[]>;
  deleteFile(orderId: string, fileId: string): Promise<boolean>;

  // --- Revision ---
  createRevision(revision: RevisionRequest): Promise<RevisionRequest>;
  listRevisions(orderId: string): Promise<RevisionRequest[]>;
  updateRevision(revision: RevisionRequest): Promise<RevisionRequest>;
}
