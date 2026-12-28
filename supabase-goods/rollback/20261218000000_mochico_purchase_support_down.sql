-- 20261218000000_mochico_purchase_support の取り消し（購入予定・公式URL・追加した種類の件数も消える）
drop function if exists public.mochico_operation_stats();
delete from public.mochico_page_visits where kind in ('event_view', 'official_link', 'calendar_add', 'plan_open');
alter table public.mochico_page_visits drop constraint mochico_page_visits_kind_check;
alter table public.mochico_page_visits add constraint mochico_page_visits_kind_check
  check (kind in ('lp', 'template', 'share', 'template_start', 'share_cta'));
-- mochico_count_visit は 20261208000000 の定義に戻す（そのファイルの該当部分を再実行）
drop table if exists public.purchase_plans;
alter table public.events drop column if exists official_url;
