-- 20261208000000_mochico_acquisition の取り消し（計測データも消える）
drop function if exists public.mochico_acquisition_stats(date);
drop function if exists public.mochico_record_signup_source(text, text, text);
drop function if exists public.mochico_count_visit(text, text);
drop table if exists public.mochico_signup_sources;
drop table if exists public.mochico_page_visits;
