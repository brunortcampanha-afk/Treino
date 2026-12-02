-- Banco do app Treino (Supabase). Cole tudo no SQL Editor e clique em Run.
-- Só os e-mails da tabela "membros" conseguem ler ou gravar qualquer coisa.

create table if not exists public.membros (
  email  text primary key,
  nome   text not null,
  modelo text            -- treino-modelo inicial (ver plans.js)
);

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.membros m
                 where lower(m.email) = lower(auth.jwt() ->> 'email'));
$$;

create table if not exists public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  email       text,
  nome        text,
  nascimento  date,
  altura_cm   numeric,
  peso_kg     numeric,
  objetivos   text,
  esportes    text,
  disponibilidade text,
  limitacoes  text,
  updated_at  timestamptz default now()
);

create table if not exists public.plans (
  user_id    uuid primary key references auth.users on delete cascade,
  data       jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists public.states (
  user_id    uuid primary key references auth.users on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.posts (
  id         bigint generated always as identity primary key,
  author     uuid not null default auth.uid() references auth.users on delete cascade,
  body       text not null check (char_length(body) between 1 and 2000),
  ref        text,
  parent_id  bigint references public.posts on delete cascade,
  created_at timestamptz default now()
);

create table if not exists public.registros (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users on delete cascade,
  data       date not null default current_date,
  tipo       text not null,
  valor      numeric,
  unidade    text,
  obs        text,
  created_at timestamptz default now()
);

alter table public.membros   enable row level security;
alter table public.profiles  enable row level security;
alter table public.plans     enable row level security;
alter table public.states    enable row level security;
alter table public.posts     enable row level security;
alter table public.registros enable row level security;

-- leitura: qualquer membro lê tudo (Bruno vê o Lucca e vice-versa)
create policy "membros leem membros" on public.membros  for select using (public.is_member());
create policy "membros leem perfis"  on public.profiles for select using (public.is_member());
create policy "membros leem treinos" on public.plans    for select using (public.is_member());
create policy "membros leem estados" on public.states   for select using (public.is_member());
create policy "membros leem mural"   on public.posts    for select using (public.is_member());
create policy "membros leem registros" on public.registros for select using (public.is_member());

-- escrita: cada um só mexe no que é seu
create policy "perfil proprio" on public.profiles for all
  using (public.is_member() and id = auth.uid()) with check (public.is_member() and id = auth.uid());
create policy "treino proprio" on public.plans for all
  using (public.is_member() and user_id = auth.uid()) with check (public.is_member() and user_id = auth.uid());
create policy "estado proprio" on public.states for all
  using (public.is_member() and user_id = auth.uid()) with check (public.is_member() and user_id = auth.uid());
create policy "post proprio" on public.posts for all
  using (public.is_member() and author = auth.uid()) with check (public.is_member() and author = auth.uid());
create policy "registro proprio" on public.registros for all
  using (public.is_member() and user_id = auth.uid()) with check (public.is_member() and user_id = auth.uid());

-- quem pode entrar
insert into public.membros (email, nome, modelo) values
  ('brunortcampanha@gmail.com', 'Bruno', 'bruno')
on conflict (email) do update set nome = excluded.nome, modelo = excluded.modelo;

-- Para liberar o Lucca (troque pelo e-mail dele):
-- insert into public.membros (email, nome) values ('EMAIL_DO_LUCCA', 'Lucca');
