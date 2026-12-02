# Treino — Bruno & Lucca

App de treino (PWA) para usar no celular durante a academia.

- **Login** por link/código no e-mail (Supabase Auth). Só e-mails da tabela `membros` entram.
- **Treino do dia** com cargas editáveis, séries, cronômetro automático (execução → descanso), ⇄ Trocar exercício e ⚠ Corrigir.
- **Pessoal**: cada um vê o treino, o histórico e a evolução do outro (só leitura).
- **Mural** na tela inicial para sugestões, com respostas e marcação de exercício.
- **Evolução**: peso corporal, tempo pendurado na barra e outros registros, com gráfico.
- **Editor** para cada um ajustar o próprio treino.
- Funciona sem internet e sincroniza depois.

Arquivos: `index.html`, `app.css`, `app.js`, `plans.js` (treinos-modelo), `sw.js`, `schema.sql` (banco).
