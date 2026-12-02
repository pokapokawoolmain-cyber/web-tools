-- ============================================================
-- Product #01（EC / CSV 月次締めオートパック）注文データ
--
-- 方針:
--   本体は data JSONB に持ち、検索・制約に使う値だけを列へ切り出す。
--   注文スキーマはまだ動くため、列追加のたびに本番マイグレーションを
--   打つ設計にしない。
--
-- 権限:
--   これらのテーブルは service role からのみ触る。
--   anon / authenticated には一切の権限を与えない（RLSを有効にしたうえで
--   ポリシーを1つも作らない = 既定で全拒否）。顧客はアプリのAPI経由でしか
--   自分の注文へ到達できない。
-- ============================================================

create table if not exists public.pro_orders (
  id                 text primary key,
  -- 顧客がURLに使うトークン。重複は事故なので一意制約で防ぐ。
  access_token       text not null unique,
  -- 同じ決済セッションから2つ注文が生まれないようにする（§11 冪等性）。
  payment_session_id text not null unique,
  status             text not null,
  data               jsonb not null,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index if not exists pro_orders_status_idx on public.pro_orders (status);

create table if not exists public.pro_files (
  id          text primary key,
  -- 注文が消えたらファイルメタも消える。孤児メタを残さない。
  order_id    text not null references public.pro_orders (id) on delete cascade,
  kind        text not null,
  storage_key text not null unique,
  expires_at  timestamptz not null,
  data        jsonb not null,
  created_at  timestamptz not null default now()
);

-- ファイルは必ず order_id との組で引く（cross-order leakage 対策）。
create index if not exists pro_files_order_idx on public.pro_files (order_id, id);
-- 保持期限切れの削除バッチ用。
create index if not exists pro_files_expires_idx on public.pro_files (expires_at);

create table if not exists public.pro_revisions (
  id         text primary key,
  order_id   text not null references public.pro_orders (id) on delete cascade,
  kind       text not null,
  data       jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists pro_revisions_order_idx on public.pro_revisions (order_id);

-- ------------------------------------------------------------
-- RLS: 有効化のみ行い、ポリシーは作らない。
-- service role は RLS をバイパスするため、サーバー側からは通常どおり読み書き
-- できる。anon / authenticated からは何も見えない。
-- ------------------------------------------------------------
alter table public.pro_orders    enable row level security;
alter table public.pro_files     enable row level security;
alter table public.pro_revisions enable row level security;

-- ------------------------------------------------------------
-- 権限: 新しい Supabase プロジェクトでは public スキーマのテーブルに
-- 自動で権限が付かないため、service role にだけ明示的に付与する。
-- anon / authenticated からは権限ごと外す（RLS と二重の防御）。
-- ------------------------------------------------------------
revoke all on table public.pro_orders, public.pro_files, public.pro_revisions from anon, authenticated;
grant select, insert, update, delete on table public.pro_orders, public.pro_files, public.pro_revisions to service_role;

-- ------------------------------------------------------------
-- Storage バケット（非公開）。
-- 署名URLもアプリ側では使わず、必ずAPIルートで注文トークンを検証してから
-- サーバー経由で配信する。
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('pro-order-files', 'pro-order-files', false)
on conflict (id) do nothing;
