# Ativar a análise de vídeo (feito uma vez)

1. **Banco:** Supabase › SQL Editor › cole o conteúdo de `supabase/analises.sql` › Run.
2. **Chave da Anthropic:** console.anthropic.com › API Keys › crie uma chave (e defina um limite de gasto mensal baixo, ex.: US$ 5).
3. **Função:** Supabase › Edge Functions › Deploy a new function › nome `analisar-video` › cole o conteúdo de `supabase/functions/analisar-video/index.ts` › Deploy.
   Nas configurações da função, desligue **Verify JWT** (a própria função confere o login).
4. **Segredo:** Edge Functions › Secrets › `ANTHROPIC_API_KEY` = a chave do passo 2.

Pronto: no app, em "Meus vídeos", aparece o botão **Analisar** (8 quadros, Sonnet, máx. 10 por pessoa por dia).
