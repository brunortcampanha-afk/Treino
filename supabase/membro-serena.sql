-- Libera a Serena no app. Cole no SQL Editor do Supabase e clique em Run.
insert into public.membros (email, nome, modelo) values
  ('serena.cunhadesouzalima@gmail.com', 'Serena', null)
on conflict (email) do update set nome = excluded.nome;
