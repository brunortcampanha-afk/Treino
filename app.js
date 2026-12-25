// App Treino — Bruno & Lucca. Supabase (login, dados, mural) + PWA.
{
const SB_URL="https://zlhzwtxohztcabdfrcyn.supabase.co";
const SB_KEY="sb_publishable_Bev-iXfzq0KRtdtHLWWZGg_UWjLg5W1";
const VERSION="1.6.0";
const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});

// ---------- utilidades ----------
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtNum=n=>String(n).replace(".",",");
const fmtRest=s=>s>=60?(s%60?Math.floor(s/60)+"min"+(s%60):s/60+" min"):s+"s";
const mmss=t=>Math.floor(t/60)+":"+String(t%60).padStart(2,"0");
const today=()=>new Date().toLocaleDateString("sv-SE");
const fmtDate=d=>new Date(d+(String(d).length===10?"T12:00:00":"")).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
const ago=t=>{const m=Math.round((Date.now()-new Date(t))/60000);if(m<1)return"agora";if(m<60)return m+" min";const h=Math.round(m/60);if(h<24)return h+" h";const d=Math.round(h/24);return d===1?"ontem":d+" dias"};
const yt=n=>"https://www.youtube.com/results?search_query="+encodeURIComponent(n+" execução correta");
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),2400)}
const uid=()=>"e"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const WD=["dom","seg","ter","qua","qui","sex","sab"];

// ---------- estado global ----------
let me=null;            // auth user
let G={membros:[],profiles:{},plans:{},states:{},registros:[],posts:[]};
let V={tab:"home",who:null,day:null,edDay:0};
let S=null;             // meu estado de treino
let online=navigator.onLine;
const blankState=()=>({semana:1,cargas:{},sessao:{},troca:{},hist:[],relatos:{},_t:0});

// ---------- dados ----------
async function loadAll(){
  const cacheKey="cache-"+me.id;
  try{
    const [m,p,pl,st,rg,po]=await Promise.all([
      sb.from("membros").select("*"),sb.from("profiles").select("*"),sb.from("plans").select("*"),
      sb.from("states").select("*"),sb.from("registros").select("*").order("data",{ascending:true}),
      sb.from("posts").select("*").order("created_at",{ascending:false}).limit(200)]);
    for(const r of [m,p,pl,st,rg,po])if(r.error)throw r.error;
    G.membros=m.data;G.profiles={};p.data.forEach(x=>G.profiles[x.id]=x);
    G.plans={};pl.data.forEach(x=>G.plans[x.user_id]=x.data);
    G.states={};st.data.forEach(x=>G.states[x.user_id]=x.data);
    G.registros=rg.data;G.posts=po.data;online=true;
    lsSet(cacheKey,G);
  }catch(e){
    const c=lsGet(cacheKey);if(c){G=c;online=false}else throw e;
  }
  // meu estado: o mais novo entre banco e cache local
  const local=lsGet("state-"+me.id),remote=G.states[me.id];
  S=Object.assign(blankState(),(local&&(!remote||(local._t||0)>(remote._t||0)))?local:(remote||{}));
  if(local&&remote&&(local._t||0)>(remote._t||0))pushState();
}
const myMember=()=>G.membros.find(m=>m.email&&me.email&&m.email.toLowerCase()===me.email.toLowerCase());
const nameOf=id=>(G.profiles[id]&&G.profiles[id].nome)||(id===me.id?"Você":"Membro");
const people=()=>Object.values(G.profiles).sort((a,b)=>a.id===me.id?-1:b.id===me.id?1:String(a.nome).localeCompare(b.nome));
const otherIds=()=>people().map(p=>p.id);

let saveT=null,saving=Promise.resolve(),dirty=false;
function saveState(){
  S._t=Date.now();lsSet("state-"+me.id,S);G.states[me.id]=S;dirty=true;
  clearTimeout(saveT);saveT=setTimeout(pushState,800);
}
function pushState(){
  const body=JSON.parse(JSON.stringify(S));
  saving=saving.then(()=>sb.from("states").upsert({user_id:me.id,data:body,updated_at:new Date().toISOString()})).then(r=>{if(r&&r.error)throw r.error;dirty=false;setOnline(true)}).catch(()=>{setOnline(false)});
}
function setOnline(v){if(online!==v){online=v;const b=$("offbar");if(b)b.hidden=v}}
window.addEventListener("online",()=>{setOnline(true);if(dirty)pushState()});
window.addEventListener("offline",()=>setOnline(false));

const tplKey=m=>m.modelo||(m.nome||"").trim().toLowerCase(); // sem modelo definido, usa o nome (ex.: Lucca)
// atualizações do treino-modelo para quem já tem treino salvo (não mexe no que a pessoa editou)
const MIGRATIONS={bruno:[{v:2,run(plan,tpl){for(const k of["ter","qui"]){if(!plan.days.some(d=>d.key===k)){const d=tpl.days.find(x=>x.key===k);if(d)plan.days.push(JSON.parse(JSON.stringify(d)))}}
  const ord=["seg","ter","qua","qui","sex","sab","dom"];plan.days.sort((a,b)=>ord.indexOf(a.key)-ord.indexOf(b.key))}},
 {v:3,run(plan,tpl){for(const x of(tpl.extras||[])){if(!plan.days.some(d=>d.key===x.key))plan.days.push(JSON.parse(JSON.stringify(x)))}
  plan.days.sort((a,b)=>dayOrd(a)-dayOrd(b))}},
 // v4: pilates de férias, a quinta vira braços/ombros/panturrilha (só se ainda for a aula de pilates sem edição)
 {v:4,run(plan,tpl){const i=plan.days.findIndex(d=>d.key==="qui"),d=tpl.days.find(x=>x.key==="qui");
  if(i>=0&&d&&plan.days[i].ex.every(e=>e.id==="pil-qui"))plan.days[i]=JSON.parse(JSON.stringify(d))}},
 // v5: segunda panturrilha (sentado) na quinta
 {v:5,run(plan,tpl){const d=plan.days.find(d=>d.key==="qui"),n=tpl.days.find(x=>x.key==="qui").ex.find(e=>e.id==="q8");
  if(d&&n&&d.ex.some(e=>e.id==="q7")&&!d.ex.some(e=>e.id==="q8"))d.ex.splice(d.ex.findIndex(e=>e.id==="q7")+1,0,JSON.parse(JSON.stringify(n)))}},
 // v6: fim da viagem — apaga os treinos de hotel (terça e quinta); o histórico deles fica
 {v:6,run(plan){plan.days=plan.days.filter(d=>d.key!=="hotel-ter"&&d.key!=="hotel-qui")}},
 // v7: pilates de férias, a terça vira glúteo/peito/core (só se ainda for a aula de pilates sem edição)
 {v:7,run(plan,tpl){const i=plan.days.findIndex(d=>d.key==="ter"),d=tpl.days.find(x=>x.key==="ter");
  if(i>=0&&d&&plan.days[i].ex.every(e=>e.id==="pil-ter"))plan.days[i]=JSON.parse(JSON.stringify(d))}},
 // v8: panturrilha na terça (só se a terça ainda for a do modelo v7, e sem repetir)
 {v:8,run(plan,tpl){const d=plan.days.find(x=>x.key==="ter"),n=tpl.days.find(x=>x.key==="ter").ex.find(e=>e.id==="ter7");
  if(d&&n&&d.ex.some(e=>e.id==="ter4")&&!d.ex.some(e=>e.id==="ter7")){d.ex.splice(d.ex.findIndex(e=>e.id==="ter4")+1,0,JSON.parse(JSON.stringify(n)));if(d.nome==="Glúteo, peito e core")d.nome="Glúteo, peito, panturrilha e core"}}},
 // v9: cadeira adutora na terça, logo depois da abdutora
 {v:9,run(plan,tpl){const d=plan.days.find(x=>x.key==="ter"),n=tpl.days.find(x=>x.key==="ter").ex.find(e=>e.id==="ter8");
  if(d&&n&&d.ex.some(e=>e.id==="ter4")&&!d.ex.some(e=>e.id==="ter8"))d.ex.splice(d.ex.findIndex(e=>e.id==="ter4")+1,0,JSON.parse(JSON.stringify(n)))}},
 // v10: abdominal crunch na máquina na terça, depois da elevação de pernas
 {v:10,run(plan,tpl){const d=plan.days.find(x=>x.key==="ter"),n=tpl.days.find(x=>x.key==="ter").ex.find(e=>e.id==="ter9");
  if(d&&n&&d.ex.some(e=>e.id==="ter5")&&!d.ex.some(e=>e.id==="ter9"))d.ex.splice(d.ex.findIndex(e=>e.id==="ter5")+1,0,JSON.parse(JSON.stringify(n)))}},
 // v11: elevação de pernas da terça passa a ter carga (caneleira)
 {v:11,run(plan,tpl){const e=(plan.days.find(x=>x.key==="ter")||{ex:[]}).ex.find(x=>x.id==="ter5"),n=tpl.days.find(x=>x.key==="ter").ex.find(x=>x.id==="ter5");
  if(e&&n&&!e.u){e.u=n.u;e.c=n.c;e.dica=n.dica;e.ok=n.ok;e.cu=n.cu}}},
 // v12: novos substitutos da prancha lateral (quarta)
 {v:12,run(plan,tpl){const e=(plan.days.find(x=>x.key==="qua")||{ex:[]}).ex.find(x=>x.id==="c6"),n=tpl.days.find(x=>x.key==="qua").ex.find(x=>x.id==="c6");
  if(e&&n&&e.n===n.n)e.alts=JSON.parse(JSON.stringify(n.alts))}},
 // v13: máquina de panturrilha sentado (Matrix 08) como substituto na quinta
 {v:13,run(plan,tpl){const q=p=>(p.days.find(x=>x.key==="qui")||{ex:[]}).ex.find(x=>x.id==="q7"),e=q(plan),n=q(tpl),a=n&&n.alts.find(x=>x.n.includes("Matrix 08"));
  if(e&&a&&!(e.alts||[]).some(x=>x.n===a.n))(e.alts||(e.alts=[])).push(JSON.parse(JSON.stringify(a)))}}]};
async function migrateMyPlan(){
  const plan=G.plans[me.id],mm=myMember();if(!plan||!mm||!tplKey(mm))return;
  const tpl=window.TEMPLATES&&window.TEMPLATES[tplKey(mm)],list=MIGRATIONS[tplKey(mm)]||[];
  const todo=list.filter(m=>(plan.versao||1)<m.v);if(!todo.length||!tpl)return;
  const np=JSON.parse(JSON.stringify(plan));todo.forEach(m=>{m.run(np,tpl);np.versao=m.v});
  const r=await sb.from("plans").upsert({user_id:me.id,data:np,updated_at:new Date().toISOString()});if(!r.error)G.plans[me.id]=np;
}
async function ensureMyPlan(){
  if(G.plans[me.id])return migrateMyPlan();
  const mm=myMember(),tpl=mm&&tplKey(mm)&&window.TEMPLATES&&window.TEMPLATES[tplKey(mm)];
  if(!tpl)return;
  const plan=JSON.parse(JSON.stringify(tpl));
  const r=await sb.from("plans").upsert({user_id:me.id,data:plan});
  if(!r.error){G.plans[me.id]=plan;
    if(mm.modelo==="bruno"){
      const has=t=>G.registros.some(x=>x.user_id===me.id&&x.tipo===t);
      const seed=[{tipo:"Peso corporal",valor:100.3,unidade:"kg",data:"2026-11-02",obs:"Duas semanas antes do início"},{tipo:"Peso corporal",valor:98,unidade:"kg",data:"2026-11-16",obs:"Início do acompanhamento"},{tipo:"Pendurar na barra",valor:15,unidade:"s",data:"2026-12-02",obs:"1º treino de quarta (meta 40s)"}].filter(x=>x.tipo==="Pendurar na barra"?!has(x.tipo):true);
      const s2=await sb.from("registros").insert(seed.map(x=>({...x,user_id:me.id}))).select();if(!s2.error){G.registros.push(...s2.data);G.registros.sort((a,b)=>a.data<b.data?-1:1)}
    }
  }
}

// ---------- treino: helpers ----------
const planOf=id=>G.plans[id];
const stateOf=id=>id===me.id?S:Object.assign(blankState(),G.states[id]||{});
function actBase(e,st){const i=(st.troca||{})[e.id]||0,a=i&&e.alts&&e.alts[i-1];return a?{...e,r:a.r||e.r,n:a.n,c:a.c??null,u:a.u||null,dica:a.dica,ref:null,ok:null,cu:null,ajustes:null,ck:e.id+"@"+i,swapped:true,orig:e.n}:{...e,ck:e.id}}
// prancha frontal não tem lados, mesmo quando substitui um exercício "cada lado"
function act(e,st){const x=actBase(e,st);return /^prancha( frontal)?$/i.test(x.n)&&/ cada lado/.test(x.r)?{...x,r:x.r.replace(" cada lado","")}:x}
const carga=(e,st)=>{const k=e.ck||e.id;return k in (st.cargas||{})?st.cargas[k]:e.c};
const sess=(st,d)=>(st.sessao[d]||(st.sessao[d]={sets:{},inicio:null}));
const doneN=(st,d,e)=>((st.sessao[d]||{}).sets||{})[e.id]||0;
const dayOrd=d=>d.extra?7+WD.indexOf(d.extra):(WD.indexOf(d.key)+6)%7; // treinos extras (viagem) ficam depois da semana
const dayTab=d=>d.tab||d.dia.slice(0,3);
function todayKey(plan){
  if(!plan||!plan.days.length)return null;
  const wd=new Date().getDay(),hoje=new Date().toLocaleDateString("sv");
  const extra=k=>plan.days.find(x=>x.extra===k&&(!x.ate||x.ate>=hoje)); // treino extra do dia tem prioridade
  for(let i=0;i<7;i++){const k=WD[(wd+i)%7];const d=(i===0&&extra(k))||plan.days.find(x=>x.key===k);if(d)return d.key}
  return plan.days[0].key;
}
const dayOf=(plan,k)=>plan.days.find(d=>d.key===k)||plan.days[0];

// ---------- roteamento / layout ----------
function nav(tab){V.tab=tab;stopTimer();render();scrollTo(0,0)}
$("nav").onclick=ev=>{const b=ev.target.closest("[data-tab]");if(!b)return;if(b.dataset.tab==="treino")V.who=me.id;if(b.dataset.tab==="evo"||b.dataset.tab==="planilha")V.who=V.who||me.id;nav(b.dataset.tab)};
function setNav(){$("nav").hidden=false;$("nav").querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",b.dataset.tab===V.tab?"page":"false"))}
const offbar=()=>`<div class="offline" id="offbar"${online?" hidden":""}>Sem internet: tudo fica salvo no celular e sincroniza depois.</div>`;
let recovering=false;
function render(){
  if(!me)return renderLogin();
  if(recovering)return renderNewPassword();
  if(!myMember())return renderNoAccess();
  if(!G.profiles[me.id])return renderOnboarding();
  setNav();
  if(window.PLN&&V.tab!=="planilha")PLN.stop();
  ({home:renderHome,treino:renderTreino,planilha:()=>PLN.render(plnCtx()),evo:renderEvo,perfil:renderPerfil,editor:renderEditor})[V.tab]();
}
const plnCtx=()=>({me,G,V,$,esc,fmtNum,offbar,whoChips,nameOf,stateOf}); // contexto para planilha.js
function whoChips(){
  const ps=people();if(ps.length<2)return"";
  return`<div class="chips">${ps.map(p=>`<button class="chip" data-who="${esc(p.id)}" aria-pressed="${p.id===V.who}">${p.id===me.id?"Eu":esc(p.nome)}</button>`).join("")}</div>`;
}
document.addEventListener("click",ev=>{const c=ev.target.closest("[data-who]");if(!c)return;V.who=c.dataset.who;V.day=null;stopTimer();render()});

// ---------- login ----------
let loginMode=lsGet("loginMode")||"senha";
function renderLogin(){
  $("nav").hidden=true;
  const em=esc(lsGet("lastEmail")||"");
  $("app").innerHTML=`<div class="login"><div class="cover" role="img" aria-label="Wakeboard no cabo"><h1>BL Fit<small>Bruno &amp; Lucca · força e wake</small></h1></div>
<div class="chips"><button class="chip" data-lm="link" aria-pressed="${loginMode==="link"}">Link no e-mail</button><button class="chip" data-lm="senha" aria-pressed="${loginMode==="senha"}">E-mail e senha</button></div>
${loginMode==="link"?`<form id="lf"><label class="field"><span>Seu e-mail</span><input id="lemail" type="email" autocomplete="email" required placeholder="voce@email.com" value="${em}"></label>
<button class="big" type="submit">Receber link de acesso</button></form><p class="ref">Use no Android. No iPhone, escolha <b>E-mail e senha</b>: o app instalado no iPhone não recebe o link do e-mail.</p>`
:`<form id="sf"><label class="field"><span>Seu e-mail</span><input id="semail" type="email" autocomplete="email" required placeholder="voce@email.com" value="${em}"></label>
<label class="field"><span>Senha</span><input id="spass" type="password" autocomplete="current-password" minlength="6" required placeholder="mínimo 6 caracteres"></label>
<button class="big" type="submit">Entrar</button></form>
<button class="btn" id="signup" style="width:100%">Primeiro acesso: criar minha senha</button>
<button class="lnk" id="forgot" style="margin-top:8px">Esqueci a senha</button>`}
<p class="ref" id="lmsg"></p></div>`;
  document.querySelectorAll("[data-lm]").forEach(b=>b.onclick=()=>{loginMode=b.dataset.lm;lsSet("loginMode",loginMode);renderLogin()});
  const msg=t=>{$("lmsg").textContent=t};
  const redirect=location.origin+location.pathname;
  const errTxt=e=>/rate|seconds/i.test(e.message)?"Muitos pedidos seguidos. Espere um pouco e tente de novo.":/Invalid login/i.test(e.message)?"E-mail ou senha incorretos.":/not confirmed/i.test(e.message)?"Confirme seu e-mail primeiro: abra o e-mail que enviamos e toque no link.":/already registered/i.test(e.message)?"Esse e-mail já tem senha. Use Entrar ou Esqueci a senha.":e.message;
  if(loginMode==="link"){
    $("lf").onsubmit=async ev=>{ev.preventDefault();const email=$("lemail").value.trim();lsSet("lastEmail",email);msg("Enviando…");
      const {error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:redirect}});
      msg(error?"Não deu para enviar: "+errTxt(error):"Pronto! Abra o e-mail e toque em “Sign in”. Ele abre o app já conectado.")};
    return;
  }
  const creds=()=>{const email=$("semail").value.trim(),password=$("spass").value;lsSet("lastEmail",email);return{email,password}};
  $("sf").onsubmit=async ev=>{ev.preventDefault();msg("Entrando…");const {error}=await sb.auth.signInWithPassword(creds());if(error)msg(errTxt(error))};
  $("signup").onclick=async()=>{const c=creds();if(!c.email||c.password.length<6)return msg("Preencha o e-mail e uma senha de pelo menos 6 caracteres e toque de novo.");
    msg("Criando…");const {data,error}=await sb.auth.signUp({...c,options:{emailRedirectTo:redirect}});
    if(error)return msg(errTxt(error));if(data&&data.session)return;
    msg("Senha criada! Enviamos um e-mail de confirmação: toque no link (pode abrir no Safari, tudo bem). Depois volte aqui e toque em Entrar.")};
  $("forgot").onclick=async()=>{const email=$("semail").value.trim();if(!email)return msg("Digite seu e-mail acima e toque de novo em Esqueci a senha.");
    msg("Enviando…");const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:redirect});
    msg(error?errTxt(error):"Enviamos um e-mail. Toque no link e crie a senha nova na página que abrir.")};
}
function renderNewPassword(){
  $("nav").hidden=true;
  $("app").innerHTML=`<div class="login"><h1>Nova senha<small>${esc(me&&me.email||"")}</small></h1><form id="np"><label class="field"><span>Nova senha</span><input id="npw" type="password" minlength="6" required autocomplete="new-password"></label><button class="big" type="submit">Salvar senha</button></form><p class="ref" id="lmsg"></p></div>`;
  $("np").onsubmit=async ev=>{ev.preventDefault();const {error}=await sb.auth.updateUser({password:$("npw").value});
    if(error){$("lmsg").textContent=error.message;return}toast("Senha salva");recovering=false;render()};
}
function renderNoAccess(){
  $("nav").hidden=true;
  $("app").innerHTML=`<div class="login"><h1>Sem acesso<small>${esc(me.email)}</small></h1><p>Este e-mail não está liberado no app. Peça ao Bruno para incluí-lo.</p><button class="btn" id="out">Sair</button></div>`;
  $("out").onclick=()=>sb.auth.signOut();
}

// ---------- cadastro / perfil ----------
function profileForm(p){p=p||{};return`
<label class="field"><span>Nome</span><input name="nome" required value="${esc(p.nome||(myMember()||{}).nome||"")}"></label>
<div class="grid2"><label class="field"><span>Altura (cm)</span><input name="altura_cm" type="number" inputmode="decimal" value="${esc(p.altura_cm??"")}"></label>
<label class="field"><span>Peso (kg)</span><input name="peso_kg" type="number" step="0.1" inputmode="decimal" value="${esc(p.peso_kg??"")}"></label></div>
<label class="field"><span>Data de nascimento</span><input name="nascimento" type="date" value="${esc(p.nascimento||"")}"></label>
<label class="field"><span>Objetivos</span><textarea name="objetivos" placeholder="Ex.: ganhar força para o wake, ganhar massa, emagrecer…">${esc(p.objetivos||"")}</textarea></label>
<label class="field"><span>Esportes que pratica</span><textarea name="esportes" placeholder="Ex.: wake nos fins de semana, futebol 2x por semana…">${esc(p.esportes||"")}</textarea></label>
<label class="field"><span>Dias e tempo para treinar</span><input name="disponibilidade" placeholder="Ex.: seg/qua/sex, 60 min" value="${esc(p.disponibilidade||"")}"></label>
<label class="field"><span>Dores, lesões ou limitações</span><textarea name="limitacoes" placeholder="Se não tiver, escreva: nenhuma">${esc(p.limitacoes||"")}</textarea></label>`}
function readForm(f){const o={};new FormData(f).forEach((v,k)=>{v=String(v).trim();o[k]=v===""?null:v});["altura_cm","peso_kg"].forEach(k=>{if(o[k]!=null)o[k]=parseFloat(String(o[k]).replace(",","."))});return o}
async function saveProfile(f,first){
  const o=readForm(f);o.id=me.id;o.email=me.email;o.updated_at=new Date().toISOString();
  const prev=G.profiles[me.id];
  const r=await sb.from("profiles").upsert(o).select().single();
  if(r.error){toast("Não salvou: "+r.error.message);return false}
  G.profiles[me.id]=r.data;
  if(o.peso_kg&&(!prev||prev.peso_kg!==o.peso_kg)){const g=await sb.from("registros").insert({user_id:me.id,tipo:"Peso corporal",valor:o.peso_kg,unidade:"kg",obs:first?"Cadastro":null}).select();if(!g.error)G.registros.push(...g.data)}
  return true;
}
function renderOnboarding(){
  $("nav").hidden=true;
  $("app").innerHTML=`<div class="login" style="padding-top:calc(30px + var(--st))"><h1>Bem-vindo!<small>Conte um pouco sobre você para montar seu treino</small></h1><form id="pf">${profileForm(null)}<button class="big" type="submit">Salvar e entrar</button></form></div>`;
  $("pf").onsubmit=async ev=>{ev.preventDefault();if(await saveProfile(ev.target,true)){await ensureMyPlan();V.tab="home";render()}};
}
function renderPerfil(){
  const p=G.profiles[me.id];
  $("app").innerHTML=`${offbar()}<header class="head"><h1>Perfil<small>${esc(me.email)}</small></h1></header><div class="pad"><form id="pf">${profileForm(p)}<button class="big" type="submit">Salvar perfil</button></form>
<h2>App</h2><p class="ref">Versão ${VERSION}. Para instalar: no Android, menu ⋮ do Chrome → <b>Instalar app</b>. No iPhone, botão Compartilhar do Safari → <b>Adicionar à Tela de Início</b>.</p>
<button class="btn warn" id="out" style="margin-top:8px">Sair da conta</button></div>`;
  $("pf").onsubmit=async ev=>{ev.preventDefault();if(await saveProfile(ev.target,false))toast("Perfil salvo")};
  $("out").onclick=async()=>{stopTimer();await sb.auth.signOut()};
}

// ---------- início ----------
function lastWeekCount(st){const lim=Date.now()-7*864e5;return(st.hist||[]).filter(h=>h.t>=lim).length}
function lastWeight(id){const r=G.registros.filter(x=>x.user_id===id&&x.tipo==="Peso corporal");return r.length?r[r.length-1].valor:(G.profiles[id]||{}).peso_kg}
function allExerciseOptions(){
  const out=[];for(const p of people()){const pl=planOf(p.id);if(!pl)continue;for(const d of pl.days)for(const e of d.ex)out.push(`${p.nome} · ${d.nome} · ${e.n}`)}
  return out;
}
function renderHome(){
  const pl=planOf(me.id),k=todayKey(pl),d=pl&&dayOf(pl,k),p=G.profiles[me.id];
  const top=G.posts.filter(x=>!x.parent_id),rep=id=>G.posts.filter(x=>x.parent_id===id).sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
  const av=id=>`<span class="av${id!==people()[0]?.id?" l":""}">${esc((nameOf(id)||"?")[0])}</span>`;
  const postHTML=(x,isRep)=>`<div class="post">${av(x.author)}<div class="body"><span class="who">${esc(nameOf(x.author))}<span class="when">${ago(x.created_at)}</span></span><p>${esc(x.body)}</p>${x.ref?`<span class="tag">${esc(x.ref)}</span>`:""}
<div>${isRep?"":`<button class="lnk" data-reply="${x.id}">Responder</button>`}${x.author===me.id?`<button class="lnk warn" data-delpost="${x.id}">Apagar</button>`:""}</div>
${isRep?"":`<div class="replies">${rep(x.id).map(r=>postHTML(r,true)).join("")}<div data-replybox="${x.id}" hidden></div></div>`}</div></div>`;
  $("app").innerHTML=`${offbar()}<header class="head"><h1>Olá, ${esc(p.nome||"")}<small>${new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}</small></h1></header><div class="pad">
${d?`<div class="hero"><p>Treino de hoje</p><h3>${esc(d.dia)} · ${esc(d.nome)}</h3><button id="go">Treinar agora</button></div>`:`<div class="card"><b>Seu treino ainda não foi montado.</b><p class="ref">O Claude vai montar com base no seu perfil. Enquanto isso, confira o treino do pessoal e o mural.</p></div>`}
<h2>Pessoal</h2><div class="people">${people().map(x=>{const st=stateOf(x.id),w=lastWeight(x.id),h=(st.hist||[])[0];return`<button class="person" data-open="${esc(x.id)}"><b>${x.id===me.id?"Você":esc(x.nome)}</b><span>${w?fmtNum(w)+" kg":"peso —"}</span><span>${lastWeekCount(st)} treino(s) em 7 dias</span><span>${h?"Último: "+ago(h.t):"Nenhum treino ainda"}</span></button>`}).join("")}</div>
<h2>Mural</h2><form id="pform" class="card"><label class="field" style="margin-top:0"><span>Sugestão, dica ou recado</span><textarea id="pbody" maxlength="2000" placeholder="Ex.: tio, tenta segurar 3s na remada que ajuda no wake"></textarea></label>
<label class="field"><span>Sobre um exercício (opcional)</span><select id="pref"><option value="">— nenhum —</option>${allExerciseOptions().map(o=>`<option>${esc(o)}</option>`).join("")}</select></label>
<button class="btn pri" type="submit" style="margin-top:10px">Publicar</button></form>
<div id="posts">${top.length?top.map(x=>postHTML(x,false)).join(""):`<p class="empty">Ninguém escreveu ainda. Comece a conversa!</p>`}</div></div>`;
  if($("go"))$("go").onclick=()=>{V.who=me.id;V.day=k;nav("treino")};
  $("pform").onsubmit=async ev=>{ev.preventDefault();const body=$("pbody").value.trim();if(!body)return;
    const r=await sb.from("posts").insert({author:me.id,body,ref:$("pref").value||null}).select().single();
    if(r.error)return toast("Não publicou (sem internet?)");G.posts.unshift(r.data);renderHome();toast("Publicado")};
}
document.addEventListener("click",async ev=>{
  const o=ev.target.closest("[data-open]");if(o){V.who=o.dataset.open;V.day=null;nav("treino");return}
  const rp=ev.target.closest("[data-reply]");if(rp){const box=document.querySelector(`[data-replybox="${rp.dataset.reply}"]`);box.hidden=false;
    box.innerHTML=`<textarea class="field" style="width:100%;min-height:60px;border:1px solid var(--line);border-radius:12px;padding:8px;background:var(--card)" maxlength="2000"></textarea><button class="btn pri" data-sendreply="${rp.dataset.reply}" style="margin-top:6px">Enviar resposta</button>`;box.querySelector("textarea").focus();return}
  const sr=ev.target.closest("[data-sendreply]");if(sr){const body=sr.parentElement.querySelector("textarea").value.trim();if(!body)return;
    const r=await sb.from("posts").insert({author:me.id,body,parent_id:+sr.dataset.sendreply}).select().single();if(r.error)return toast("Não enviou (sem internet?)");G.posts.unshift(r.data);renderHome();return}
  const dp=ev.target.closest("[data-delpost]");if(dp){if(dp.dataset.armed!=="1"){dp.dataset.armed="1";dp.textContent="Toque de novo para apagar";return}
    const id=+dp.dataset.delpost;const r=await sb.from("posts").delete().eq("id",id);if(r.error)return toast("Não apagou");G.posts=G.posts.filter(x=>x.id!==id&&x.parent_id!==id);renderHome()}
});

// ---------- treino ----------
function renderTreino(){
  V.who=V.who||me.id;
  const ro=V.who!==me.id,pl=planOf(V.who),st=stateOf(V.who),nm=nameOf(V.who);
  if(!pl){const pf=G.profiles[V.who]||{},F=[["Altura",pf.altura_cm&&pf.altura_cm+" cm"],["Peso",pf.peso_kg&&fmtNum(pf.peso_kg)+" kg"],["Nascimento",pf.nascimento&&fmtDate(pf.nascimento)],["Objetivos",pf.objetivos],["Esportes",pf.esportes],["Dias e tempo",pf.disponibilidade],["Limitações",pf.limitacoes]];
    $("app").innerHTML=`${offbar()}<header class="head"><h1>Treino</h1>${whoChips()}</header><p class="empty">${ro?`O treino de ${esc(nm)} ainda não foi montado.`:"Seu treino ainda não foi montado. O Claude vai montar com base no seu perfil."}</p>
<div class="pad"><div class="card"><b>Perfil de ${ro?esc(nm):"você"}</b><ul class="list">${F.map(([k,v])=>`<li><span>${k}</span><span style="white-space:normal;text-align:right">${esc(v||"—")}</span></li>`).join("")}</ul><p class="ref">Mande um print desta tela para o Claude montar o treino.</p></div></div>`;return}
  if(!V.day||(V.day!=="hist"&&!pl.days.some(d=>d.key===V.day)))V.day=todayKey(pl);
  const tabs=[...pl.days.map(d=>[d.key,dayTab(d)]),["hist","Histórico"]];
  const head=`${offbar()}<header class="head">${whoChips()}<div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button class="tab" role="tab" data-day="${esc(k)}" aria-selected="${V.day===k}">${esc(l)}</button>`).join("")}</div>`;
  if(V.day==="hist"){$("app").innerHTML=head+`<div class="row" style="margin-top:10px"><h1>Histórico<small>${ro?esc(nm):"Treinos concluídos"}</small></h1></div></header><div class="pad" id="main">${histHTML(V.who)}</div>`;bindDays();return}
  const d=dayOf(pl,V.day);
  let html=head+`<div class="row" style="margin-top:10px"><h1>${esc(d.nome)}<small>${esc(d.dia)}${ro?" · treino de "+esc(nm):""}</small></h1>
<div class="wk">${ro?"":`<button id="wkm" aria-label="Semana anterior">−</button>`}<span>Sem ${st.semana||1}/6</span>${ro?"":`<button id="wkp" aria-label="Próxima semana">+</button>`}</div></div>
<div><div class="bar"><i id="pbar"></i></div><div class="ptxt" id="ptxt"></div></div></header>`;
  if((st.semana||1)===6)html+=`<div class="note">Semana 6 é leve: uma série a menos em tudo e cargas 20% menores.</div>`;
  if(ro)html+=`<div class="note">Só visualização. Para sugerir algo, use o mural na tela inicial.</div>`;
  html+=`<main class="pad" id="main">`;
  let i=0,lastB=null;
  for(const e0 of d.ex){
    const e=act(e0,st),n=doneN(st,d.key,e),full=n>=e.s,c=carga(e,st);
    if(e.bloco&&e.bloco!==lastB){html+=`<div class="grp"><b>${esc(e.bloco)}</b>${esc((pl.blocos||{})[e.bloco]||"")}</div>`}
    if(!e.bloco&&lastB){html+=`<div class="grp"><b>Bloco final</b>Exercícios em séries normais.</div>`}
    lastB=e.bloco||null;
    const label=e.bloco?"R"+(++i):String(++i);
    html+=`<article class="ex${full?" done":""}" data-id="${esc(e.id)}">
<div class="top"><span class="num">${label}</span><div class="ttl"><h3>${esc(e.n)}</h3><p class="meta"><b>${e.s>1?e.s+" × ":""}${esc(e.r)}</b>${e.d?" · descanso "+fmtRest(e.d):""}</p></div>
${ro?"":`<button class="chk" data-act="all" aria-label="Marcar ${esc(e.n)} como concluído" aria-pressed="${full}">✓</button>`}</div>
${e.u?(ro?`<p class="ro">Carga: <b>${c==null?"—":fmtNum(c)}</b> ${esc(e.u)}</p>`:`<div class="load"><button data-act="minus" aria-label="Diminuir carga">−</button><label><input type="number" inputmode="decimal" step="0.5" min="0" value="${c==null?"":esc(c)}" placeholder="testar" aria-label="Carga de ${esc(e.n)}"><span>${esc(e.u)}</span></label><button data-act="plus" aria-label="Aumentar carga">+</button></div>`):""}
${e.s>1&&!ro?`<div class="sets" style="--n:${e.s}">${n<e.s?`<button class="go" data-act="start" aria-label="${workSecs(e)?"Iniciar":"Cronômetro"}">▶</button>`:`<span>Série</span>`}${Array.from({length:e.s},(_,k)=>`<button class="set${k<n?" on":""}" data-act="set" data-k="${k}" aria-label="Série ${k+1}">${k+1}</button>`).join("")}</div>`:""}
${e.s>1&&!ro?repsRow(e,d):""}
${e.u&&!ro?aqRow(e,d):""}
${ro?"":`<div class="acts"><button data-act="video">🎥 Gravar execução</button><button data-act="vids">🎞 Meus vídeos</button><button data-act="relato">💬 Como foi</button></div>`}
${lastRelatoHTML(e,st)}
${e.ajustes&&!ro?`<div class="mine" hidden><b>Seus ajustes · ${esc(e.ajustes.data)}</b><ul>${e.ajustes.itens.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`:""}
<div class="foot"><details><summary>Como fazer</summary><p>${esc(e.dica||"")}</p>${e.ok?`<p class="tip ok">Acerte o movimento</p><ul>${e.ok.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${e.cu?`<p class="tip cu">Evite lesão</p><ul>${e.cu.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${e.ref?`<p class="ref">${esc(e.ref)}</p>`:""}${e.swapped?`<p class="ref">Substituto de: ${esc(e.orig)}. Regra geral: carga que deixe 2 reps de sobra, coluna neutra e movimento controlado.</p>`:""}<a class="vid" href="${yt(e.n)}" target="_blank" rel="noopener">▶ Ver vídeo do exercício</a></details>
${e.ajustes&&!ro?`<button class="swap fix" data-act="fix">⚠ Corrigir</button>`:""}${e0.alts&&e0.alts.length&&!ro?`<button class="swap${e.swapped?" on":""}" data-act="swap">⇄ ${e.swapped?"Trocado":"Trocar"}</button>`:""}</div>
</article>`;
  }
  html+=ro?"":`<button class="big" id="finish">Concluir treino</button><button class="btn" id="edit" style="width:100%;margin-top:4px">✎ Editar meu treino</button>`;
  html+=`</main>`;
  $("app").innerHTML=html;bindDays();progress();
  if(!ro){$("wkm").onclick=()=>{if(S.semana>1){S.semana--;saveState();render()}};$("wkp").onclick=()=>{if(S.semana<6){S.semana++;saveState();render()}};
    $("finish").onclick=openFinish;$("edit").onclick=()=>{V.edDay=Math.max(0,pl.days.findIndex(x=>x.key===V.day));nav("editor")}}
}
function repsRow(e,d){
  const tm=workSecs(e)>0,saved=((sess(S,d.key).reps||{})[e.id])||[],m=String(e.r).match(/\d+/),ph=m?m[0]:"";
  const cs=((sess(S,d.key).cs||{})[e.id])||[],c=carga(e,S);
  const loads=e.u?`<div class="reps" style="--n:${e.s}" aria-label="Carga por série"><span>Carga</span>${Array.from({length:e.s},(_,k)=>`<input type="number" inputmode="decimal" step="0.5" min="0" data-cs="${k}" placeholder="${c==null?"":esc(c)}" value="${cs[k]!=null?esc(cs[k]):(c==null?"":esc(c))}" aria-label="Carga da série ${k+1}">`).join("")}</div>`:"";
  return loads+`<div class="reps" style="--n:${e.s}" aria-label="${tm?"Segundos":"Repetições"} por série"><span>${tm?"Segundos":"Reps"}</span>${Array.from({length:e.s},(_,k)=>`<input type="number" inputmode="numeric" min="0" data-rep="${k}" placeholder="${esc(ph)}" value="${saved[k]==null?"":esc(saved[k])}" aria-label="${tm?"Segundos":"Repetições"} da série ${k+1}">`).join("")}</div>`;
}
// Muda a carga principal: as séries sem carga própria acompanham (valor e dica); as editadas à mão ficam como estão
function syncCs(card,e,v){
  const saved=((sess(S,V.day).cs||{})[e.id])||[];
  card.querySelectorAll("[data-cs]").forEach(i=>{i.placeholder=v==null?"":v;if(saved[+i.dataset.cs]==null)i.value=v==null?"":v});
}
// Séries de aquecimento: ficam à parte, não contam como série de trabalho
function aqRow(e,d){
  const a=((sess(S,d.key).aq||{})[e.id])||[];
  return`<div class="aq" data-aq>${a.map((w,i)=>`<div class="aqs"><span>Aquec. ${i+1}</span><input type="number" inputmode="decimal" step="0.5" min="0" data-aqc="${i}" placeholder="carga" value="${w.c==null?"":esc(w.c)}" aria-label="Carga do aquecimento ${i+1}"><input type="number" inputmode="numeric" min="0" data-aqr="${i}" placeholder="reps" value="${w.r==null?"":esc(w.r)}" aria-label="Repetições do aquecimento ${i+1}"><button data-act="aqdel" data-i="${i}" aria-label="Remover aquecimento ${i+1}">✕</button></div>`).join("")}<button class="aqadd" data-act="aqadd">+ Aquecimento</button></div>`;
}
function logItems(d,s,ex){
  return ex.map(e=>{const n=doneN(S,d.key,e),raw=((s.reps||{})[e.id])||[],r=Array.from({length:e.s},(_,k)=>raw[k]===""||raw[k]==null||isNaN(+raw[k])?null:+raw[k]);
    const aq=(((s.aq||{})[e.id])||[]).filter(w=>w&&(w.c!=null||w.r!=null)).map(w=>({c:w.c==null?null:w.c,r:w.r==null?null:w.r}));
    if(!n&&!r.some(x=>x!=null)&&!aq.length)return null;
    const base=e.u?carga(e,S):null,rc=((s.cs||{})[e.id])||[];
    const cs=e.u?Array.from({length:e.s},(_,k)=>rc[k]!=null&&!isNaN(+rc[k])?+rc[k]:base):null;
    const diff=cs&&cs.some(x=>x!=null)&&cs.some(x=>x!==cs[0]);
    const v=cs&&cs.some(x=>x!=null)?Math.max(...cs.filter(x=>x!=null)):null;
    const it={n:e.n,v,u:e.u||null,s:n,m:e.s+"×"+e.r,r:r.some(x=>x!=null)?r:null,tm:workSecs(e)>0?1:0};
    if(diff)it.cs=cs;if(aq.length)it.aq=aq;return it}).filter(Boolean);
}
function bindDays(){document.querySelectorAll("[data-day]").forEach(b=>b.onclick=()=>{V.day=b.dataset.day;stopTimer();render();scrollTo(0,0)})}
function curDay(){return dayOf(planOf(me.id),V.day)}
function progress(){
  if(!$("pbar"))return;const st=stateOf(V.who),d=dayOf(planOf(V.who),V.day),ex=d.ex;
  const n=ex.filter(e=>doneN(st,d.key,e)>=e.s).length;$("pbar").style.width=(n/ex.length*100)+"%";$("ptxt").textContent=n+" de "+ex.length+" exercícios concluídos";
}
function refreshCard(id){
  const e=curDay().ex.find(x=>x.id===id),card=document.querySelector(`.ex[data-id="${CSS.escape(id)}"]`);if(!e||!card)return;
  const n=doneN(S,V.day,e),full=n>=e.s;card.classList.toggle("done",full);
  const c=card.querySelector(".chk");if(c)c.setAttribute("aria-pressed",full);
  card.querySelectorAll(".set").forEach((b,k)=>b.classList.toggle("on",k<n));
  const g=card.querySelector(".go");if(g)g.hidden=full;progress();
}
function setDone(e,n){const s=sess(S,V.day);if(!s.inicio&&n>0)s.inicio=Date.now();s.sets[e.id]=n;saveState();refreshCard(e.id)}
document.addEventListener("click",ev=>{
  if(V.tab!=="treino"||V.who!==me.id)return;
  const b=ev.target.closest("[data-act]");if(!b)return;const card=b.closest(".ex");if(!card)return;
  const e0=curDay().ex.find(x=>x.id===card.dataset.id);if(!e0)return;const e=act(e0,S),n=doneN(S,V.day,e),a=b.dataset.act;
  if(a==="swap")return openSwap(e0);
  if(a==="video")return pickVideo(e);
  if(a==="vids")return openVids(e);
  if(a==="relato")return openRelato(e);
  if(a==="fix"){const m=card.querySelector(".mine");m.hidden=!m.hidden;b.classList.toggle("on",!m.hidden);return}
  if(a==="aqadd"||a==="aqdel"){const ss=sess(S,V.day);ss.aq=ss.aq||{};const arr=ss.aq[e.id]=ss.aq[e.id]||[];
    if(a==="aqadd"){arr.push({c:null,r:null})}else arr.splice(+b.dataset.i,1);
    saveState();const box=card.querySelector("[data-aq]");box.outerHTML=aqRow(e,curDay());return}
  if(a==="start")return startWork(e);
  if(a==="all"){setDone(e,n>=e.s?0:e.s);if(n<e.s)stopTimer();return}
  if(a==="set"){const k=+b.dataset.k,nn=k<n?k:k+1;setDone(e,nn);if(nn>n&&nn<e.s&&e.d)startRest(e);else if(nn>=e.s)stopTimer();return}
  if(a==="plus"||a==="minus"){const inp=card.querySelector("input"),step=String(e.u).includes("mão")?1:2.5;let v=parseFloat(inp.value);if(isNaN(v))v=0;
    v=Math.max(0,Math.round((v+(a==="plus"?step:-step))*10)/10);inp.value=v;S.cargas[e.ck]=v;saveState();syncCs(card,e,v)}
});
document.addEventListener("change",ev=>{
  if(V.tab!=="treino"||V.who!==me.id)return;const inp=ev.target;
  if(inp.tagName==="INPUT"&&(inp.dataset.cs!=null||inp.dataset.aqc!=null||inp.dataset.aqr!=null)){
    const card=inp.closest(".ex"),id=card.dataset.id,ss=sess(S,V.day),num=x=>{const v=parseFloat(String(x).replace(",","."));return isNaN(v)?null:Math.max(0,v)};
    if(inp.dataset.cs!=null){ss.cs=ss.cs||{};const a=ss.cs[id]=ss.cs[id]||[];a[+inp.dataset.cs]=inp.value===""?null:num(inp.value)}
    else{ss.aq=ss.aq||{};const w=((ss.aq[id]=ss.aq[id]||[])[+(inp.dataset.aqc??inp.dataset.aqr)])||{c:null,r:null};
      if(inp.dataset.aqc!=null)w.c=inp.value===""?null:num(inp.value);else w.r=inp.value===""?null:Math.round(num(inp.value)||0);ss.aq[id][+(inp.dataset.aqc??inp.dataset.aqr)]=w}
    saveState();return}
  if(inp.tagName==="INPUT"&&inp.dataset.rep!=null){const card=inp.closest(".ex"),s=sess(S,V.day);s.reps=s.reps||{};const a=s.reps[card.dataset.id]=s.reps[card.dataset.id]||[];
    a[+inp.dataset.rep]=inp.value===""?null:Math.max(0,parseInt(inp.value)||0);saveState();return}if(inp.tagName!=="INPUT"||!inp.closest(".load"))return;
  const e=act(curDay().ex.find(x=>x.id===inp.closest(".ex").dataset.id),S),v=parseFloat(String(inp.value).replace(",","."));
  S.cargas[e.ck]=isNaN(v)?null:v;saveState();syncCs(inp.closest(".ex"),e,isNaN(v)?null:v);
});
function openSwap(e0){
  const cur=(S.troca||{})[e0.id]||0,opts=[{n:e0.n,c:e0.c,u:e0.u,lab:"Original"},...e0.alts.map(a=>({...a,lab:"Substituto"}))];
  $("panel").innerHTML=`<h2>Trocar exercício</h2><p class="meta">Mesmas séries e descanso. A carga de cada opção fica salva separada.</p>
${opts.map((o,i)=>`<button class="opt${i===cur?" cur":""}" data-swap="${i}" data-id="${esc(e0.id)}"><b>${esc(o.n)}</b><span>${o.lab}${o.u&&o.c!=null?" · "+fmtNum(o.c)+" "+esc(o.u):""}${i===cur?" · em uso":""}</span></button>`).join("")}
<button class="big ghost" data-close style="margin-top:14px">Cancelar</button>`;$("sheet").classList.add("show");
}
function openFinish(){
  const d=curDay(),s=sess(S,d.key),ex=d.ex.map(e=>act(e,S)),n=ex.filter(e=>doneN(S,d.key,e)>=e.s).length;
  const min=s.inicio?Math.max(1,Math.round((Date.now()-s.inicio)/60000)):0,loads=ex.filter(e=>e.u&&carga(e,S)!=null);
  $("panel").innerHTML=`<h2>Concluir ${esc(d.nome)}</h2><p class="meta">Semana ${S.semana} · ${new Date().toLocaleDateString("pt-BR")}</p>
<div class="stats"><div class="stat"><b>${n}/${ex.length}</b><span>exercícios feitos</span></div><div class="stat"><b>${min?min+" min":"—"}</b><span>duração</span></div></div>
${loads.length?`<ul class="list">${loads.map(e=>`<li><span>${esc(e.n)}</span><span>${fmtNum(carga(e,S))} ${esc(e.u)}</span></li>`).join("")}</ul>`:""}
${n<ex.length?`<p class="ref">Faltaram ${ex.length-n} exercício(s). Dá para salvar assim mesmo.</p>`:""}
${relatosHoje(d).length?`<button class="btn" id="sendsum" style="width:100%;margin-bottom:8px">💬 Enviar resumo ao Claude</button>`:""}<button class="big" id="savehist">Salvar treino</button><button class="big ghost" data-close style="margin-top:0">Voltar</button>`;
  $("sheet").classList.add("show");
}
$("sheet").addEventListener("click",ev=>{
  if(ev.target.id==="sheet"||ev.target.closest("[data-close]")){$("sheet").classList.remove("show");return}
  const sw=ev.target.closest("[data-swap]");
  if(sw){const i=+sw.dataset.swap;if(i)S.troca[sw.dataset.id]=i;else delete S.troca[sw.dataset.id];saveState();$("sheet").classList.remove("show");render();return}
  if(ev.target.id==="sendsum"){shareText(resumoTexto(curDay()));return}
  if(ev.target.id==="savehist"){
    const d=curDay(),s=sess(S,d.key),ex=d.ex.map(e=>act(e,S));
    const entry={t:Date.now(),dia:d.key,nome:d.nome,semana:S.semana,feitos:ex.filter(e=>doneN(S,d.key,e)>=e.s).length,total:ex.length,min:s.inicio?Math.max(1,Math.round((Date.now()-s.inicio)/60000)):0,itens:ex.filter(e=>e.u&&carga(e,S)!=null).map(e=>({n:e.n,v:carga(e,S),u:e.u})),ex:logItems(d,s,ex),relatos:relatosHoje(d).map(([e,r])=>({n:e.n,ok:r.ok,peso:r.peso,u:r.u,reps:r.reps,txt:r.txt}))};
    S.hist.unshift(entry);S.hist=S.hist.slice(0,300);S.sessao[d.key]={sets:{},inicio:null};saveState();stopTimer();
    $("sheet").classList.remove("show");render();scrollTo(0,0);toast("Treino salvo. Boa!");
  }
});
function histHTML(id){
  const st=stateOf(id),h=st.hist||[];
  if(!h.length)return`<p class="empty">Nenhum treino concluído ainda.</p>`;
  return h.map((x,i)=>`<div class="hist"><h3 style="margin:0;font:700 17.6px 'Barlow Condensed',sans-serif">${esc(x.nome||x.dia)} · Sem ${Number(x.semana)||"?"}</h3><p class="meta">${esc(new Date(x.t).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"}))} · ${Number(x.feitos)}/${Number(x.total)} exercícios${x.min?" · "+Number(x.min)+" min":""}</p>
${(x.relatos||[]).length?`<details><summary>Como foi (${x.relatos.length})</summary><ul class="list">${x.relatos.map(r=>`<li><span style="white-space:normal">${esc(r.n)}: ${esc(OKL[r.ok]||"")}${r.reps?" · "+esc(r.reps):""}${r.txt?" · "+esc(r.txt):""}</span><span>${r.peso!=null?fmtNum(Number(r.peso))+" "+esc(r.u||""):""}</span></li>`).join("")}</ul></details>`:""}
<details><summary>Cargas usadas</summary><ul class="list">${(x.itens||[]).map(it=>`<li><span>${esc(it.n)}</span><span>${fmtNum(Number(it.v))} ${esc(it.u)}</span></li>`).join("")||"<li><span>Sem cargas registradas</span></li>"}</ul>${id===me.id?`<button class="lnk warn" data-delhist="${i}">Remover registro</button>`:""}</details></div>`).join("");
}
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-delhist]");if(!b)return;if(b.dataset.armed!=="1"){b.dataset.armed="1";b.textContent="Toque de novo para remover";return}S.hist.splice(+b.dataset.delhist,1);saveState();render()});

// ---------- vídeo da execução e "como foi" (enviar ao Claude) ----------
const OKL={sim:"Consegui",parcial:"Em parte",nao:"Não consegui"};
const prescr=e=>(e.s>1?e.s+" × ":"")+e.r+(e.d?", descanso "+fmtRest(e.d):"");
function relatosOf(st,e){return((st.relatos||{})[e.ck]||[])}
function lastRelatoHTML(e,st){const r=relatosOf(st,e)[0];if(!r||Date.now()-r.t>3*864e5)return"";
  return`<div class="rel"><b>${esc(OKL[r.ok]||"Anotação")} · ${ago(r.t)}</b>${r.peso!=null?" · "+fmtNum(r.peso)+" "+esc(r.u||""):""}${r.reps?" · "+esc(r.reps):""}${r.txt?`<p>${esc(r.txt)}</p>`:""}</div>`}
function relatosHoje(d){const t0=new Date();t0.setHours(0,0,0,0);return d.ex.map(e0=>{const e=act(e0,S),r=relatosOf(S,e)[0];return r&&r.t>=t0.getTime()?[e,r]:null}).filter(Boolean)}
function cabecalho(){const p=G.profiles[me.id]||{},d=curDay();return`${p.nome||"Eu"} · ${d.nome} (${d.dia}) · semana ${S.semana}/6 · ${new Date().toLocaleDateString("pt-BR")}`}
function relatoTexto(e,r){const c=carga(e,S);return`Treino: ${cabecalho()}
Exercício: ${e.n}${e.swapped?" (substituto de "+e.orig+")":""}
Prescrito: ${prescr(e)}${e.u?" · carga planejada "+(c==null?"—":fmtNum(c)+" "+e.u):""}
Resultado: ${OKL[r.ok]||"—"}${r.peso!=null?" · peso usado "+fmtNum(r.peso)+" "+(r.u||""):""}${r.reps?" · fiz "+r.reps:""}
${r.txt?"Como foi / dúvidas: "+r.txt:""}`.trim()}
function resumoTexto(d){return`Resumo do treino — ${cabecalho()}

`+relatosHoje(d).map(([e,r])=>`• ${e.n} (${prescr(e)}): ${OKL[r.ok]||"—"}${r.peso!=null?" · "+fmtNum(r.peso)+" "+(r.u||""):""}${r.reps?" · fiz "+r.reps:""}${r.txt?"\n  "+r.txt:""}`).join("\n")+"\n\nAnalise e me diga o que ajustar."}
// Compartilhar: se o celular recusar na hora (sem abrir a tela de compartilhar), mostra o plano B.
async function shareText(text){
  const t0=Date.now();
  if(navigator.share){try{await navigator.share({text});return}catch(err){if(err&&err.name==="AbortError"&&Date.now()-t0>900)return;shareFallback(text,err&&err.name);return}}
  shareFallback(text,"sem suporte");
}
function shareFallback(text,why){
  $("panel").innerHTML=`<h2>Enviar ao Claude</h2><p class="meta">O celular não abriu a tela de compartilhar${why?" ("+esc(why)+")":""}. Copie o texto e cole na conversa com o Claude.</p>
<textarea id="shtxt" readonly style="width:100%;min-height:160px;margin-top:8px;border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--card);font-size:14px">${esc(text)}</textarea>
<button class="big" id="shcopy">Copiar texto</button><a class="btn" style="display:flex;justify-content:center;align-items:center;width:100%;min-height:44px" href="https://claude.ai/new?q=${encodeURIComponent(text)}" target="_blank" rel="noopener">Abrir no Claude com o texto</a>
<button class="big ghost" data-close style="margin-top:8px">Fechar</button>`;
  $("sheet").classList.add("show");
  $("shcopy").onclick=async()=>{try{await navigator.clipboard.writeText(text);toast("Copiado")}catch(e){const t=$("shtxt");t.select();document.execCommand("copy");toast("Copiado")}};
}
let vidEx=null,vidFile=null;
const vidInput=document.createElement("input");vidInput.type="file";vidInput.accept="video/*";vidInput.setAttribute("capture","environment");vidInput.hidden=true;document.body.appendChild(vidInput);
function pickVideo(e){vidEx=e;vidInput.value="";vidInput.click()}
// O Android recusa compartilhar vídeo grande (NotAllowedError). Reduz para ~480p antes de enviar.
const MB=n=>(n/1048576).toFixed(1).replace(".",",")+" MB";
const asciiName=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9 ]+/g,"").trim().replace(/ +/g,"-")||"exercicio";
async function shrinkVideo(f,onp){
  const types=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp8","video/webm"];
  const mime=window.MediaRecorder&&types.find(t=>MediaRecorder.isTypeSupported(t));if(!mime)throw new Error("sem MediaRecorder");
  const v=document.createElement("video");v.muted=true;v.playsInline=true;v.preload="auto";v.src=URL.createObjectURL(f);
  await new Promise((ok,bad)=>{v.onloadedmetadata=ok;v.onerror=()=>bad(new Error("não leu o vídeo"))});
  const sc=Math.min(1,854/Math.max(v.videoWidth,v.videoHeight)),W=Math.round(v.videoWidth*sc/2)*2,H=Math.round(v.videoHeight*sc/2)*2;
  const cv=document.createElement("canvas");cv.width=W;cv.height=H;const cx=cv.getContext("2d");
  const rec=new MediaRecorder(cv.captureStream(30),{mimeType:mime,videoBitsPerSecond:1200000}),chunks=[];
  rec.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data)};
  const done=new Promise(ok=>rec.onstop=ok);
  let live=true;const draw=()=>{if(!live)return;cx.drawImage(v,0,0,W,H);onp&&v.duration&&onp(Math.min(1,v.currentTime/v.duration));requestAnimationFrame(draw)};
  cx.drawImage(v,0,0,W,H);rec.start(1000);await v.play();draw();
  await new Promise(ok=>v.onended=ok);live=false;rec.stop();await done;URL.revokeObjectURL(v.src);
  const ext=mime.startsWith("video/mp4")?"mp4":"webm";
  return{blob:new Blob(chunks,{type:mime.split(";")[0]}),ext};
}
vidInput.onchange=async()=>{const f=vidInput.files&&vidInput.files[0];if(!f||!vidEx)return;vidFile=f;const e=vidEx,url=URL.createObjectURL(f);
  $("panel").innerHTML=`<h2>Vídeo: ${esc(e.n)}</h2><p class="meta">${esc(prescr(e))}</p>
<video src="${url}" controls playsinline style="width:100%;max-height:40vh;border-radius:14px;background:#000;margin-top:8px"></video>
<label class="field"><span>Quer perguntar algo sobre a execução? (opcional)</span><textarea id="vtxt" placeholder="Ex.: senti a lombar no fim, a amplitude está boa?"></textarea></label>
<p class="ref" id="vst">Preparando o vídeo…</p><div class="bar"><i id="vbar" style="width:0%"></i></div>
<button class="big" id="vsend" disabled>Aguarde…</button><button class="btn" id="vsave" disabled style="width:100%;margin-bottom:8px">Só salvar</button><button class="big ghost" data-close style="margin-top:0">Cancelar</button>`;
  $("sheet").classList.add("show");
  let out=f,ext=(f.name.split(".").pop()||"mp4").toLowerCase(),type=f.type||"video/mp4";
  if(f.size>8*1048576){
    $("vst").textContent=`Reduzindo o vídeo (${MB(f.size)}) para o Android aceitar. Deixe a tela aberta…`;
    try{const r=await shrinkVideo(f,p=>{const b=$("vbar");if(b)b.style.width=Math.round(p*100)+"%"});if(r.blob.size>50000&&r.blob.size<f.size){out=r.blob;ext=r.ext;type=r.blob.type}}
    catch(err){if($("vst"))$("vst").textContent="Não consegui reduzir ("+(err.message||err)+"). Vou tentar com o original."}
  }
  if(!$("vsend"))return; // fechou a janela
  const file=new File([out],asciiName(e.n)+"."+ext,{type});
  $("vbar").style.width="100%";$("vst").textContent=`Pronto: ${MB(file.size)}. O vídeo fica salvo neste celular.`;
  let saving=null; // salva uma vez só, mesmo se tocar de novo
  const save=()=>saving||(saving=vidPut({u:me.id,n:e.n,exId:e.id,t:Date.now(),dia:V.day,nome:curDay().nome,presc:prescr(e),carga:e.u&&carga(e,S)!=null?fmtNum(carga(e,S))+" "+e.u:"",note:$("vtxt").value.trim(),file})
    .then(()=>{try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(_){}return true})
    .catch(err=>{saving=null;toast("Não consegui salvar: "+(err&&err.name||"erro"));return false}));
  const sv=$("vsave");sv.disabled=false;
  sv.onclick=async()=>{sv.disabled=true;if(await save()){$("sheet").classList.remove("show");toast("Vídeo salvo no app")}else sv.disabled=false};
  const b=$("vsend");b.disabled=false;b.textContent="Salvar e enviar ao Claude";
  b.onclick=async()=>{const q=$("vtxt").value.trim();save(); // sem await: o compartilhar precisa sair no mesmo toque
    const text=`Analise minha execução no vídeo, como um personal trainer: o que está bom, até 3 pontos a corrigir (com como corrigir), se há risco para articulação ou coluna e uma dica para o próximo treino. Seja curto.
Treino: ${cabecalho()}
Exercício: ${e.n}${e.swapped?" (substituto de "+e.orig+")":""} · ${prescr(e)}${e.u&&carga(e,S)!=null?" · "+fmtNum(carga(e,S))+" "+e.u:""}${q?"\nDúvida: "+q:""}`;
    const t0=Date.now();let why="sem suporte a arquivo";
    const tryShare=async data=>{await navigator.share(data);$("sheet").classList.remove("show")};
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{return await tryShare({files:[file],text})}
      catch(err){if(err&&err.name==="AbortError"&&Date.now()-t0>900)return;why=(err&&err.name||"erro")+", "+MB(file.size)}}
    const dl=URL.createObjectURL(file),a=document.createElement("a");a.href=dl;a.download=file.name;document.body.appendChild(a);a.click();a.remove();
    toast("Vídeo salvo em Downloads. Anexe na conversa com o Claude");shareFallback(text,why)};
};
// vídeos salvos no app (ficam só neste celular, em IndexedDB)
const vdb=()=>new Promise((ok,bad)=>{const r=indexedDB.open("blfit-videos",1);r.onupgradeneeded=()=>{r.result.createObjectStore("v",{keyPath:"id",autoIncrement:true})};r.onsuccess=()=>ok(r.result);r.onerror=()=>bad(r.error)});
const vreq=(mode,fn)=>vdb().then(d=>new Promise((ok,bad)=>{const t=d.transaction("v",mode),r=fn(t.objectStore("v"));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>bad(t.error);t.onabort=()=>bad(t.error)}));
const vidPut=o=>vreq("readwrite",s=>s.add(o));
const vidDel=id=>vreq("readwrite",s=>s.delete(id));
const ANALISE_IA=false; // botão "Analisar" (API paga via Supabase). Ligue com true quando houver chave e saldo
const vidSet=o=>vreq("readwrite",s=>s.put(o));
// Análise por IA: tira 8 quadros do vídeo no próprio celular e manda para a função do Supabase (a chave da API fica lá)
async function frames8(file,n=8){
  const url=URL.createObjectURL(file),v=document.createElement("video");v.muted=true;v.playsInline=true;v.preload="auto";v.src=url;
  try{
    await new Promise((ok,bad)=>{v.onloadedmetadata=ok;v.onerror=()=>bad(new Error("não consegui ler o vídeo"))});
    const dur=v.duration;if(!isFinite(dur)||dur<=0)throw new Error("vídeo sem duração");
    const sc=Math.min(1,640/Math.max(v.videoWidth,v.videoHeight)),W=Math.round(v.videoWidth*sc),H=Math.round(v.videoHeight*sc);
    const cv=document.createElement("canvas");cv.width=W;cv.height=H;const cx=cv.getContext("2d"),frames=[],tempos=[];
    for(let i=0;i<n;i++){const t=Math.min(dur-.05,dur*(.04+.92*i/(n-1)));
      await new Promise(ok=>{const to=setTimeout(ok,4000);v.onseeked=()=>{clearTimeout(to);ok()};v.currentTime=Math.max(0,t)});
      cx.drawImage(v,0,0,W,H);frames.push(cv.toDataURL("image/jpeg",.72).split(",")[1]);tempos.push(Math.round(t*10)/10)}
    return{frames,tempos}
  }finally{URL.revokeObjectURL(url)}
}
const anaHTML=a=>`<div class="rel"><b>Análise do Claude · ${esc(new Date(a.t).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"}))}</b><p class="anat">${esc(a.txt)}</p></div>`;
async function analisarVideo(v,btn,box){
  btn.disabled=true;const rot=btn.textContent;
  try{
    btn.textContent="Pegando quadros…";
    const f=await frames8(v.file);
    btn.textContent="Analisando… (até 30 s)";
    const {data,error}=await sb.functions.invoke("analisar-video",{body:{exercicio:v.n,prescricao:v.presc||"",carga:v.carga||"",nota:v.note||"",frames:f.frames,tempos:f.tempos}});
    if(error){let m="";try{const j=await error.context.json();m=j.msg||""}catch(_){}
      throw new Error(m||(error.context&&error.context.status===404?"A análise ainda não foi ativada no servidor.":"Não consegui falar com o servidor."))}
    if(!data||!data.texto)throw new Error("A análise voltou vazia. Tente de novo.");
    v.analise={t:Date.now(),txt:data.texto};try{await vidSet(v)}catch(_){}
    box.innerHTML=anaHTML(v.analise)+(data.restantes!=null?`<p class="meta">Restam ${data.restantes} análise(s) hoje.</p>`:"");
    btn.textContent="🔍 Analisar de novo"
  }catch(err){toast(err&&err.message||"Erro na análise");btn.textContent=rot}
  btn.disabled=false;
}
const vidAll=()=>vreq("readonly",s=>s.getAll());
let vurls=[];
async function openVids(e){
  vurls.forEach(u=>URL.revokeObjectURL(u));vurls=[];
  let list=[];try{list=((await vidAll())||[]).filter(v=>v.u===me.id&&v.n===e.n).sort((a,b)=>b.t-a.t)}catch(err){}
  $("panel").innerHTML=`<h2>Vídeos: ${esc(e.n)}</h2><p class="meta">Ficam salvos neste celular. Se limpar os dados do navegador ou trocar de aparelho, eles somem.</p>
${list.length?list.map(v=>{const u=URL.createObjectURL(v.file);vurls.push(u);
 return`<div class="vitem" data-vid="${v.id}"><video src="${u}" controls playsinline preload="metadata" style="width:100%;max-height:34vh;border-radius:14px;background:#000"></video>
<p class="meta">${esc(new Date(v.t).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"}))} · ${esc(v.nome||"")} · ${esc(v.presc||"")}${v.carga?" · "+esc(v.carga):""}${v.note?`<br>${esc(v.note)}`:""}</p>
<div class="ana" id="ana${v.id}">${v.analise?anaHTML(v.analise):""}</div>
<div class="acts">${ANALISE_IA?`<button data-vana="${v.id}">${v.analise?"🔍 Analisar de novo":"🔍 Analisar"}</button>`:""}<button data-vsend="${v.id}">Enviar ao Claude</button><button class="warn" data-vdel="${v.id}">Apagar</button></div></div>`}).join(""):`<p class="empty">Nenhum vídeo salvo para este exercício ainda.</p>`}
<button class="big" data-vnew style="margin-top:10px">🎥 Gravar novo</button><button class="big ghost" data-close style="margin-top:0">Fechar</button>`;
  $("sheet").classList.add("show");
  $("panel").querySelector("[data-vnew]").onclick=()=>{$("sheet").classList.remove("show");pickVideo(e)};
  $("panel").querySelectorAll("[data-vdel]").forEach(b=>b.onclick=async()=>{if(b.dataset.armed!=="1"){b.dataset.armed="1";b.textContent="Toque de novo";return}
    await vidDel(+b.dataset.vdel);openVids(e)});
  $("panel").querySelectorAll("[data-vana]").forEach(b=>b.onclick=()=>{const v=list.find(x=>x.id===+b.dataset.vana);if(v)analisarVideo(v,b,$("ana"+v.id))});
  $("panel").querySelectorAll("[data-vsend]").forEach(b=>b.onclick=async()=>{const v=list.find(x=>x.id===+b.dataset.vsend);if(!v)return;
    const text=`Analise minha execução no vídeo, como um personal trainer: o que está bom, até 3 pontos a corrigir (com como corrigir), se há risco para articulação ou coluna e uma dica para o próximo treino. Seja curto.\nExercício: ${v.n} · ${v.presc||""}${v.carga?" · "+v.carga:""}${v.note?"\nDúvida: "+v.note:""}`,t0=Date.now();
    if(navigator.canShare&&navigator.canShare({files:[v.file]})){try{return await navigator.share({files:[v.file],text})}catch(err){if(err&&err.name==="AbortError"&&Date.now()-t0>900)return}}
    const dl=URL.createObjectURL(v.file),a=document.createElement("a");a.href=dl;a.download=v.file.name;document.body.appendChild(a);a.click();a.remove();toast("Vídeo salvo em Downloads. Anexe na conversa com o Claude")});
}
function openRelato(e){
  const c=carga(e,S);let ok="sim";
  $("panel").innerHTML=`<h2>Como foi?</h2><p class="meta">${esc(e.n)} · ${esc(prescr(e))}</p>
<div class="chips">${Object.entries(OKL).map(([k,l])=>`<button class="chip" data-ok="${k}" aria-pressed="${k===ok}">${l}</button>`).join("")}</div>
<div class="grid2">${e.u?`<label class="field"><span>Peso usado (${esc(e.u)})</span><input id="rpeso" type="number" step="0.5" inputmode="decimal" value="${c==null?"":esc(c)}"></label>`:""}
<label class="field"><span>O que fez</span><input id="rreps" placeholder="Ex.: 12, 10, 8 · ou 25s"></label></div>
<label class="field"><span>Como foi / dúvidas na execução</span><textarea id="rtxt" placeholder="Ex.: última série pesou, não sei se o cotovelo fica colado…"></textarea></label>
<button class="big" id="rsave">Salvar</button><button class="big ghost" data-close style="margin-top:0">Cancelar</button>`;
  $("sheet").classList.add("show");
  $("panel").querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>{ok=b.dataset.ok;$("panel").querySelectorAll("[data-ok]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
  const save=()=>{const pv=$("rpeso")?parseFloat(String($("rpeso").value).replace(",",".")):NaN;
    const r={t:Date.now(),ok,peso:isNaN(pv)?null:pv,u:e.u||null,reps:$("rreps").value.trim()||null,txt:$("rtxt").value.trim()||null,semana:S.semana};
    S.relatos=S.relatos||{};(S.relatos[e.ck]=S.relatos[e.ck]||[]).unshift(r);S.relatos[e.ck]=S.relatos[e.ck].slice(0,30);
    if(r.peso!=null&&e.u)S.cargas[e.ck]=r.peso;saveState();$("sheet").classList.remove("show");setTimeout(render,0);return r};
  $("rsave").onclick=()=>{save();toast("Anotado")};
}

// ---------- cronômetro: descanso -> exercício, em sequência ----------
let tEnd=0,tStart=0,tInt=null,mode="",tEx=null,phases=[],ph=0,paused=false,rem=0,wake=null;
const workSecs=e=>{const m=String(e.r).match(/(\d+)s/);return m?+m[1]:0};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const PB='<button data-t="pp" aria-label="Pausar ou continuar">⏸</button>';
async function keepAwake(){try{if("wakeLock" in navigator&&!wake){wake=await navigator.wakeLock.request("screen");wake.addEventListener("release",()=>wake=null)}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&mode)keepAwake()});
function btns(h){$("tbtns").innerHTML=h}
function run(){paused=false;clearInterval(tInt);tInt=setInterval(tick,250);tick();$("timer").classList.add("show");keepAwake()}
function curEx(){const d=curDay();const e=d&&d.ex.find(x=>x.id===tEx);return e&&act(e,S)}
function startRest(e){tEx=e.id;mode="rest";tEnd=Date.now()+e.d*1000;$("timer").className="timer show";btns(PB+'<button data-t="add">+15s</button><button data-t="go">Pular</button>');run()}
function startWork(e){
  tEx=e.id;const w=workSecs(e);$("timer").className="timer show work";
  if(w){mode="work";phases=/cada lado/.test(e.r)?["Lado 1","Lado 2"]:["Exercício"];ph=0;tEnd=Date.now()+w*1000;btns(PB+'<button data-t="done" aria-label="Encerrar série agora">✓</button><button data-t="x">✕</button>')}
  else{mode="up";tStart=Date.now();btns(PB+'<button data-t="done">✓ Série</button><button data-t="x">✕</button>')}
  run();
}
function stopTimer(){clearInterval(tInt);mode="";paused=false;$("timer").className="timer";if(wake){wake.release().catch(()=>{});wake=null}}
function tick(){
  const e=curEx();if(!e){stopTimer();return}
  if(mode==="up"){$("tt").innerHTML=mmss(Math.floor((Date.now()-tStart)/1000))+"<small>Executando · toque ✓ ao terminar</small>";return}
  const left=Math.ceil((tEnd-Date.now())/1000);
  if(mode==="rest"){if(left<=0){buzz([200,100,200]);startWork(e);return}
    $("tt").innerHTML=mmss(left)+"<small>Descanso · próxima: série "+(doneN(S,V.day,e)+1)+" de "+e.s+"</small>";return}
  if(mode==="swap"){if(left<=0){ph++;buzz(200);mode="work";$("timer").className="timer show work";tEnd=Date.now()+workSecs(e)*1000;tick();return}
    $("tt").innerHTML=left+"<small>Troque de lado</small>";return}
  if(mode==="work"){
    if(left<=0){if(ph<phases.length-1){buzz(300);mode="swap";tEnd=Date.now()+3000;$("timer").className="timer show end";tick();return}
      buzz([300,100,300]);markNext();return}
    $("tt").innerHTML=mmss(left)+"<small>Série "+(doneN(S,V.day,e)+1)+" de "+e.s+" · "+phases[ph]+(phases.length>1&&ph===0?" (depois troca)":"")+"</small>"}
}
function markNext(){const e=curEx();if(!e)return stopTimer();const n=doneN(S,V.day,e);if(n>=e.s)return stopTimer();setDone(e,n+1);if(n+1<e.s&&e.d)startRest(e);else{stopTimer();toast("Exercício concluído!")}}
$("tbtns").onclick=ev=>{const b=ev.target.closest("[data-t]");if(!b)return;const t=b.dataset.t;
  if(t==="pp"){if(!paused){paused=true;clearInterval(tInt);rem=mode==="up"?Date.now()-tStart:tEnd-Date.now();b.textContent="▶";$("timer").classList.add("paused");const sm=$("tt").querySelector("small");if(sm)sm.textContent="Pausado"}
    else{if(mode==="up")tStart=Date.now()-rem;else tEnd=Date.now()+rem;b.textContent="⏸";$("timer").classList.remove("paused");run()}}
  else if(t==="add"){if(paused)rem+=15000;else tEnd=Math.max(tEnd,Date.now())+15000}
  else if(t==="go"){const e=curEx();if(e)startWork(e)}
  else if(t==="done")markNext();
  else stopTimer();
};

// ---------- evolução ----------
const TIPOS=[["Peso corporal","kg"],["Pendurar na barra","s"],["Prancha","s"],["Outro",""]];
function chartSVG(pts,W,H){
  if(pts.length<2)return"";const xs=pts.map(p=>new Date(p.data).getTime()),ys=pts.map(p=>+p.valor);
  const x0=Math.min(...xs),x1=Math.max(...xs)||x0+1,y0=Math.min(...ys)-1,y1=Math.max(...ys)+1,px=36,py=18;
  const X=t=>px+(W-px-10)*((t-x0)/((x1-x0)||1)),Y=v=>py+(H-2*py)*(1-(v-y0)/((y1-y0)||1));
  const path=pts.map((p,i)=>(i?"L":"M")+X(xs[i]).toFixed(1)+" "+Y(ys[i]).toFixed(1)).join(" ");
  return`<line x1="${px}" x2="${W-10}" y1="${H-py}" y2="${H-py}" stroke="var(--line)"/>
<text x="4" y="${Y(y1-1)+4}" font-size="12" fill="var(--mute)">${fmtNum(+(y1-1).toFixed(1))}</text><text x="4" y="${Y(y0+1)+4}" font-size="12" fill="var(--mute)">${fmtNum(+(y0+1).toFixed(1))}</text>
<path d="${path}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${X(xs[i])}" cy="${Y(ys[i])}" r="4" fill="var(--acc)"/>`).join("")}`;
}
function renderEvo(){
  V.who=V.who||me.id;const ro=V.who!==me.id,nm=nameOf(V.who),regs=G.registros.filter(r=>r.user_id===V.who);
  const tipos=[...new Set(regs.map(r=>r.tipo))];
  const st=stateOf(V.who),weeks={};(st.hist||[]).forEach(h=>{const d=new Date(h.t);d.setDate(d.getDate()-((d.getDay()+6)%7));const k=d.toLocaleDateString("sv-SE");weeks[k]=(weeks[k]||0)+1});
  $("app").innerHTML=`${offbar()}<header class="head"><h1>Evolução<small>${ro?esc(nm):"Seus números"}</small></h1>${whoChips()}</header><div class="pad">
${tipos.length?tipos.map(t=>{const r=regs.filter(x=>x.tipo===t),last=r[r.length-1],first=r[0],diff=r.length>1?(+last.valor-+first.valor):null;
 return`<div class="card"><div class="row"><b>${esc(t)}</b><span class="meta">${r.length} registro(s)</span></div>
<div class="stats" style="margin:8px 0 0"><div class="stat"><b>${fmtNum(+last.valor)} ${esc(last.unidade||"")}</b><span>atual · ${fmtDate(last.data)}</span></div><div class="stat"><b>${diff==null?"—":(diff>0?"+":"")+fmtNum(+diff.toFixed(1))}</b><span>desde ${fmtDate(first.data)}</span></div></div>
${r.length>1?`<div class="chart"><svg data-chart="${esc(t)}" role="img" aria-label="Gráfico de ${esc(t)}"></svg></div>`:""}
<details><summary>Ver registros</summary><ul class="list">${r.slice().reverse().map(x=>`<li><span>${fmtDate(x.data)}${x.obs?" · "+esc(x.obs):""}</span><span>${fmtNum(+x.valor)} ${esc(x.unidade||"")}${!ro?` <button class="lnk warn" data-delreg="${x.id}">✕</button>`:""}</span></li>`).join("")}</ul></details></div>`}).join(""):`<p class="empty">Nenhum registro ainda.</p>`}
${ro?"":`<h2>Novo registro</h2><form id="rf" class="card"><label class="field" style="margin-top:0"><span>O quê</span><select name="tipo" id="rtipo">${TIPOS.map(([t])=>`<option>${t}</option>`).join("")}</select></label>
<label class="field" id="routro" hidden><span>Nome do registro</span><input name="outro" placeholder="Ex.: Remada baixa (carga máxima)"></label>
<div class="grid2"><label class="field"><span>Valor</span><input name="valor" type="number" step="0.1" inputmode="decimal" required></label><label class="field"><span>Unidade</span><input name="unidade" id="runi" value="kg"></label></div>
<label class="field"><span>Data</span><input name="data" type="date" value="${today()}"></label><label class="field"><span>Observação</span><input name="obs" placeholder="Opcional"></label>
<button class="btn pri" type="submit" style="margin-top:10px">Salvar registro</button></form>`}
<h2>Treinos por semana</h2>${Object.keys(weeks).length?`<ul class="list card">${Object.entries(weeks).sort().reverse().slice(0,12).map(([k,v])=>`<li><span>Semana de ${fmtDate(k)}</span><span>${v} treino(s)</span></li>`).join("")}</ul>`:`<p class="ref">Ainda sem treinos concluídos.</p>`}</div>`;
  document.querySelectorAll("[data-chart]").forEach(s=>{const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(W)s.innerHTML=chartSVG(regs.filter(x=>x.tipo===s.dataset.chart),W,H)};new ResizeObserver(draw).observe(s)});
  if(!ro){$("rtipo").onchange=()=>{const t=TIPOS.find(x=>x[0]===$("rtipo").value);$("runi").value=t[1];$("routro").hidden=t[0]!=="Outro"};
    $("rf").onsubmit=async ev=>{ev.preventDefault();const o=readForm(ev.target);const tipo=o.tipo==="Outro"?(o.outro||"Outro"):o.tipo;
      const r=await sb.from("registros").insert({user_id:me.id,tipo,valor:parseFloat(String(o.valor).replace(",",".")),unidade:o.unidade,data:o.data||today(),obs:o.obs}).select().single();
      if(r.error)return toast("Não salvou (sem internet?)");G.registros.push(r.data);G.registros.sort((a,b)=>a.data<b.data?-1:1);renderEvo();toast("Registro salvo")}}
}
document.addEventListener("click",async ev=>{const b=ev.target.closest("[data-delreg]");if(!b)return;if(b.dataset.armed!=="1"){b.dataset.armed="1";b.textContent="apagar?";return}
  const id=+b.dataset.delreg,r=await sb.from("registros").delete().eq("id",id);if(r.error)return toast("Não apagou");G.registros=G.registros.filter(x=>x.id!==id);renderEvo()});

// ---------- editor do treino ----------
let ED=null;
function renderEditor(){
  if(!ED)ED=JSON.parse(JSON.stringify(planOf(me.id)||{versao:1,blocos:{},days:[]}));
  const di=Math.min(V.edDay,Math.max(0,ED.days.length-1)),d=ED.days[di];
  $("app").innerHTML=`${offbar()}<header class="head"><div class="row"><h1>Editar treino<small>As mudanças só valem ao salvar</small></h1></div>
<div class="tabs">${ED.days.map((x,i)=>`<button class="tab" data-ed="${i}" aria-selected="${i===di}">${esc(dayTab(x))}</button>`).join("")}<button class="tab" id="addday">+ Dia</button></div></header><div class="pad">
${d?`<div class="card"><div class="grid2"><label class="field" style="margin-top:0"><span>Dia</span>${d.extra?`<input value="${esc(d.dia)}" disabled>`:`<select id="dkey">${WD.map((k,i)=>`<option value="${k}"${k===d.key?" selected":""}>${["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"][i]}</option>`).join("")}</select>`}</label>
<label class="field" style="margin-top:0"><span>Nome do treino</span><input id="dnome" value="${esc(d.nome)}"></label></div><button class="lnk warn" id="delday">Excluir este dia</button></div>
${d.ex.map((e,i)=>`<div class="edrow" data-ei="${i}"><label class="field" style="margin-top:0"><span>Exercício ${i+1}</span><input data-f="n" value="${esc(e.n)}"></label>
<div class="grid2"><label class="field"><span>Séries</span><input data-f="s" type="number" min="1" value="${esc(e.s)}"></label><label class="field"><span>Reps ou tempo</span><input data-f="r" value="${esc(e.r)}" placeholder="12 ou 40s"></label>
<label class="field"><span>Descanso (s)</span><input data-f="d" type="number" min="0" value="${esc(e.d)}"></label><label class="field"><span>Carga inicial</span><input data-f="c" type="number" step="0.5" value="${esc(e.c??"")}"></label></div>
<label class="field"><span>Unidade da carga (vazio = sem carga)</span><input data-f="u" value="${esc(e.u||"")}" placeholder="kg ou kg cada mão"></label>
<label class="field"><span>Como fazer</span><textarea data-f="dica">${esc(e.dica||"")}</textarea></label>
<div class="row" style="margin-top:8px"><div style="display:flex;gap:6px"><button data-mv="-1" aria-label="Subir">↑</button><button data-mv="1" aria-label="Descer">↓</button></div><button class="lnk warn" data-del>Excluir</button></div></div>`).join("")}
<button class="btn" id="addex" style="width:100%;margin-top:12px">+ Adicionar exercício</button>`:`<p class="empty">Nenhum dia. Toque em "+ Dia".</p>`}
<button class="big" id="edsave">Salvar treino</button><button class="big ghost" id="edcancel" style="margin-top:0">Cancelar</button></div>`;
  const sync=()=>{if(!d)return;if(!d.extra){d.key=$("dkey").value;d.dia=$("dkey").selectedOptions[0].text}d.nome=$("dnome").value.trim()||d.nome;
    document.querySelectorAll(".edrow").forEach(row=>{const e=d.ex[+row.dataset.ei];row.querySelectorAll("[data-f]").forEach(inp=>{const f=inp.dataset.f;let v=inp.value.trim();
      if(f==="s"||f==="d")v=Math.max(f==="s"?1:0,parseInt(v)||0);else if(f==="c")v=v===""?null:parseFloat(v.replace(",","."));
      if(f==="u"&&!v){delete e.u;delete e.c;return}e[f]=v})})};
  document.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>{sync();V.edDay=+b.dataset.ed;renderEditor()});
  $("addday").onclick=()=>{sync();const used=ED.days.map(x=>x.key),k=WD.find(x=>!used.includes(x))||"dom";ED.days.push({key:k,dia:["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"][WD.indexOf(k)],nome:"Novo treino",ex:[]});V.edDay=ED.days.length-1;renderEditor()};
  if(d){$("delday").onclick=ev=>{if(ev.target.dataset.armed!=="1"){ev.target.dataset.armed="1";ev.target.textContent="Toque de novo para excluir o dia";return}ED.days.splice(di,1);V.edDay=0;renderEditor()};
    $("addex").onclick=()=>{sync();d.ex.push({id:uid(),n:"Novo exercício",s:3,r:"12",d:60,c:null,u:"kg",dica:""});renderEditor();scrollTo(0,document.body.scrollHeight)};
    document.querySelectorAll(".edrow").forEach(row=>{const i=+row.dataset.ei;
      row.querySelectorAll("[data-mv]").forEach(b=>b.onclick=()=>{sync();const j=i+(+b.dataset.mv);if(j<0||j>=d.ex.length)return;[d.ex[i],d.ex[j]]=[d.ex[j],d.ex[i]];renderEditor()});
      row.querySelector("[data-del]").onclick=ev=>{if(ev.target.dataset.armed!=="1"){ev.target.dataset.armed="1";ev.target.textContent="Toque de novo";return}sync();d.ex.splice(i,1);renderEditor()}})}
  $("edsave").onclick=async()=>{sync();const keys=ED.days.map(x=>x.key);if(new Set(keys).size!==keys.length)return toast("Dois treinos no mesmo dia da semana. Ajuste antes de salvar.");
    ED.days.sort((a,b)=>dayOrd(a)-dayOrd(b));
    const r=await sb.from("plans").upsert({user_id:me.id,data:ED,updated_at:new Date().toISOString()});if(r.error)return toast("Não salvou (sem internet?)");
    G.plans[me.id]=ED;ED=null;toast("Treino salvo");V.who=me.id;V.day=null;nav("treino")};
  $("edcancel").onclick=()=>{ED=null;nav("treino")};
}

// ---------- início do app ----------
async function boot(session){
  me=session?session.user:null;
  if(!me){render();return}
  $("app").innerHTML=`<p class="empty">Carregando…</p>`;
  try{await loadAll();if(myMember()&&G.profiles[me.id])await ensureMyPlan()}
  catch(e){$("app").innerHTML=`<div class="login"><h1>Ops</h1><p>Não consegui carregar os dados. Verifique a internet e tente de novo.</p><p class="ref">${esc(e.message||e)}</p><button class="btn pri" onclick="location.reload()">Tentar de novo</button></div>`;return}
  fixHistQuarta();fixHistTerca();fixHistLucca();fixHistLuccaTer();V.who=me.id;render();
}
// Treino de quarta 02/12 feito antes do app novo: entra uma vez no histórico do Bruno
function fixHistQuarta(){
  const mm=myMember();if(!mm||mm.modelo!=="bruno"||S.fix0212)return;
  const t=new Date("2026-12-02T20:00:00-03:00").getTime(),d0=new Date("2026-12-02T00:00:00-03:00").getTime(),d1=d0+864e5;
  if(!(S.hist||[]).some(h=>h.dia==="qua"&&h.t>=d0&&h.t<d1)){
    S.hist=S.hist||[];S.hist.push({t,dia:"qua",nome:"Resistência Wake",semana:1,feitos:13,total:13,min:90,
      itens:[{n:"Remada baixa com pausa",v:40,u:"kg"},{n:"Farmer walk",v:18,u:"kg cada mão"},{n:"Pallof press isométrico",v:9,u:"kg"},{n:"Remada unilateral com halter",v:17,u:"kg"},{n:"Woodchopper no cabo",v:10,u:"kg"},{n:"Afundo caminhando com halteres",v:12,u:"kg cada mão"},{n:"Rosca martelo",v:11,u:"kg cada mão"}],
      relatos:[{n:"Aquecimento",ok:"sim",txt:"10 min de esteira, velocidade 6, inclinação 3"},{n:"Pendurar na barra",ok:"parcial",reps:"máx. 15s seguidos (meta 40s)"}]});
    S.hist.sort((a,b)=>b.t-a.t);
  }
  S.fix0212=true;saveState();
}
// Treino "Hotel A" de terça 08/12 feito e não registrado no app: entra uma vez no histórico do Bruno (cargas = as do plano)
function fixHistTerca(){
  const mm=myMember();if(!mm||mm.modelo!=="bruno"||S.fix0812)return;
  const d0=new Date("2026-12-08T00:00:00-03:00").getTime(),d1=d0+864e5;
  if(!(S.hist||[]).some(h=>h.dia==="hotel-ter"&&h.t>=d0&&h.t<d1)){
    const t=new Date("2026-12-08T18:00:00-03:00").getTime();
    const X=(n,s,v,u,tm)=>({n,v:v==null?null:v,u:u||null,s,m:s+"×",r:null,tm:tm?1:0});
    const ex=[X("Aquecimento",1),X("Supino reto com halteres",4,20,"kg cada mão"),X("Remada unilateral com halter",4,17,"kg"),X("Desenvolvimento com halteres sentado",3,12,"kg cada mão"),X("Puxada frontal aberta",3,55,"kg"),X("Rosca martelo",3,11,"kg cada mão"),X("Tríceps francês com halter",3,12,"kg"),X("Prancha",3,null,null,true),X("Cardio: caminhada inclinada",1)];
    S.hist=S.hist||[];
    S.hist.push({t,dia:"hotel-ter",nome:"Hotel A — Superior + core",semana:S.semana||1,hotel:true,feitos:ex.length,total:ex.length,min:0,
      itens:ex.filter(x=>x.v!=null).map(x=>({n:x.n,v:x.v,u:x.u})),ex,relatos:[]});
    S.hist.sort((a,b)=>b.t-a.t);
  }
  S.fix0812=true;saveState();
}
// Importa a planilha de dezembro do Lucca (uma vez) para o histórico dele
function fixHistLucca(){
  const mm=myMember();if(!mm||tplKey(mm)!=="lucca"||S.impDez26||!window.LUCCA_IMPORT)return;
  S.hist=S.hist||[];
  for(const e of LUCCA_IMPORT){
    if(S.hist.some(h=>h.imp&&h.t===e.t))continue;
    S.hist.push({t:e.t,dia:e.dia,nome:e.nome,semana:e.semana,hotel:e.hotel||undefined,imp:"planilha-dez26",feitos:e.ex.length,total:e.ex.length,min:0,
      itens:e.ex.filter(x=>x.v!=null).map(x=>({n:x.n,v:x.v,u:x.u})),ex:e.ex,relatos:[]});
  }
  S.hist.sort((a,b)=>b.t-a.t);S.impDez26=true;saveState();
}
// Treino C de terça 08/12 do Lucca, feito e não registrado: entra uma vez no histórico dele (cargas = as do plano)
function fixHistLuccaTer(){
  const mm=myMember();if(!mm||tplKey(mm)!=="lucca"||S.fix0812l)return;
  const d0=new Date("2026-12-08T00:00:00-03:00").getTime(),d1=d0+864e5;
  if(!(S.hist||[]).some(h=>h.dia==="ter"&&h.t>=d0&&h.t<d1)){
    const X=(n,s,v,u,m)=>({n,v:v==null?null:v,u:u||null,s,m:s+"×"+m,r:null,tm:0});
    const ex=[X("Aquecimento",1,null,null,"5 min"),X("Supino reto",4,25,"kg","6–8"),X("Paralela assistida",3,25,"kg de ajuda","8–12"),X("Supino inclinado com halteres",3,22,"kg cada mão","8–10"),X("Desenvolvimento com halteres",3,16,"kg cada mão","8–10"),X("Elevação lateral",4,9,"kg cada mão","12–15"),X("Tríceps testa",3,35,"kg","8–10"),X("Tríceps corda",3,40,"kg","10–12"),X("Flexão",2,null,null,"até perto da falha")];
    S.hist=S.hist||[];
    S.hist.push({t:new Date("2026-12-08T19:00:00-03:00").getTime(),dia:"ter",nome:"Treino C — Peito, ombro e tríceps",semana:S.semana||2,feitos:ex.length,total:ex.length,min:0,
      itens:ex.filter(x=>x.v!=null).map(x=>({n:x.n,v:x.v,u:x.u})),ex,relatos:[]});
    S.hist.sort((a,b)=>b.t-a.t);
  }
  S.fix0812l=true;saveState();
}
let booted,started=false;
sb.auth.onAuthStateChange((ev,session)=>{const id=session?session.user.id:null;if(ev==="PASSWORD_RECOVERY"){recovering=true;me=session&&session.user;booted=id;started=true;setTimeout(()=>boot(session),0);return}if(started&&id===booted)return;started=true;booted=id;setTimeout(()=>boot(session),0)});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
