// Edge Function "analisar-video": recebe 8 quadros de um vídeo de execução e devolve a análise do Claude.
// Segredo necessário: ANTHROPIC_API_KEY (Supabase › Edge Functions › Secrets). A chave nunca vai para o app.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const MODELO = "claude-sonnet-5-5";
const LIMITE_DIA = 10;
const QUADROS = 8;
const MAX_B64 = 700_000; // por quadro (~500 KB de imagem)

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

const SISTEMA = `Você é um personal trainer experiente que avalia a execução de exercícios de musculação a partir de quadros sequenciais de um vídeo (do início ao fim do movimento). Responda em português do Brasil, em texto simples, curto e direto, para ler no celular (até ~200 palavras), neste formato:

O que está bom: 1 a 3 pontos.
O que corrigir: até 3 pontos, do mais importante ao menos, cada um com COMO corrigir.
Risco: só se houver sinal de risco para articulação ou coluna.
Próximo treino: uma dica prática (carga, amplitude, tempo ou posição).

Regras: você só vê quadros espaçados, então não julgue velocidade nem cadência com precisão e diga quando algo não dá para avaliar. Se o vídeo não mostra o exercício ou o ângulo atrapalha, diga como filmar melhor (de lado, corpo inteiro, celular fixo). Não faça diagnóstico médico. Não invente o que não aparece nas imagens.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ erro: "metodo" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY") ?? req.headers.get("apikey") ?? "";
  const srvKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json({ erro: "sem_chave", msg: "Chave da Anthropic não configurada no servidor." }, 500);

  // quem é e se é membro
  const uc = createClient(url, anon, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: u } = await uc.auth.getUser();
  if (!u?.user) return json({ erro: "login", msg: "Entre no app de novo." }, 401);
  const { data: membro } = await uc.rpc("is_member");
  if (!membro) return json({ erro: "membro", msg: "Sem permissão." }, 403);

  let b: any;
  try { b = await req.json(); } catch { return json({ erro: "corpo" }, 400); }
  const frames: string[] = Array.isArray(b.frames) ? b.frames : [];
  if (frames.length < 2 || frames.length > QUADROS || frames.some((f) => typeof f !== "string" || f.length > MAX_B64))
    return json({ erro: "quadros", msg: "Quadros inválidos." }, 400);
  const tempos: number[] = Array.isArray(b.tempos) ? b.tempos : [];
  const txt = (v: unknown, n: number) => String(v ?? "").slice(0, n);

  // limite diário (dia de Brasília, UTC-3)
  const srv = createClient(url, srvKey);
  const agora = new Date(Date.now() - 3 * 3600_000);
  agora.setUTCHours(0, 0, 0, 0);
  const inicio = new Date(agora.getTime() + 3 * 3600_000).toISOString();
  const { count } = await srv.from("analises_video").select("id", { count: "exact", head: true })
    .eq("user_id", u.user.id).gte("created_at", inicio);
  if ((count ?? 0) >= LIMITE_DIA)
    return json({ erro: "limite", msg: `Limite de ${LIMITE_DIA} análises por dia atingido. Volte amanhã.`, restantes: 0 }, 429);
  const { data: reg } = await srv.from("analises_video").insert({ user_id: u.user.id, exercicio: txt(b.exercicio, 120) }).select("id").single();

  const conteudo: unknown[] = [{
    type: "text",
    text: `Exercício: ${txt(b.exercicio, 120)}\nPrescrição: ${txt(b.prescricao, 120)}${b.carga ? "\nCarga: " + txt(b.carga, 60) : ""}${b.nota ? "\nDúvida da pessoa: " + txt(b.nota, 300) : ""}\n\nSeguem ${frames.length} quadros em ordem, do início ao fim do vídeo.`,
  }];
  frames.forEach((f, i) => {
    conteudo.push({ type: "text", text: `Quadro ${i + 1}${tempos[i] != null ? " (" + Number(tempos[i]) + " s)" : ""}:` });
    conteudo.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: f } });
  });
  conteudo.push({ type: "text", text: "Analise a execução." });

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: MODELO, max_tokens: 900, system: SISTEMA, messages: [{ role: "user", content: conteudo }] }),
  });
  if (!r.ok) {
    if (reg?.id) await srv.from("analises_video").delete().eq("id", reg.id); // falhou: não conta no limite
    const e = await r.text();
    console.error("anthropic", r.status, e.slice(0, 500));
    return json({ erro: "api", msg: "Não consegui analisar agora. Tente de novo em instantes." }, 502);
  }
  const d = await r.json();
  const texto = (d.content ?? []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("\n").trim();
  return json({ texto, restantes: Math.max(0, LIMITE_DIA - ((count ?? 0) + 1)) });
});
