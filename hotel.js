// Treinos temporários da viagem (academia de hotel, mais simples). Viram abas extras "Hotel Ter" e "Hotel Qui".
// Para apagar: Perfil › Editar treino › aba do hotel › "Excluir este dia" (depois salve).
(function(){
const E=(id,n,s,r,d,c,u,dica,ok,cu,alts,ref)=>{const e={id,n,s,r,d};if(u){e.c=c;e.u=u}if(ref)e.ref=ref;e.dica=dica;e.ok=ok;e.cu=cu;if(alts)e.alts=alts;return e};
const A=(n,dica,c,u)=>{const a={n,dica};if(u){a.c=c;a.u=u}return a};
const HP="Academia de hotel costuma ter halteres só até um certo peso: se a carga ficar leve, suba as repetições (até 15) e desça em 3s.";

const terca={key:"hotel-ter",extra:"ter",ate:"2026-12-11",tab:"🏨 Ter",dia:"Terça · hotel",nome:"Hotel A — Superior + core",ex:[
 E("h1-0","Aquecimento",1,"6 min",0,null,null,"Esteira ou bike leve 4 min + mobilidade de ombro e quadril. Termine com 10 agachamentos sem peso e 10 flexões inclinadas.",
  ["Comece leve e aumente o ritmo aos poucos.","10 círculos de ombro e 10 de quadril de cada lado."],["Não pule: é o que protege o ombro no supino e na remada."]),
 E("h1-1","Supino reto com halteres",4,"8–10",90,20,"kg cada mão","Banco reto, desce em 2s até a linha do peito, sobe forte.",
  ["Escápulas apertadas no banco e pés firmes no chão.","Cotovelos a uns 45° do corpo, sem bater um halter no outro."],["Cotovelo aberto a 90° sobrecarrega o ombro.","Ao terminar, apoie os halteres nas coxas antes de soltar."],
  [A("Flexão de braço","Corpo reto, peito quase encosta no chão. Se ficar fácil, pés elevados no banco."),A("Supino na máquina (chest press)","Desce controlado, sobe forte.",41,"kg"),A("Supino inclinado com halteres","Banco a 30°, mesma pegada do reto.",16,"kg cada mão")],HP),
 E("h1-2","Remada unilateral com halter",4,"10 cada lado",75,17,"kg","Joelho e mão no banco, costas retas, puxa o cotovelo até a cintura e segura 1s.",
  ["Tronco firme e paralelo ao chão.","Puxa com o cotovelo, não com o braço."],["Não gire o tronco para subir o halter.","Ombros longe das orelhas."],
  [A("Remada curvada com halteres","Quadril para trás, costas retas, puxa os dois halteres à cintura.",14,"kg cada mão"),A("Remada baixa no cabo","Peito aberto, cotovelos rente ao corpo, segura 1s.",50,"kg"),A("Remada invertida na barra do smith","Barra na altura da cintura, corpo reto, puxa o peito até a barra.")]),
 E("h1-3","Desenvolvimento com halteres sentado",3,"10",90,12,"kg cada mão","Encosto a 80–90°, sobe sem travar o cotovelo em cima.",
  ["Abdômen firme, lombar apoiada.","Desce até a altura das orelhas."],["Não arqueie a lombar para empurrar.","Se o ombro incomodar, use o encosto a 75°."],
  [A("Desenvolvimento na máquina","Costas no encosto, empurra sem travar.",30,"kg"),A("Elevação lateral com halteres","Sobe até a altura do ombro, cotovelo levemente dobrado.",6,"kg cada mão"),A("Flexão pike","Quadril alto em V, desce a cabeça entre as mãos.")]),
 E("h1-4","Puxada frontal aberta",3,"10",90,55,"kg","Puxa até o queixo levando os cotovelos para baixo.",
  ["Peito para cima, pegada um pouco mais aberta que os ombros.","Volta devagar até alongar as costas."],["Não jogue o tronco para trás para roubar carga."],
  [A("Remada curvada com halteres","Sem puxador: costas retas, puxa à cintura.",14,"kg cada mão"),A("Pullover com halter","Deitado no banco, braços quase retos, leva o halter atrás da cabeça e volta.",14,"kg"),A("Pendurar na barra","Se tiver barra fixa: segure o máximo de tempo, registre em Evolução.")]),
 E("h1-5","Rosca martelo",3,"12",60,11,"kg cada mão","Cotovelo colado ao corpo, sobe sem balançar.",
  ["Punho neutro (palma para dentro).","Desce em 2s."],["Não balance o tronco."],
  [A("Rosca direta com halteres","Palma para cima, cotovelo fixo.",10,"kg cada mão"),A("Rosca no cabo","Cotovelo fixo na lateral do corpo.",20,"kg"),A("Rosca concentrada","Cotovelo apoiado na coxa.",10,"kg")]),
 E("h1-6","Tríceps francês com halter",3,"12",60,12,"kg","Um halter com as duas mãos, cotovelos apontando para cima, desce atrás da cabeça.",
  ["Cotovelos fechados, só o antebraço se move.","Sobe estendendo sem travar."],["Se incomodar o cotovelo, troque por tríceps corda ou mergulho no banco."],
  [A("Tríceps corda no pulley","Cotovelos colados, abre a corda no final.",21,"kg"),A("Mergulho no banco","Mãos no banco, desce até 90° no cotovelo."),A("Tríceps testa com halteres","Deitado, desce até a testa.",8,"kg cada mão")]),
 E("h1-7","Prancha",3,"40s",45,null,null,"Cotovelos sob os ombros, corpo reto, abdômen e glúteo contraídos.",
  ["Olhar para o chão, pescoço neutro.","Respire normalmente."],["Se a lombar cair, encerre a série: qualidade vale mais que tempo."],
  [A("Prancha lateral","30s cada lado, quadril alto."),A("Dead bug","Braço e perna opostos descem devagar, lombar colada no chão."),A("Elevação de pernas deitado","Lombar colada no chão, desce devagar.")]),
 E("h1-8","Cardio: caminhada inclinada",1,"25 min",0,null,null,"Esteira em inclinação de 6–10% e velocidade de caminhada forte (conversa curta, mas possível). Sem esteira: bike ou elíptico no mesmo esforço.",
  ["Ritmo constante, sem segurar no corrimão.","Beba água."],["Se faltar tempo, faça 15 min: é melhor que pular."],
  [A("Bike","Ritmo moderado, 25 min."),A("Elíptico","Ritmo moderado, 25 min."),A("Escada (stepper)","Ritmo moderado, 20 min.")])
]};

const quinta={key:"hotel-qui",extra:"qui",ate:"2026-12-11",tab:"🏨 Qui",dia:"Quinta · hotel",nome:"Hotel B — Corpo todo leve + wake",ex:[
 E("h2-0","Aquecimento",1,"6 min",0,null,null,"Esteira ou bike leve 4 min + mobilidade de quadril e ombro. 10 agachamentos sem peso.",
  ["Comece leve e aumente o ritmo aos poucos.","Círculos de tornozelo, quadril e ombro, 10 de cada."],["Amanhã tem Força B: hoje o objetivo é soltar o corpo, não chegar na falha."]),
 E("h2-1","Agachamento goblet com halter",3,"12",75,20,"kg","Halter junto ao peito, tronco ereto, desce até a coxa ficar paralela.",
  ["Pés na largura do ombro, joelho acompanha a ponta do pé.","Peso no meio do pé."],["Deixe 3 repetições de sobra: amanhã tem perna pesada.","Lombar neutra no fundo."],
  [A("Agachamento no smith","Pés um pouco à frente da barra, coxa paralela.",40,"kg"),A("Leg press","Desce até 90° no joelho, lombar colada.",70,"kg"),A("Agachamento no banco (box squat)","Senta no banco e levanta sem impulso.")],HP),
 E("h2-2","Remada com halteres apoiado no banco inclinado",3,"12",75,14,"kg cada mão","Banco a 30–45°, peito apoiado, puxa os cotovelos para trás e segura 1s.",
  ["Peito apoiado tira a lombar do esforço.","Aperta as escápulas no final."],["Não eleve os ombros em direção às orelhas."],
  [A("Remada curvada com halteres","Costas retas, puxa à cintura.",14,"kg cada mão"),A("Remada baixa no cabo","Cotovelos rente ao corpo.",50,"kg"),A("Remada unilateral com halter","Joelho e mão no banco.",17,"kg")]),
 E("h2-3","Flexão de braço",3,"10–15",75,null,null,"Corpo reto, desce até o peito quase tocar o chão. Se não fechar 10, apoie as mãos no banco.",
  ["Abdômen e glúteo contraídos.","Cotovelos a 45° do corpo."],["Quadril não pode cair: se cair, apoie as mãos no banco."],
  [A("Flexão inclinada (mãos no banco)","Mais fácil: mãos no banco, corpo reto."),A("Supino com halteres","Desce em 2s, sobe forte.",18,"kg cada mão"),A("Chest press na máquina","Desce controlado.",41,"kg")]),
 E("h2-4","Elevação de quadril com halter (ponte)",3,"12",60,20,"kg","Costas apoiadas no banco ou deitado no chão, halter no quadril, sobe contraindo o glúteo e segura 1s.",
  ["Queixo no peito, costelas fechadas.","Joelhos a 90° em cima."],["Não force a lombar para subir mais: o movimento é do glúteo."],
  [A("Ponte no chão sem carga","12–15 repetições, segura 2s em cima."),A("Stiff com halteres leve","Quadril para trás, coluna reta, sem ir à falha.",12,"kg cada mão"),A("Flexora deitada","Sobe forte, desce em 2s.",45,"kg")]),
 E("h2-5","Elevação lateral",3,"15",45,6,"kg cada mão","Sobe até a altura do ombro, cotovelo levemente dobrado, desce em 2s.",
  ["Punho na altura do cotovelo.","Sem balançar o corpo."],["Se o trapézio assumir, reduza a carga."],
  [A("Face pull no cabo","Puxa a corda até o rosto, cotovelos altos.",10,"kg"),A("Crucifixo invertido com halteres","Tronco inclinado, abre os braços.",5,"kg cada mão"),A("Elevação lateral no cabo","Um braço por vez.",5,"kg")]),
 E("h2-6","Farmer walk no corredor",3,"30–40 m",60,20,"kg cada mão","Dois halteres pesados, ombros para trás, passos curtos e firmes. Treina a pegada, que é o que segura você no cabo do wake.",
  ["Postura alta, abdômen firme.","Aperte os halteres como se fosse esmagá-los."],["Solte a carga se a pegada falhar: não deixe cair no pé."],
  [A("Segurar halteres parado","Segure os halteres ao lado do corpo pelo máximo de tempo (até 40s).",20,"kg cada mão"),A("Pendurar na barra","Se tiver barra fixa: máximo de tempo, registre em Evolução."),A("Caminhada com anilha no peito","Segure uma anilha junto ao peito.",10,"kg")]),
 E("h2-7","Prancha lateral",3,"30s cada lado",45,null,null,"Cotovelo sob o ombro, quadril alto, corpo em linha reta.",
  ["Respire normalmente.","Olhar à frente."],["Se o quadril cair, encerre a série."],
  [A("Pallof press no cabo","Isométrico 20s cada lado.",10,"kg"),A("Prancha com toque no ombro","Quadril parado, alterna a mão."),A("Dead bug","Lombar colada no chão.")]),
 E("h2-8","Cardio: contínuo moderado",1,"20 min",0,null,null,"Bike, elíptico ou esteira em esforço moderado (conversa possível). Nada de tiros hoje: amanhã tem HIIT na esteira.",
  ["Ritmo constante.","Beba água."],["Se o tempo apertar, faça 15 min."],
  [A("Esteira","Caminhada forte com inclinação 4–6%, 20 min."),A("Elíptico","20 min em ritmo moderado."),A("Bike","20 min em ritmo moderado.")])
]};

window.TEMPLATES.bruno.extras=[terca,quinta];
window.TEMPLATES.bruno.versao=3;
})();
