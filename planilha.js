// Aba Planilha: tabela de treinos, corpo 3D (seleção de músculos) e gráficos de carga e tempo.
// Fica fora do app.js; recebe o contexto do app em PLN.render(ctx).
(function(){
const MUS=[
 ["peito","Peito"],["ombro_a","Ombro anterior"],["ombro_l","Ombro lateral"],["ombro_p","Ombro posterior"],
 ["trapezio","Trapézio"],["dorsais","Dorsais"],["lombar","Lombar"],["biceps","Bíceps"],["triceps","Tríceps"],["antebraco","Antebraço"],
 ["abdomen","Abdômen"],["obliquos","Oblíquos"],["gluteos","Glúteos"],["quadriceps","Quadríceps"],["posterior","Posterior de coxa"],["panturrilha","Panturrilha"]];
const MNAME=Object.fromEntries(MUS);
const ALL=MUS.map(m=>m[0]);

// exercício -> músculos principais (pelo nome; vale para qualquer treino, inclusive os que o usuário criar)
const RULES=[
 [/corrida|esteira|bike|bicicleta|caminhada|cardio|eliptico|escada|stepper|hiit|aquecimento|pilates/,[]],
 [/crucifixo invertido|face pull|reverse fly/,["ombro_p","trapezio"]],
 [/elevacao lateral/,["ombro_l"]],
 [/elevacao frontal/,["ombro_a"]],
 [/desenvolvimento|arnold|militar|pike/,["ombro_a","ombro_l"]],
 [/paralela|mergulho/,["peito","triceps"]],
 [/triceps|frances|testa|flexao fechada/,["triceps"]],
 [/supino inclinado/,["peito","ombro_a"]],
 [/supino|crucifixo|chest press|crossover|flexao|peck/,["peito"]],
 [/rosca martelo/,["biceps","antebraco"]],
 [/rosca/,["biceps"]],
 [/barra (fixa|assistida)|chin|pendurar/,["dorsais","biceps","antebraco"]],
 [/puxada|pull ?down|pullover/,["dorsais"]],
 [/remada|serrote|cavalinho/,["dorsais","trapezio"]],
 [/extensao lombar|back extension|banco romano/,["lombar"]],
 [/elevacao de quadril|ponte|hip thrust/,["gluteos"]],
 [/stiff|terra romeno|flexora|nordica|good morning/,["posterior","gluteos"]],
 [/agachamento|leg press|extensora|hack|afundo|bulgaro|goblet|passada/,["quadriceps","gluteos"]],
 [/panturrilha/,["panturrilha"]],
 [/prancha lateral|woodchopper|pallof|obliquo/,["obliquos","abdomen"]],
 [/abdominal|prancha|elevacao de pernas|dead bug|crunch/,["abdomen"]],
 [/farmer|segurar|punho/,["antebraco"]]
];
const norm=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const musOf=n=>{const k=norm(n);for(const [re,m] of RULES)if(re.test(k))return m;return[]};
const REG_MUS={"pendurar na barra":["dorsais","antebraco"],"prancha":["abdomen"]};
const regMus=t=>REG_MUS[norm(t)]||[];

let C=null;               // contexto do app
let SEL=new Set(ALL);     // músculos selecionados
let who=null,viewer=null,rowsCache=[];
// cor por grupo muscular: o grupo define a família de cor e cada exercício pega um tom dela
const GRP={peito:"peito",ombro_a:"ombro",ombro_l:"ombro",ombro_p:"ombro",trapezio:"costas",dorsais:"costas",lombar:"costas",
 biceps:"bracos",triceps:"bracos",antebraco:"bracos",abdomen:"core",obliquos:"core",gluteos:"pernas",quadriceps:"pernas",posterior:"pernas",panturrilha:"pernas"};
const GCOL={
 peito:{n:"Peito",c:["#1d9a63","#4cc38a","#0f6b45","#8fd9b0"]},
 ombro:{n:"Ombros",c:["#c79100","#e8b923","#9a6f00","#f2d46b"]},
 costas:{n:"Costas",c:["#2a6fd1","#5b9bea","#1b4f9c","#9cc3f2"]},
 bracos:{n:"Braços",c:["#7a5cc2","#a98be0","#5a3fa0","#cbb8ee"]},
 core:{n:"Core",c:["#e0752a","#f0a05e","#b5560f","#f6c79b"]},
 pernas:{n:"Pernas",c:["#cf3b5c","#e87a93","#a02542","#f2b0bf"]},
 x:{n:"Outros",c:["#6b7a80","#97a4a9","#4a575c","#c2cbce"]}};
const grpOf=m=>GRP[m]||"x";
function paintSeries(series){const cnt={};series.forEach(s=>{const k=grpOf(s.g),i=cnt[k]=(cnt[k]==null?0:cnt[k]+1);s.c=GCOL[k].c[i%GCOL[k].c.length];s.k=k})}
const keyHTML=()=>{const ks=[...new Set([...lastLoad,...lastTime].map(s=>grpOf(s.g)))];
  return ks.length?`<div class="gkey" aria-label="Cores por grupo muscular">${ks.map(k=>`<span><i style="background:${GCOL[k].c[0]}"></i>${GCOL[k].n}</span>`).join("")}</div>`:""};
const shortU=u=>String(u||"").replace("kg cada mão","kg/mão").replace("kg de ajuda","kg aj.").replace("cada lado","/lado");
const fN=n=>String(Math.round(n*10)/10).replace(".",",");
const isAll=()=>SEL.size===ALL.length;
const match=ms=>!ms.length?isAll():ms.some(m=>SEL.has(m));

// ---------- dados ----------
function buildRows(id){
  const st=C.stateOf(id),rows=[];
  for(const h of (st.hist||[])){
    const items=h.ex||(h.itens||[]).map(i=>({n:i.n,v:i.v,u:i.u,s:null,r:null,m:null}));
    for(const it of items)rows.push({t:h.t,treino:h.nome||h.dia,sem:h.semana,hotel:!!h.hotel,n:it.n,v:it.v==null?null:+it.v,cs:it.cs||null,aq:it.aq||null,u:it.u||"",s:it.s,r:it.r||null,m:it.m||null,tm:!!it.tm,ms:musOf(it.n)});
  }
  rows.sort((a,b)=>a.t-b.t);
  const last={};                         // delta e recorde, em ordem cronológica
  for(const r of rows){
    if(r.v!=null&&!r.hotel){const p=last[r.n];r.d=p?r.v-p.v:null;r.pr=!!p&&r.v>Math.max(...p.all);last[r.n]={v:r.v,all:[...(p?p.all:[]),r.v]}}
  }
  return rows.reverse();
}
const dateTxt=t=>new Date(t).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
const dateLong=t=>new Date(t).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"});

// ---------- fadiga muscular ----------
// Cada série concluída soma "carga" no músculo (principal = 1, secundário = 0,5). A carga some linearmente
// em ~72 h (músculos grandes) ou ~48 h (menores). Quanto mais séries no mesmo dia, mais alta a fadiga. É uma estimativa.
const WIN={peito:72,dorsais:72,quadriceps:72,posterior:72,gluteos:72,lombar:72,trapezio:60};
const winOf=m=>(WIN[m]||48)*36e5;
const FAD_MAX=8;           // carga que já pinta de vermelho
const WK_MAX=12;           // séries/semana que pintam o azul mais forte
let MODE="sel";            // "sel" | "fad" | "sem"
const lerpHex=(stops,x)=>{x=Math.max(0,Math.min(1,x));const n=stops.length-1,i=Math.min(n-1,Math.floor(x*n)),f=x*n-i;
  const a=stops[i],b=stops[i+1],h=v=>[1,3,5].map(k=>parseInt(v.slice(k,k+2),16));
  const A=h(a),B=h(b);return"#"+A.map((v,k)=>Math.round(v+(B[k]-v)*f).toString(16).padStart(2,"0")).join("")};
const FAD_STOPS=["#3f9b8a","#e3c34a","#e8832e","#cf3b3b"];
const WK_STOPS=["#8fb8e0","#3f86c9","#1b4f9c"];
function muscleStats(id){
  const now=Date.now(),doses={};
  for(const r of buildRows(id)){
    if(!r.ms.length)continue;
    const rep=r.r?r.r.filter(x=>x!=null).length:0;
    const sets=r.s!=null?Math.max(r.s,rep):(rep||3);        // treinos antigos sem número de séries: 3
    if(!sets)continue;
    r.ms.forEach((m,i)=>(doses[m]=doses[m]||[]).push({t:r.t,w:sets*(i?.5:1)}));
  }
  const level=(m,t)=>doses[m].reduce((a,d)=>t<d.t?a:a+d.w*Math.max(0,1-(t-d.t)/winOf(m)),0);
  const out={};
  for(const m of ALL){
    const d=doses[m];
    if(!d){out[m]={none:true,L:0,f:0,w7:0,last:null,rec:0};continue}
    const L=level(m,now);let rec=0;while(rec<120&&level(m,now+rec*36e5)>=1)rec++;
    out[m]={none:false,L,f:Math.min(1,L/FAD_MAX),w7:d.filter(x=>x.t>=now-7*864e5).reduce((a,x)=>a+x.w,0),last:Math.max(...d.map(x=>x.t)),rec};
  }
  return out;
}
const fadLabel=s=>s.none?"Sem registro":s.L<1?"Descansado":s.f<.35?"Fadiga leve":s.f<.65?"Fadiga moderada":"Fadiga alta";
const agoTxt=t=>{if(t==null)return"nunca";const d=Math.floor((Date.now()-t)/864e5);return d<=0?"hoje":d===1?"ontem":"há "+d+" dias"};
// cor de cada músculo no modo atual (null = cinza, sem registro)
function colorOf(s){
  if(MODE==="fad")return s.none?null:lerpHex(FAD_STOPS,s.f);
  return s.w7<=0?null:lerpHex(WK_STOPS,s.w7/WK_MAX);
}
const GRAY="#9aa8ae";
function fadHTML(st){
  if(MODE==="sel")return"";
  const ids=ALL.slice().sort((a,b)=>MODE==="fad"?st[b].L-st[a].L:st[a].w7-st[b].w7);
  const rows=ids.map(m=>{const s=st[m],c=colorOf(s)||GRAY;
    const txt=MODE==="fad"
      ?`${fadLabel(s)} · ${s.none?"nenhum treino":s.rec>0?"pronto em ~"+(s.rec<48?s.rec+" h":Math.round(s.rec/24)+" d")+" · último "+agoTxt(s.last):"último "+agoTxt(s.last)}`
      :`${fN(s.w7)} séries · último ${agoTxt(s.last)}`;
    return`<button class="frow" data-mus="${m}" aria-label="${C.esc(MNAME[m])}: ${C.esc(txt)}"><i style="background:${c}"></i><b>${C.esc(MNAME[m])}</b><span>${C.esc(txt)}</span></button>`}).join("");
  const low=ALL.filter(m=>st[m].w7<4).sort((a,b)=>st[a].w7-st[b].w7).map(m=>MNAME[m]);
  const head=MODE==="fad"
    ?`<p class="ref" style="margin:8px 4px 6px">Fadiga estimada agora, pelas séries dos últimos treinos. Mais exercícios no mesmo dia = mais fadiga; ela cai com o descanso.</p>`
    :`<p class="ref" style="margin:8px 4px 6px">Séries nos últimos 7 dias (secundário conta metade). ${low.length?"<b>Pouco trabalhados:</b> "+C.esc(low.join(", "))+".":"Todos os músculos com volume em dia."}</p>`;
  return head+`<div class="frows">${rows}</div>`;
}
function legendHTML(){
  if(MODE==="sel")return"";
  const g=(MODE==="fad"?FAD_STOPS:["#9aa8ae",...WK_STOPS]).join(",");
  const [a,b]=MODE==="fad"?["Descansado","Fadiga alta"]:["0 séries","≥ "+WK_MAX+" séries"];
  return`<div class="lgbar" style="background:linear-gradient(90deg,${g})"></div><div class="lgtx"><span>${a}</span><span>${b}</span></div>`;
}

// ---------- tabela ----------
function tableHTML(){
  const rows=buildRows(who).filter(r=>match(r.ms));
  if(!rows.length)return`<p class="empty">${buildRows(who).length?"Nenhum exercício dos músculos escolhidos.":"Nenhum treino concluído ainda. Ao concluir um treino, ele aparece aqui."}</p>`;
  let out="",cur=null,shown=0;
  const lim=C.V.plnMore?9999:60;
  for(const r of rows){
    if(shown>=lim)break;
    const key=r.t+"|"+r.treino;
    if(key!==cur){cur=key;out+=`<tr class="sh"><th colspan="3">${C.esc(dateLong(r.t))} · ${C.esc(r.treino||"")}${r.sem?" · sem "+Number(r.sem):""}${r.hotel?" · fora da evolução":""}</th></tr>`}
    const carga=r.v==null?"—":`${r.cs?r.cs.map(fN).join(" / "):fN(r.v)} <small>${C.esc(shortU(r.u))}</small>`;
    const dl=r.d?`<small class="${r.d>0?"up":"dn"}">${r.d>0?"▲ +":"▼ "}${fN(r.d)}</small>`:"";
    const reps=r.r&&r.r.some(x=>x!=null)?r.r.map(x=>x==null?"–":x).join(" / ")+(r.tm?" s":""):(r.m?`<small>meta ${C.esc(r.m)}</small>`:"—");
    out+=`<tr><td class="pe">${C.esc(r.n)}${r.pr?` <span class="pr" title="Recorde de carga">🏆</span>`:""}</td><td class="pn">${carga}${dl?"<br>"+dl:""}${r.aq&&r.aq.length?`<br><small class="aqt">aquec. ${r.aq.map(w=>(w.c==null?"–":fN(w.c))+"×"+(w.r==null?"–":w.r)).join(" · ")}</small>`:""}</td><td class="pn">${reps}</td></tr>`;
    shown++;
  }
  const more=rows.length>shown?`<button class="btn" id="plnmore" style="width:100%;margin-top:8px">Ver mais (${rows.length-shown})</button>`:"";
  return`<div class="tblwrap"><table class="tbl"><thead><tr><th>Exercício</th><th>Carga</th><th>Repetições</th></tr></thead><tbody>${out}</tbody></table></div>${more}`;
}

// ---------- gráficos ----------
function seriesLoad(){
  const rows=buildRows(who).filter(r=>r.v!=null&&!r.hotel&&r.ms.length&&match(r.ms));
  const by={},gm={};for(const r of rows.slice().reverse()){(by[r.n]=by[r.n]||[]).push({t:r.t,v:r.v,u:r.u});gm[r.n]=r.ms[0]}
  return Object.entries(by).map(([n,p])=>({n,p,u:p[0].u,g:gm[n]})).sort((a,b)=>b.p.length-a.p.length);
}
function seriesTime(){
  const out=[];
  for(const g of C.G.registros.filter(x=>x.user_id===who&&String(x.unidade||"").toLowerCase()==="s")){
    const ms=regMus(g.tipo);if(!ms.length||!match(ms))continue;
    let s=out.find(x=>x.n===g.tipo);if(!s){s={n:g.tipo,p:[],u:"s",g:ms[0]};out.push(s)}
    s.p.push({t:new Date(g.data+"T12:00:00").getTime(),v:+g.valor,u:"s"});
  }
  const rows=buildRows(who).filter(r=>r.tm&&r.r&&match(r.ms));
  for(const r of rows.slice().reverse()){const v=Math.max(...r.r.filter(x=>x!=null),0);if(!v)continue;
    let s=out.find(x=>x.n===r.n);if(!s){s={n:r.n,p:[],u:"s",g:r.ms[0]};out.push(s)}s.p.push({t:r.t,v,u:"s"})}
  out.forEach(s=>s.p.sort((a,b)=>a.t-b.t));
  return out.sort((a,b)=>b.p.length-a.p.length);
}
function lineSVG(series,W,H){
  const pts=series.flatMap(s=>s.p);if(!pts.length||!W)return"";
  const px=38,py=16,x0=Math.min(...pts.map(p=>p.t)),x1=Math.max(...pts.map(p=>p.t)),
    lo=Math.min(...pts.map(p=>p.v)),hi=Math.max(...pts.map(p=>p.v)),pad=(hi-lo)*.12||Math.max(1,hi*.1),y0=Math.max(0,lo-pad),y1=hi+pad;
  const X=t=>px+(W-px-12)*((t-x0)/((x1-x0)||1)),Y=v=>py+(H-2*py-8)*(1-(v-y0)/((y1-y0)||1));
  let g="";
  for(let i=0;i<=3;i++){const v=y0+(y1-y0)*i/3,y=Y(v);g+=`<line x1="${px}" x2="${W-8}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${px-5}" y="${y+4}" text-anchor="end" font-size="11" fill="var(--mute)">${fN(v)}</text>`}
  const xs=x1===x0?[x0]:[x0,x0+(x1-x0)/2,x1];
  g+=xs.map((t,i)=>`<text x="${X(t)}" y="${H-4}" text-anchor="${i===0&&xs.length>1?"start":i===xs.length-1&&xs.length>1?"end":"middle"}" font-size="11" fill="var(--mute)">${dateTxt(t)}</text>`).join("");
  series.forEach(s=>{const c=s.c;
    const d=s.p.map((p,i)=>(i?"L":"M")+X(p.t).toFixed(1)+" "+Y(p.v).toFixed(1)).join(" ");
    if(s.p.length>1)g+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`;
    g+=s.p.map(p=>`<circle cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="3.6" fill="${c}"><title>${C.esc(s.n)}: ${fN(p.v)} ${C.esc(shortU(p.u))} em ${dateTxt(p.t)}</title></circle>`).join("")});
  return g;
}
const HIDE=new Set();       // escolhas do usuário: "id+nome" = escondida; "+id+nome" = mostrada fora do padrão
let LEGALL=false;
// padrão: até 4 linhas, só exercícios com 2+ registros (se nenhum tiver, mostra até 4 pontos soltos)
const defVis=(series,s)=>series.indexOf(s)<4&&(s.p.length>1||series.every(x=>x.p.length<2));
const isVis=(id,series,s)=>HIDE.has(id+s.n)?false:(defVis(series,s)||HIDE.has("+"+id+s.n));
function chartBlock(id,title,series,unitLabel){
  if(!series.length)return"";
  paintSeries(series);
  const vis=series.filter(s=>isVis(id,series,s));
  const shown=LEGALL?series:series.slice(0,8),extra=series.length-shown.length;
  return`<div class="card"><div class="row"><b>${title}</b><span class="meta">${unitLabel}</span></div>
<div class="chart"><svg data-pln="${id}" role="img" aria-label="${C.esc(title)}"></svg></div>
<div class="lg">${shown.map(s=>{const on=vis.includes(s);const last=s.p[s.p.length-1];
 return`<button class="lgi" data-lg="${C.esc(id+"|"+s.n)}" aria-pressed="${on}"><i style="background:${s.c}"></i>${C.esc(s.n)} <small>${fN(last.v)}</small></button>`}).join("")}${extra>0||LEGALL&&series.length>8?`<button class="lgi" data-legall="1">${LEGALL?"Mostrar menos":"+ "+extra+" exercícios"}</button>`:""}</div></div>`;
}
function drawCharts(){
  document.querySelectorAll("[data-pln]").forEach(svg=>{
    const id=svg.dataset.pln,series=(id==="carga"?lastLoad:lastTime);
    const vis=series.filter(s=>isVis(id,series,s));
    const W=svg.clientWidth,H=svg.clientHeight;svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML=lineSVG(vis,W,H);
  });
}
let lastLoad=[],lastTime=[];

// ---------- chips de músculo ----------
function selectMuscle(m){
  if(isAll())SEL=new Set([m]);
  else{if(SEL.has(m))SEL.delete(m);else SEL.add(m);if(!SEL.size)SEL=new Set(ALL)}
  update();
}
function chipsHTML(){
  return MUS.map(([id,n])=>`<button class="chip mchip" data-mus="${id}" aria-pressed="${SEL.has(id)&&!isAll()}">${n}</button>`).join("");
}

// ---------- tela ----------
function update(){
  const t=document.getElementById("plnTable");if(!t)return;
  t.innerHTML=tableHTML();
  lastLoad=seriesLoad();lastTime=seriesTime();
  const blocks=chartBlock("carga","Evolução da carga",lastLoad,"kg por exercício")+chartBlock("tempo","Evolução do tempo",lastTime,"segundos");
  document.getElementById("plnCharts").innerHTML=blocks?keyHTML()+blocks:`<p class="ref">Sem dados de carga ou tempo para os músculos escolhidos. Conclua treinos para ver a evolução.</p>`;
  document.querySelectorAll(".mchip").forEach(b=>b.setAttribute("aria-pressed",SEL.has(b.dataset.mus)&&!isAll()));
  const cap=document.getElementById("plnCap");
  if(cap)cap.textContent=isAll()?"Todos os músculos selecionados":MUS.filter(m=>SEL.has(m[0])).map(m=>m[1]).join(", ");
  const al=document.getElementById("plnAll");if(al)al.setAttribute("aria-pressed",isAll());
  paintView();
  drawCharts();
}
function paintView(){
  const st=muscleStats(who),cm={};
  if(MODE!=="sel")for(const m of ALL)cm[m]=colorOf(st[m]);
  const fl=document.getElementById("plnFad");if(fl)fl.innerHTML=fadHTML(st);
  const lg=document.getElementById("plnLeg");if(lg)lg.innerHTML=legendHTML();
  document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mode===MODE));
  if(viewer)viewer.paint(SEL,MODE==="sel"?null:cm);
}
function render(ctx){
  C=ctx;if(who!==C.V.who)HIDE.clear();who=C.V.who||C.me.id;
  stop();
  const ro=who!==C.me.id;
  C.$("app").innerHTML=`${C.offbar()}<header class="head"><h1>Planilha<small>${ro?C.esc(C.nameOf(who)):"Treinos, cargas e músculos"}</small></h1>${C.whoChips()}</header>
<div class="pad" id="plnMain">
<h2>Histórico de treinos</h2><div id="plnTable"></div>
<h2>Músculos</h2>
<div class="card" style="padding:8px">
 <div class="b3btns b3mode" role="group" aria-label="O que o corpo mostra"><button class="btn" data-mode="sel">Seleção</button><button class="btn" data-mode="fad">Fadiga</button><button class="btn" data-mode="sem">7 dias</button></div>
 <div id="body3d" class="body3d" role="img" aria-label="Corpo humano em 3D. Arraste para girar, toque em um músculo para escolher."><p class="ref" id="b3msg">Carregando corpo 3D…</p></div>
 <div class="row b3bar"><div class="b3btns"><button class="btn" data-view="0">Frente</button><button class="btn" data-view="3.14159">Costas</button><button class="btn" id="plnAll" aria-pressed="true">Todos</button></div><span class="meta" id="plnCap"></span></div>
 <div id="plnLeg"></div><div id="plnFad"></div>
 <p class="ref" style="margin:6px 4px 0">Arraste para girar. Toque num músculo para ver só ele; toque em outros para somar.</p>
 <div class="chips" id="plnChips">${chipsHTML()}</div>
</div>
<h2>Evolução</h2><div id="plnCharts"></div>
</div>`;
  update();
  init3D();
}
document.addEventListener("click",ev=>{
  if(!C||C.V.tab!=="planilha")return;
  const md=ev.target.closest("[data-mode]");if(md){MODE=md.dataset.mode;update();return}
  const m=ev.target.closest("[data-mus]");if(m){selectMuscle(m.dataset.mus);return}
  if(ev.target.closest("#plnAll")){SEL=new Set(ALL);update();return}
  const v=ev.target.closest("[data-view]");if(v&&viewer){viewer.turnTo(+v.dataset.view);return}
  if(ev.target.id==="plnmore"){C.V.plnMore=true;update();return}
  const l=ev.target.closest("[data-lg]");if(l){const [id,...n]=l.dataset.lg.split("|"),name=n.join("|"),k=id+name,series=id==="carga"?lastLoad:lastTime,s=series.find(x=>x.n===name);
    const on=l.getAttribute("aria-pressed")==="true";
    if(on){HIDE.add(k);HIDE.delete("+"+k)}else{HIDE.delete(k);if(s&&!defVis(series,s))HIDE.add("+"+k)}
    update()}
  if(ev.target.closest("[data-legall]")){LEGALL=!LEGALL;update()}
});
new ResizeObserver(()=>drawCharts()).observe(document.body);

// ---------- corpo 3D ----------
let THREE=null;
async function init3D(){
  const box=document.getElementById("body3d");if(!box)return;
  try{
    const canvas=document.createElement("canvas");
    if(!(canvas.getContext("webgl2")||canvas.getContext("webgl")))throw new Error("sem WebGL");
    THREE=THREE||await import("./vendor/three.module.min.js");
    if(document.getElementById("body3d")!==box)return;           // saiu da aba enquanto carregava
    viewer=makeViewer(box);
    const msg=document.getElementById("b3msg");if(msg)msg.remove();
    paintView();
  }catch(e){
    const msg=document.getElementById("b3msg");if(msg)msg.textContent="Não deu para mostrar o corpo 3D neste aparelho. Use os botões de músculo abaixo.";
  }
}
function stop(){if(viewer){viewer.dispose();viewer=null}}

function makeViewer(box){
  const T=THREE,dark=matchMedia("(prefers-color-scheme: dark)").matches;
  const tmp=document.createElement("i");tmp.style.color="var(--acc)";document.body.appendChild(tmp);
  const acc=new T.Color(getComputedStyle(tmp).color||"#e0522a");tmp.remove();
  const colSel=acc,colOff=new T.Color(dark?"#4a5a62":"#b7c2c7"),colBase=new T.Color(dark?"#2c3a41":"#8b989e");
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,50);
  const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));
  box.appendChild(R.domElement);R.domElement.style.touchAction="none";R.domElement.style.display="block";
  scene.add(new T.HemisphereLight(0xffffff,dark?0x223038:0x9aa6ab,1.15));
  const k=new T.DirectionalLight(0xffffff,1.6);k.position.set(1.5,2.5,3);scene.add(k);
  const rim=new T.DirectionalLight(0xffffff,.9);rim.position.set(-2,2,-3);scene.add(rim);
  const pivot=new T.Group();scene.add(pivot);
  const mats={sel:new T.MeshStandardMaterial({color:colSel,roughness:.55,metalness:.05}),off:new T.MeshStandardMaterial({color:colOff,roughness:.7}),base:new T.MeshStandardMaterial({color:colBase,roughness:.8})};
  const mus=[];                       // malhas selecionáveis
  const fm={};                        // material por músculo nos modos de fadiga / 7 dias
  const fmat=m=>fm[m]||(fm[m]=new T.MeshStandardMaterial({color:colOff,roughness:.55,metalness:.05}));
  const geo=new T.SphereGeometry(1,28,18);
  const ell=(m,x,y,z,rx,ry,rz,rot=0,rotY=0)=>{
    for(const s of (x===0?[1]:[1,-1])){
      const me=new T.Mesh(geo,m?mats.off:mats.base);me.position.set(x*s,y,z);me.scale.set(rx,ry,rz);me.rotation.z=rot*s;me.rotation.y=rotY*s;
      if(m){me.userData.m=m;mus.push(me)}pivot.add(me)}
  };
  const limb=(x0,y0,z0,x1,y1,z1,r0,r1)=>{
    for(const s of [1,-1]){
      const a=new T.Vector3(x0*s,y0,z0),b=new T.Vector3(x1*s,y1,z1),len=a.distanceTo(b);
      const c=new T.Mesh(new T.CylinderGeometry(r1,r0,len,20,1),mats.base);c.position.copy(a).add(b).multiplyScalar(.5);
      c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());pivot.add(c)}
  };
  // base (partes não selecionáveis)
  ell(null,0,1.71,0,.100,.122,.108);                       // cabeça
  const neck=new T.Mesh(new T.CylinderGeometry(.052,.062,.13,18),mats.base);neck.position.set(0,1.585,-.005);pivot.add(neck);
  ell(null,0,1.24,0,.185,.235,.092);                       // tronco
  ell(null,0,1.02,0,.15,.10,.09);                          // cintura
  ell(null,0,.95,0,.17,.12,.10);                           // pelve
  ell(null,.215,1.44,0,.06,.06,.06);                       // articulação do ombro
  limb(.215,1.43,0,.288,1.15,0,.05,.04);                   // braço
  limb(.288,1.15,0,.335,.90,.01,.039,.028);                // antebraço
  ell(null,.345,.84,.012,.032,.058,.024);                  // mão
  limb(.09,.92,0,.096,.50,0,.082,.055);                    // coxa
  limb(.096,.50,0,.096,.09,0,.05,.033);                    // perna
  ell(null,.096,.04,.05,.042,.032,.095);                   // pé
  // músculos
  ell("peito",.10,1.32,.074,.10,.068,.052,.1);
  ell("ombro_a",.228,1.43,.040,.052,.066,.048);
  ell("ombro_l",.272,1.43,0,.042,.07,.056);
  ell("ombro_p",.228,1.43,-.042,.052,.066,.048);
  ell("trapezio",0,1.45,-.068,.16,.11,.042);
  ell("trapezio",.07,1.535,-.015,.052,.052,.05);
  ell("dorsais",.12,1.26,-.074,.09,.16,.052,-.13);
  ell("lombar",.044,1.03,-.074,.048,.095,.044);
  ell("biceps",.255,1.30,.036,.038,.096,.036,.26);
  ell("triceps",.255,1.30,-.036,.04,.1,.038,.26);
  ell("antebraco",.312,1.03,.014,.037,.128,.034,.18);
  for(const y of [1.185,1.10,1.015])ell("abdomen",.036,y,.088,.036,.04,.03);
  ell("obliquos",.13,1.10,.03,.047,.11,.068);
  ell("gluteos",.072,.93,-.084,.08,.09,.074);
  ell("quadriceps",.094,.72,.03,.07,.2,.056);
  ell("posterior",.094,.72,-.034,.066,.19,.05);
  ell("panturrilha",.098,.31,-.034,.05,.12,.044);
  pivot.position.y=-.9;

  const state={ry:.45,rx:.08,auto:true,dist:3.9,tgt:null};
  const place=()=>{cam.position.set(0,.2,state.dist);cam.lookAt(0,.05,0)};
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;R.setSize(w,h,false);R.domElement.style.width=w+"px";R.domElement.style.height=h+"px";cam.aspect=w/h;cam.updateProjectionMatrix();place()};
  const ro=new ResizeObserver(size);ro.observe(box);size();
  let raf=0,alive=true;
  const frame=()=>{if(!alive)return;raf=requestAnimationFrame(frame);
    if(state.tgt!=null){const d=state.tgt-state.ry;state.ry+=d*.14;if(Math.abs(d)<.005){state.ry=state.tgt;state.tgt=null}}
    else if(state.auto)state.ry+=.006;
    pivot.rotation.y=state.ry;pivot.rotation.x=state.rx;R.render(scene,cam)};
  frame();
  // arraste (girar), pinça (zoom) e toque (selecionar)
  const el=R.domElement,ptrs=new Map();let moved=0,t0=0,pinch=0;
  const ray=new T.Raycaster(),v2=new T.Vector2();
  el.addEventListener("pointerdown",e=>{el.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;t0=Date.now();state.auto=false;state.tgt=null;
    if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y)}});
  el.addEventListener("pointermove",e=>{const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
    if(ptrs.size===2){const [a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)state.dist=Math.min(6,Math.max(2,state.dist*(pinch/d)));pinch=d;place();moved+=9;return}
    moved+=Math.abs(dx)+Math.abs(dy);state.ry+=dx*.011;state.rx=Math.min(.6,Math.max(-.3,state.rx+dy*.004))});
  const up=e=>{const was=ptrs.has(e.pointerId);ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=0;
    if(was&&e.type==="pointerup"&&moved<8&&Date.now()-t0<500&&!ptrs.size){
      const r=el.getBoundingClientRect();v2.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v2,cam);
      const h=ray.intersectObjects(mus,false)[0];if(h)selectMuscle(h.object.userData.m)}};
  el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up);
  el.addEventListener("wheel",e=>{e.preventDefault();state.dist=Math.min(6,Math.max(2,state.dist+e.deltaY*.003));place()},{passive:false});
  return{
    paint(sel,cm){const all=sel.size===ALL.length;
      for(const m of mus){const id=m.userData.m;
        if(!cm){m.material=(all||sel.has(id))?mats.sel:mats.off;continue}
        const mt=fmat(id),c=cm[id]?new T.Color(cm[id]):colOff.clone();
        if(!all&&!sel.has(id))c.lerp(colOff,.7);        // fora da seleção: esmaecido
        mt.color.copy(c);m.material=mt}},
    turnTo(a){state.auto=false;const base=Math.round((state.ry-a)/(2*Math.PI))*2*Math.PI;state.tgt=a+base;state.rx=.08},
    dispose(){alive=false;cancelAnimationFrame(raf);ro.disconnect();geo.dispose();Object.values(mats).forEach(m=>m.dispose());Object.values(fm).forEach(m=>m.dispose());
      pivot.traverse(o=>{if(o.geometry&&o.geometry!==geo)o.geometry.dispose()});R.dispose();R.domElement.remove()}
  };
}

window.PLN={render,stop,musOf,MUS};
})();
