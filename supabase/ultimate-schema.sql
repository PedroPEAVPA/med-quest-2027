-- MED QUEST ULTIMATE · esquema inicial de sincronização
-- Revisar e executar no SQL Editor do projeto Supabase após configurar o projeto.
-- Não executar em produção sem revisar políticas e testar com contas distintas.
create table if not exists public.mq_user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.mq_user_state enable row level security;
drop policy if exists "Users read own MED QUEST state" on public.mq_user_state;
create policy "Users read own MED QUEST state" on public.mq_user_state for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users insert own MED QUEST state" on public.mq_user_state;
create policy "Users insert own MED QUEST state" on public.mq_user_state for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users update own MED QUEST state" on public.mq_user_state;
create policy "Users update own MED QUEST state" on public.mq_user_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update on public.mq_user_state to authenticated;
revoke all on public.mq_user_state from anon;
