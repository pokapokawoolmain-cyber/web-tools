-- ============================================================
-- Mochico: 購入支援（Operation 01 / Phase 1・2・KPI）
--
--   1. events.official_url   : 公式の販売ページ（作成者が入れる。https のみ・500文字まで）
--   2. purchase_plans        : 「購入予定」（本人だけが見える・書ける。グッズ単位・1行 = 予定に入れた）
--   3. mochico_page_visits   : 数える種類を追加（イベント画面・公式ページへ・カレンダー登録・購入予定を選ぶ）
--   4. mochico_operation_stats(): 購入予定・公式ページの利用を «集計値だけ» 返す（service_role のみ）
--
-- 守ること
--   * 既存の行・RLS・関数の動作は変えない（列とテーブルの追加、種類の追加のみ）
--   * purchase_plans は ownerships と同じ考え方: 本人の行だけ。書き込めるのは参加しているイベントの
--     有効なグッズ（goods_can_track）。アカウント削除・グッズ削除で一緒に消える
--   * 集計は件数だけ。user id・イベント名・グッズ名・URL は返さない
-- ============================================================

-- 1. 公式の販売ページ
alter table public.events
  add column official_url text
    check (official_url is null or (char_length(official_url) <= 500 and official_url ~ '^https://[^\s]+$'));

-- 2. 購入予定
create table public.purchase_plans (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  goods_id   uuid not null references public.goods (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, goods_id)
);
create index purchase_plans_goods_idx on public.purchase_plans (goods_id);

alter table public.purchase_plans enable row level security;
revoke all on table public.purchase_plans from anon, authenticated;
grant select, insert, delete on public.purchase_plans to authenticated;

create policy purchase_plans_select_own on public.purchase_plans
  for select to authenticated using (user_id = auth.uid());
create policy purchase_plans_insert_own on public.purchase_plans
  for insert to authenticated
  with check (user_id = auth.uid() and public.goods_can_track(goods_id));
create policy purchase_plans_delete_own on public.purchase_plans
  for delete to authenticated using (user_id = auth.uid());

-- 3. 数える種類の追加
alter table public.mochico_page_visits drop constraint mochico_page_visits_kind_check;
alter table public.mochico_page_visits add constraint mochico_page_visits_kind_check
  check (kind in ('lp', 'template', 'share', 'template_start', 'share_cta',
                  'event_view', 'official_link', 'calendar_add', 'plan_open'));

create or replace function public.mochico_count_visit(p_kind text, p_campaign text default '')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_campaign text := coalesce(p_campaign, '');
begin
  if p_kind not in ('lp', 'template', 'share', 'template_start', 'share_cta',
                    'event_view', 'official_link', 'calendar_add', 'plan_open') then return; end if;
  if v_campaign !~ '^[A-Za-z0-9_-]{0,64}$' then v_campaign := ''; end if;
  insert into public.mochico_page_visits as v (day, kind, campaign, count)
  values ((now() at time zone 'Asia/Tokyo')::date, p_kind, v_campaign, 1)
  on conflict (day, kind, campaign) do update set count = v.count + 1;
end;
$$;
revoke all on function public.mochico_count_visit(text, text) from public;
revoke all on function public.mochico_count_visit(text, text) from anon, authenticated;
grant execute on function public.mochico_count_visit(text, text) to service_role;

-- 4. 購入支援の集計（service_role のみ）
create or replace function public.mochico_operation_stats()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
with confirmed as (
  select u.id from auth.users u
  where u.deleted_at is null and u.email_confirmed_at is not null and not coalesce(u.is_anonymous, false)
)
select jsonb_build_object(
  'version', 1,
  'as_of', now(),
  'plans', jsonb_build_object(
    'users', (select count(distinct p.user_id) from public.purchase_plans p join confirmed c on c.id = p.user_id),
    'items', (select count(*) from public.purchase_plans p join confirmed c on c.id = p.user_id),
    'events', (select count(distinct g.event_id) from public.purchase_plans p join public.goods g on g.id = p.goods_id)
  ),
  'official_url_events', (select count(*) from public.events e where e.deleted_at is null and e.official_url is not null),
  'scheduled_events', (select count(*) from public.events e where e.deleted_at is null
                        and (e.reserve_start_date is not null or e.reserve_end_date is not null or e.sale_start_date is not null)),
  'confirmed_users', (select count(*) from confirmed)
);
$$;
revoke all on function public.mochico_operation_stats() from public;
revoke all on function public.mochico_operation_stats() from anon, authenticated;
grant execute on function public.mochico_operation_stats() to service_role;
