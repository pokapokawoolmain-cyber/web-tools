-- ============================================================
-- Mochico: 流入元の計測（ACOS のファネル拡張・Muse 依頼 D）
--
-- 目的
--   「どの記事（どのページ）から来た人が登録したか」と、紹介ページ・テンプレートページ・共有ページの
--   訪問数を、ACOS（CEO Dashboard）で «集計値だけ» で見られるようにする。
--
-- 守ること
--   * 訪問は «日付 × ページの種類 × 記事slug» の件数だけを持つ。個人・端末・IP・共有トークンは持たない。
--   * 登録の流入元は «確認済みになって24時間以内のアカウント» に1回だけ、入口の種類と utm_source /
--     utm_campaign（英数字・-・_ の64文字まで）を残す。アカウント削除で一緒に消える（on delete cascade）。
--   * 既存のテーブル・RLS・関数は変更しない（追加のみ）。
--   * 新しいテーブルは RLS 有効・ポリシーなし（直接は誰も読めない・書けない）。
--     書き込みは下の関数だけ。集計は service_role だけが呼べる mochico_acquisition_stats() から。
--   * 日付の境界は Asia/Tokyo（JST）。
-- ============================================================

create table public.mochico_page_visits (
  day date not null,
  -- lp = 紹介ページ / template = テンプレートページ / share = 共有リンクを開いた
  -- template_start = テンプレートの「このリストで始める」/ share_cta = 共有ページの「自分の持ち物を記録する」
  kind text not null check (kind in ('lp', 'template', 'share', 'template_start', 'share_cta')),
  -- 記事から来たときは utm_campaign（記事slug）。それ以外は ''
  campaign text not null default '' check (campaign ~ '^[A-Za-z0-9_-]{0,64}$'),
  count integer not null default 0 check (count >= 0),
  primary key (day, kind, campaign)
);
alter table public.mochico_page_visits enable row level security;
revoke all on table public.mochico_page_visits from anon, authenticated;

create table public.mochico_signup_sources (
  user_id uuid primary key references auth.users (id) on delete cascade,
  -- 最初に来たページの種類（lp / template / share）
  entry text not null check (entry in ('lp', 'template', 'share')),
  source text not null default '' check (source ~ '^[A-Za-z0-9_-]{0,64}$'),
  campaign text not null default '' check (campaign ~ '^[A-Za-z0-9_-]{0,64}$'),
  created_at timestamptz not null default now()
);
alter table public.mochico_signup_sources enable row level security;
revoke all on table public.mochico_signup_sources from anon, authenticated;

-- 訪問を1件数える（サーバーからだけ呼ぶ: service_role）
create or replace function public.mochico_count_visit(p_kind text, p_campaign text default '')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_campaign text := coalesce(p_campaign, '');
begin
  if p_kind not in ('lp', 'template', 'share', 'template_start', 'share_cta') then return; end if;
  if v_campaign !~ '^[A-Za-z0-9_-]{0,64}$' then v_campaign := ''; end if;
  insert into public.mochico_page_visits as v (day, kind, campaign, count)
  values ((now() at time zone 'Asia/Tokyo')::date, p_kind, v_campaign, 1)
  on conflict (day, kind, campaign) do update set count = v.count + 1;
end;
$$;
revoke all on function public.mochico_count_visit(text, text) from public;
revoke all on function public.mochico_count_visit(text, text) from anon, authenticated;
grant execute on function public.mochico_count_visit(text, text) to service_role;

-- ログインした本人の流入元を残す（本人のセッションで呼ぶ: authenticated）。
-- 確認済みになって24時間以内のアカウントだけ・1回だけ。既存ユーザーは記録しない。
create or replace function public.mochico_record_signup_source(p_entry text, p_source text default '', p_campaign text default '')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then return; end if;
  if p_entry not in ('lp', 'template', 'share') then return; end if;
  if not exists (
    select 1 from auth.users u
    where u.id = v_uid and u.email_confirmed_at is not null and u.email_confirmed_at > now() - interval '24 hours'
  ) then return; end if;
  insert into public.mochico_signup_sources (user_id, entry, source, campaign)
  values (
    v_uid,
    p_entry,
    case when coalesce(p_source, '') ~ '^[A-Za-z0-9_-]{0,64}$' then coalesce(p_source, '') else '' end,
    case when coalesce(p_campaign, '') ~ '^[A-Za-z0-9_-]{0,64}$' then coalesce(p_campaign, '') else '' end
  )
  on conflict (user_id) do nothing;
end;
$$;
revoke all on function public.mochico_record_signup_source(text, text, text) from public;
revoke all on function public.mochico_record_signup_source(text, text, text) from anon;
grant execute on function public.mochico_record_signup_source(text, text, text) to authenticated;

-- ACOS 向けの集計（service_role だけ）。user id は返さない。
--   visits[]  : 日別 × 種類 × 記事slug の訪問・クリック数
--   signups[] : 日別（確認日・JST）× 入口 × source × campaign の登録数と、その人たちのうち
--               イベントを作った人数・共有から参加した人数・共有リンクを作った人数
create or replace function public.mochico_acquisition_stats(p_from date default null)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
with
p as (
  select least(greatest(coalesce(p_from, today - 89), today - 365), today) as from_date, today
  from (select (now() at time zone 'Asia/Tokyo')::date as today) t
),
v as (
  select v.day, v.kind, v.campaign, v.count
  from public.mochico_page_visits v, p
  where v.day >= p.from_date
),
s as (
  select
    (u.email_confirmed_at at time zone 'Asia/Tokyo')::date as day,
    ss.entry, ss.source, ss.campaign,
    exists (select 1 from public.events e where e.owner_id = ss.user_id) as created_event,
    exists (select 1 from public.event_memberships m where m.user_id = ss.user_id and m.role = 'member') as joined,
    exists (select 1 from public.share_links sl where sl.created_by = ss.user_id) as shared
  from public.mochico_signup_sources ss
  join auth.users u on u.id = ss.user_id, p
  where u.deleted_at is null and u.email_confirmed_at is not null
    and (u.email_confirmed_at at time zone 'Asia/Tokyo')::date >= p.from_date
),
sg as (
  select day, entry, source, campaign,
         count(*) as signups,
         count(*) filter (where created_event) as created_event,
         count(*) filter (where joined) as joined,
         count(*) filter (where shared) as shared
  from s group by day, entry, source, campaign
)
select jsonb_build_object(
  'version', 1,
  'as_of', now(),
  'timezone', 'Asia/Tokyo',
  'from', (select from_date from p),
  'today', (select today from p),
  'visits', coalesce((select jsonb_agg(jsonb_build_object('day', day, 'kind', kind, 'campaign', campaign, 'count', count) order by day, kind, campaign) from v), '[]'::jsonb),
  'signups', coalesce((select jsonb_agg(jsonb_build_object(
      'day', day, 'entry', entry, 'source', source, 'campaign', campaign,
      'signups', signups, 'created_event', created_event, 'joined', joined, 'shared', shared) order by day, entry, campaign) from sg), '[]'::jsonb)
);
$$;
revoke all on function public.mochico_acquisition_stats(date) from public;
revoke all on function public.mochico_acquisition_stats(date) from anon, authenticated;
grant execute on function public.mochico_acquisition_stats(date) to service_role;
