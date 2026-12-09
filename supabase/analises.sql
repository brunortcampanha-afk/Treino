-- Limite diário da análise de vídeo (10 por pessoa por dia). Cole no SQL Editor do Supabase e clique em Run.
create table if not exists public.analises_video (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users on delete cascade,
  exercicio  text,
  created_at timestamptz not null default now()
);
create index if not exists analises_video_user_dia on public.analises_video (user_id, created_at desc);
alter table public.analises_video enable row level security;
-- cada um vê só as suas; quem grava é a função do servidor (chave de serviço), nunca o app
create policy "ver minhas analises" on public.analises_video for select using (public.is_member() and user_id = auth.uid());
