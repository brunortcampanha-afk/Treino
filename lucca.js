// Treino-modelo do Lucca (A/C/B/D + corridas), montado com a conversa dele e a planilha de dezembro.
// Cargas = última sessão normal de cada treino (01 a 05/12). A semana do hotel (07/12 em diante) não conta.
(function(){
const E=(id,n,s,r,d,c,u,dica,ok,cu,alts,ref)=>{const e={id,n,s,r,d};if(u){e.c=c;e.u=u}if(ref)e.ref=ref;e.dica=dica;e.ok=ok;e.cu=cu;if(alts)e.alts=alts;return e};
const A=(n,dica,c,u)=>{const a={n,dica};if(u){a.c=c;a.u=u}return a};
const AQ=(id,pri)=>E(id,"Aquecimento",1,"5 min",0,null,null,`1 a 2 séries leves de ${pri} + mobilidade de ombro.`,["Peso leve, repetições fáceis.","10 círculos de ombro de cada lado."],["Não pule: protege o ombro nos dias de superior."]);
const PRO="Progressão dupla: ao bater o topo da faixa em todas as séries, suba 2 kg nos halteres ou 2,5 kg em barras e máquinas no treino seguinte.";

const dA={key:"seg",dia:"Segunda",nome:"Treino A — Costas e bíceps",ex:[
 AQ("la0","puxada"),
 E("la1","Barra assistida (pegada pronada)",3,"6–10",120,30,"kg de ajuda","Escápulas para baixo antes de subir, queixo passa da barra, desce controlando. Quando fechar 10 em todas, reduza a ajuda.",
  ["Ombros ativados, sem balançar o corpo.","Sobe até o queixo passar da barra."],["Se não fechar 6 limpas, aumente a ajuda ou faça negativas (desce em 3–5s)."],
  [A("Barra fixa com elástico","Mesma técnica, elástico no lugar da máquina."),A("Puxada aberta","Puxa até o queixo, cotovelos para baixo.",45,"kg")],PRO),
 E("la2","Puxada aberta",3,"8–10",90,45,"kg","Peito para cima, puxa até o queixo levando os cotovelos para baixo.",
  ["Pegada um pouco mais aberta que os ombros.","Volta devagar até alongar as costas."],["Não jogue o tronco para trás para roubar carga."],
  [A("Pull down no cabo","Braços quase retos, puxa com as costas.",45,"kg"),A("Puxada articulada","Mesma execução na máquina.",45,"kg")]),
 E("la3","Remada baixa",4,"8–10",90,45,"kg","Peito aberto, puxa com os cotovelos e segura 1s no final.",
  ["Tronco firme, quase reto.","Cotovelos rente ao corpo."],["Não balance o tronco para roubar carga."],
  [A("Remada curvada com barra","Costas retas, puxa à cintura.",30,"kg"),A("Remada cavalinho","Peito apoiado, puxa e segura 1s.",35,"kg")]),
 E("la4","Serrote (remada unilateral)",3,"10–12 cada lado",75,24,"kg","Joelho e mão no banco, puxa o cotovelo até a cintura.",
  ["Costas paralelas ao chão.","Desce alongando bem a costela."],["Não gire o tronco para subir o halter."],
  [A("Remada na máquina unilateral","Puxa com o cotovelo.",30,"kg"),A("Remada curvada com halteres","Dois halteres, costas retas.",18,"kg cada mão")]),
 E("la5","Crucifixo invertido",3,"12–15",60,45,"kg","Tronco firme, abre os braços até a linha dos ombros.",
  ["Cotovelos levemente dobrados.","Foco no ombro posterior."],["Não use impulso do corpo."],
  [A("Face pull no cabo","Puxa a corda até o rosto, cotovelos altos.",20,"kg"),A("Crucifixo invertido com halteres","Banco inclinado, abre os braços.",9,"kg cada mão")]),
 E("la6","Rosca alternada",3,"8–10",75,14,"kg cada mão","Cotovelo fixo, gira o punho ao subir, desce em 2s.",
  ["Um braço de cada vez.","Sem balançar o tronco."],["Se perder a postura, reduza a carga."],
  [A("Rosca direta com barra W","Cotovelos colados.",25,"kg"),A("Rosca no cabo","Cotovelo fixo.",25,"kg")]),
 E("la7","Rosca martelo",2,"10–12",60,10,"kg cada mão","Punho neutro, cotovelo colado ao corpo.",
  ["Desce em 2s.","Sem balanço."],["Pare 1 repetição antes da falha se o cotovelo incomodar."],
  [A("Rosca martelo na corda","No cabo baixo.",25,"kg"),A("Rosca inclinada","Banco a 45°.",10,"kg cada mão")])
]};

const dC={key:"ter",dia:"Terça",nome:"Treino C — Peito, ombro e tríceps",ex:[
 AQ("lc0","supino"),
 E("lc1","Supino reto",4,"6–8",120,25,"kg","Escápulas apertadas, desce na linha do peito, sobe forte. Carga como na planilha (barra + anilhas).",
  ["Pés firmes no chão, glúteo no banco.","Desce em 2s até o peito."],["Peça um spotter nas séries pesadas.","Cotovelos a ~45° do corpo."],
  [A("Supino reto com halteres","Mesmo movimento, maior amplitude.",20,"kg cada mão"),A("Chest press na máquina","Desce controlado.",41,"kg")],PRO),
 E("lc2","Paralela assistida",3,"8–12",90,25,"kg de ajuda","Desce até ~90° no cotovelo, sobe sem balançar. Quando fechar 12 em todas, reduza a ajuda.",
  ["Tronco levemente inclinado para o peito.","Ombros longe das orelhas."],["Não desça mais fundo se incomodar a frente do ombro."],
  [A("Mergulho no banco","Mãos no banco, desce até 90°."),A("Crucifixo na máquina","Foco no peito.",50,"kg")]),
 E("lc3","Supino inclinado com halteres",3,"8–10",90,22,"kg cada mão","Banco a 30°, desce controlado até a linha do peito.",
  ["Escápulas apertadas.","Cotovelos a 45°."],["Não bata os halteres no topo."],
  [A("Supino inclinado na máquina","Mesma execução.",41,"kg"),A("Supino inclinado com barra","Smith ou barra livre.",25,"kg")]),
 E("lc4","Desenvolvimento com halteres",3,"8–10",90,16,"kg cada mão","Sobe sem travar o cotovelo, desce até a altura das orelhas.",
  ["Abdômen firme.","Lombar sem arquear."],["Se a lombar arquear, encoste o banco a 80°."],
  [A("Desenvolvimento na máquina","Mesma execução.",30,"kg"),A("Desenvolvimento Arnold","Gira o punho na subida.",14,"kg cada mão")]),
 E("lc5","Elevação lateral",4,"12–15",60,9,"kg cada mão","Prioridade do ombro: sobe até a altura do ombro, desce em 2s.",
  ["Punho na altura do cotovelo.","Sem balançar o corpo."],["Se o trapézio assumir, reduza a carga."],
  [A("Elevação lateral na polia","Um braço por vez.",5,"kg"),A("Elevação lateral na máquina","Mesma execução.",30,"kg")]),
 E("lc6","Tríceps testa",3,"8–10",75,35,"kg","Cotovelos fechados, desce até a testa, sobe estendendo.",
  ["Só o antebraço se move.","Desce em 2s."],["Se incomodar o cotovelo, troque pelo francês."],
  [A("Tríceps francês com halter","Dois halteres ou um com as duas mãos.",14,"kg"),A("Tríceps na polia","Barra reta.",35,"kg")]),
 E("lc7","Tríceps corda",3,"10–12",60,40,"kg","Cotovelos colados, abre a corda no final.",
  ["Postura firme, sem inclinar demais.","Segura 1s embaixo."],["Não use o corpo para empurrar."],
  [A("Tríceps unilateral na polia","Um braço por vez.",15,"kg"),A("Flexão fechada","Mãos juntas, corpo reto.")]),
 E("lc8","Flexão",2,"até perto da falha",60,null,null,"Corpo reto, peito quase toca o chão.",
  ["Abdômen e glúteo contraídos."],["Se o quadril cair, apoie as mãos no banco."],
  [A("Flexão inclinada","Mãos no banco.")])
]};

const dQua={key:"qua",dia:"Quarta",nome:"Corrida leve",ex:[
 E("lq1","Corrida leve",1,"25–30 min",0,null,null,"Ritmo em que dá para conversar. Fica um dia antes do treino de perna: mantenha realmente leve.",
  ["Passos curtos, respiração tranquila.","Hidrate-se."],["Se as pernas estiverem muito doloridas, troque por caminhada ou bicicleta leve."],
  [A("Caminhada rápida","30 min."),A("Bicicleta leve","30 min.")])
]};

const dB={key:"qui",dia:"Quinta",nome:"Treino B — Perna",ex:[
 E("lb0","Aquecimento",1,"6 min",0,null,null,"Bike leve 4 min + 10 agachamentos sem peso e mobilidade de quadril e tornozelo.",
  ["Aumente o ritmo aos poucos."],["Não comece o agachamento a frio."]),
 E("lb1","Agachamento livre",3,"6–8",120,25,"kg","Pés na largura do ombro, desce até a coxa paralela, joelho acompanha a ponta do pé. Carga como na planilha (barra + anilhas).",
  ["Peito aberto, abdômen firme.","Peso no meio do pé."],["Lombar neutra.","Se a carga estiver sendo só a barra, há folga para subir aos poucos."],
  [A("Agachamento no smith","Pés um pouco à frente.",40,"kg"),A("Hack squat","Desce até 90°.",40,"kg")],PRO),
 E("lb2","Leg press",3,"8–10",90,60,"kg","Desce até 90° no joelho, lombar colada no encosto.",
  ["Pés na largura do ombro.","Não trave o joelho em cima."],["Não tire o quadril do banco."],
  [A("Agachamento goblet","Halter junto ao peito.",20,"kg"),A("Afundo com halteres","Passo à frente.",12,"kg cada mão")]),
 E("lb3","Stiff",3,"8–10",120,16,"kg cada mão","Quadril para trás, coluna reta, sente alongar atrás da coxa.",
  ["Halteres rente às pernas.","Joelho levemente dobrado."],["Se a lombar arredondar, reduza a carga."],
  [A("Terra romeno com barra","Mesma técnica.",30,"kg"),A("Flexora deitada","Sobe forte, desce em 2s.",45,"kg")]),
 E("lb4","Cadeira flexora",3,"10–12",75,75,"kg","Sobe forte, desce em 2s.",
  ["Quadril colado no banco."],["Sem balanço."],
  [A("Mesa flexora","Mesma execução.",45,"kg"),A("Flexão nórdica assistida","Desce devagar segurando em algo.")]),
 E("lb5","Cadeira extensora unilateral",2,"10–12",60,20,"kg","Sobe sem impulso, segura 1s em cima.",
  ["Uma perna de cada vez."],["Não trave o joelho com violência."],
  [A("Extensora bilateral","Mesma execução.",40,"kg"),A("Agachamento búlgaro","Pé de trás no banco.",10,"kg cada mão")]),
 E("lb6","Panturrilha em pé",4,"12–15",60,40,"kg","Sobe na ponta dos pés, segura 1s, desce alongando.",
  ["Amplitude completa."],["Sem quicar."],
  [A("Panturrilha sentado","Mesma execução.",30,"kg"),A("Panturrilha no leg press","Pontas dos pés na plataforma.",60,"kg")])
]};

const dD={key:"sab",dia:"Sábado",nome:"Treino D — Superior C (ombro, costas, braços e abdômen)",ex:[
 AQ("ld0","supino inclinado"),
 E("ld1","Supino inclinado com halteres",3,"10–12",90,20,"kg cada mão","Banco a 30°, desce controlado.",
  ["Escápulas apertadas.","Cotovelos a 45°."],["Não bata os halteres."],
  [A("Supino inclinado na máquina","Mesma execução.",41,"kg"),A("Flexão com pés elevados","Corpo reto.")],PRO),
 E("ld2","Chin-up (pegada supinada)",3,"5–8",120,null,null,"Palma para você, sobe até o queixo passar da barra, desce controlando. Se não fechar 5, use assistência ou negativas.",
  ["Ombros ativados antes de subir.","Sem balançar."],["Quando passar de 12 em todas, adicione carga (cinto ou halter entre os pés)."],
  [A("Chin-up assistida","Com ajuda da máquina.",25,"kg de ajuda"),A("Puxada supinada","Mesma pegada no cabo.",45,"kg")]),
 E("ld3","Elevação lateral na polia",4,"12–20",45,10,"kg","Prioridade do ombro. Faça em sequência com o crucifixo invertido, descansando 45–60s.",
  ["Um braço por vez.","Cotovelo levemente dobrado."],["Sem impulso."],
  [A("Elevação lateral com halteres","Sobe até o ombro.",9,"kg cada mão"),A("Elevação lateral na máquina","Mesma execução.",30,"kg")]),
 E("ld4","Crucifixo invertido",3,"12–15",45,45,"kg","Abre até a linha dos ombros, cotovelos levemente dobrados.",
  ["Tronco firme."],["Sem balanço."],
  [A("Face pull no cabo","Puxa até o rosto.",20,"kg"),A("Crucifixo invertido com halteres","Banco inclinado.",9,"kg cada mão")]),
 E("ld5","Rosca Scott",3,"10–12",60,25,"kg","Braço apoiado, desce até quase estender, sobe sem balançar. Em sequência com a rosca inclinada.",
  ["Controle na descida."],["Não estenda totalmente no fundo."],
  [A("Rosca direta com barra W","Cotovelos colados.",25,"kg"),A("Rosca concentrada","Cotovelo na coxa.",10,"kg")]),
 E("ld6","Rosca inclinada",2,"10–12",60,10,"kg cada mão","Banco a 45°, braços para trás, sobe sem mexer o cotovelo.",
  ["Alongamento completo."],["Reduza a carga se o ombro incomodar."],
  [A("Rosca alternada","Em pé.",12,"kg cada mão"),A("Rosca no cabo","Cotovelo fixo.",20,"kg")]),
 E("ld7","Tríceps francês",2,"10–12",60,30,"kg","Na polia ou com halter, cotovelos apontando para cima. Em sequência com a flexão fechada.",
  ["Só o antebraço se move."],["Se incomodar o cotovelo, use a polia unilateral."],
  [A("Tríceps unilateral na polia","Um braço por vez.",15,"kg"),A("Tríceps testa","Mesma técnica.",35,"kg")]),
 E("ld8","Flexão fechada",2,"até perto da falha",60,null,null,"Mãos juntas, corpo reto, cotovelos rente ao corpo.",
  ["Abdômen firme."],["Se o quadril cair, apoie as mãos no banco."],
  [A("Mergulho no banco","Mãos no banco.")]),
 E("ld9","Abdominal na polia ou elevação de pernas",3,"12–15",45,null,null,"Contraia o abdômen sem puxar com o quadril. Depois: prancha 3×30–45s.",
  ["Coluna arredondada na polia, sem usar os braços."],["Não balance as pernas."],
  [A("Elevação de pernas na barra","Controle na descida."),A("Prancha","3×30–45s.")])
]};

const dDom={key:"dom",dia:"Domingo",nome:"Corrida leve",ex:[
 E("ldm1","Corrida leve",1,"30 min",0,null,null,"Ritmo confortável, em que dá para conversar. Se quiser, uma vez por semana troque por tiros curtos (6 × 1 min forte com 2 min leve).",
  ["Pernas já recuperadas do treino de quinta.","Hidrate-se."],["Se sentir dor, caminhe."],
  [A("Caminhada rápida","30–40 min."),A("Bicicleta","30 min.")])
]};

window.TEMPLATES.lucca={versao:1,blocos:{},days:[dA,dC,dQua,dB,dD,dDom]};
})();

// Importação única da planilha "treinos_dezembro_2026" (01 a 07/12). Entra no histórico do Lucca no primeiro acesso depois desta versão.
// cs = carga de cada série; r = repetições feitas (null quando a planilha só tinha a faixa-meta); a semana do hotel não conta na evolução.
(function(){
const X=(n,u,s,m,r,cs)=>{const v=cs&&cs.length?Math.max(...cs):null;const it={n,v,u:v==null?null:u,s,m,r:r||null,tm:0};if(cs&&new Set(cs).size>1)it.cs=cs;return it};
const D=(dia,key,nome,sem,hotel,ex)=>({t:new Date(dia+"T19:00:00-03:00").getTime(),dia:key,nome,semana:sem,hotel:!!hotel,ex});
const A="Treino A — Costas e bíceps",C="Treino C — Peito, ombro e tríceps",B="Treino B — Perna",DD="Treino D — Superior C (ombro, costas, braços e abdômen)";
window.LUCCA_IMPORT=[
 D("2026-12-01","ter",B,1,0,[
  X("Agachamento livre","kg",3,"3×8–12",null,[20,25,25]),X("Leg press","kg",3,"3×8",null,[60,60,60]),X("Stiff","kg cada mão",3,"3×10–12",null,[14,14,16]),
  X("Cadeira flexora","kg",3,"3×10–12",null,[75,75,75]),X("Cadeira extensora unilateral","kg",2,"2×10",null,[20,20]),X("Panturrilha em pé","kg",4,"4×15",null,[40,40,40,40])]),
 D("2026-12-02","qua",A,1,0,[
  X("Barra assistida","kg de ajuda",3,"3×6–10",[8,5,7],[35,30,30]),X("Puxada aberta","kg",3,"3×8–10",[10,9,8],[40,45,45]),X("Remada baixa","kg",4,"4×8–10",[10,10,8,8],[40,45,45,45]),
  X("Serrote","kg",3,"3×10–12",[10,12,10],[24,24,24]),X("Crucifixo invertido","kg",3,"3×12–15",[12,15,10],[37.5,37.5,45]),X("Rosca alternada","kg cada mão",3,"3×8–10",[10,12,8],[12,12,14]),X("Rosca martelo","kg cada mão",2,"2×10–12",[12,10],[10,10])]),
 D("2026-12-03","qui",C,1,0,[
  X("Supino reto","kg",4,"4×6–8",[10,9,6,6],[20,22.5,25,25]),X("Paralela assistida","kg de ajuda",3,"3×8–12",[10,8,8],[35,25,25]),X("Supino inclinado com halteres","kg cada mão",3,"3×8–10",[10,10,8],[20,20,22]),
  X("Desenvolvimento com halteres","kg cada mão",3,"3×8–10",[7,7,7],[16,16,16]),X("Elevação lateral","kg cada mão",4,"4×12–15",[14,11,11,10],[9,9,9,9]),X("Tríceps testa","kg",3,"3×8–10",[10,9,8],[35,35,35]),
  X("Tríceps corda","kg",2,"2×10–12",[8,7],[40,40]),X("Flexão","kg",2,"2×até perto da falha",[8,6],null)]),
 D("2026-12-05","sab",DD,1,0,[
  X("Supino inclinado com halteres","kg cada mão",3,"3×10–12",[8,10,9],[20,20,20]),X("Chin-up (pegada supinada)","kg",3,"3×5–8",[7,4,7],null),X("Elevação lateral na polia","kg",4,"4×12–20",[18,18,11,8],[5,5,10,10]),
  X("Crucifixo invertido","kg",3,"3×12–15",[15,12,14],[37.5,45,45]),X("Rosca Scott","kg",3,"3×10–12",[14,12,10],[20,25,25]),X("Rosca inclinada","kg cada mão",2,"2×10–12",[10,10],[10,10]),
  X("Tríceps francês","kg",2,"2×10–12",[12,7],[30,35]),X("Flexão fechada","kg",2,"2×até perto da falha",[10,8],null)]),
 D("2026-12-07","seg",A+" (adaptado, hotel)",2,1,[
  X("Barra fixa","kg",3,"3×6–10",[5,4,4],null),X("Puxada aberta","kg",4,"4×8–10",[10,8,10,8],[45,45,45,45]),X("Remada baixa","kg",3,"3×8–10",[12,12,10],[30,40,40]),
  X("Serrote","kg",3,"3×10–12",[12,10,10],[22,22,22]),X("Crucifixo invertido","kg",3,"3×12–15",[12,12,12],null),X("Rosca alternada","kg cada mão",3,"3×8–10",[10,9,7],[14,14,14])])
];
})();
