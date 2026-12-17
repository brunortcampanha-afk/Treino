// Treinos-modelo. O app copia o modelo para o banco no primeiro acesso de cada pessoa.
window.TEMPLATES={
 "bruno": {
  "versao": 2,
  "blocos": {
   "Bloco de resistência": "Cada exercício: 5 séries de 40s, 30s de descanso. Termine as 5 séries antes de passar ao próximo. Use carga em que aguente os 40s inteiros: o objetivo é resistência, como segurar o cabo no wake."
  },
  "days": [
   {
    "key": "seg",
    "dia": "Segunda",
    "nome": "Força A",
    "ex": [
     {
      "id": "s0",
      "n": "Aquecimento",
      "s": 1,
      "r": "8 min",
      "d": 0,
      "dica": "Bike leve + mobilidade de quadril e ombro. Termine com 10 agachamentos sem peso e 10 rotações de ombro.",
      "ok": [
       "Comece bem leve e aumente o ritmo aos poucos.",
       "Mobilidade: círculos de quadril, ombro e tornozelo, 10 de cada."
      ],
      "cu": [
       "Não pule: articulação fria é a maior causa de lesão em quem treina cedo.",
       "Se algo estalar com dor, avise antes de colocar carga."
      ]
     },
     {
      "id": "s1",
      "n": "Agachamento no smith",
      "s": 4,
      "r": "6–8",
      "d": 120,
      "c": null,
      "u": "kg",
      "ref": "Referência: hack squat 40 kg. Na semana 1, ache a carga que deixa 2 reps de sobra.",
      "dica": "Coxa no mínimo paralela, joelho acompanha a ponta do pé.",
      "ok": [
       "Pés na largura do ombro, um pouco à frente da barra.",
       "Desce até a coxa ficar paralela ao chão, peso no meio do pé.",
       "Sobe empurrando o chão, soltando o ar."
      ],
      "cu": [
       "Joelho não pode entrar para dentro: empurre-o na direção da ponta do pé.",
       "Lombar neutra: se o quadril \"enrolar\" no fundo, pare um pouco antes."
      ],
      "alts": [
       {
        "n": "Hack squat",
        "dica": "Pés na largura do ombro, desce até a coxa paralela.",
        "c": 40,
        "u": "kg"
       },
       {
        "n": "Agachamento goblet com halter",
        "dica": "Halter junto ao peito, tronco ereto, desce fundo.",
        "c": 20,
        "u": "kg"
       },
       {
        "n": "Leg press",
        "dica": "Desce até 90° no joelho, lombar colada no encosto.",
        "c": 90,
        "u": "kg"
       }
      ]
     },
     {
      "id": "s2",
      "n": "Remada baixa com triângulo",
      "s": 4,
      "r": "6–8",
      "d": 120,
      "c": 60,
      "u": "kg",
      "dica": "Peito aberto, puxe com o cotovelo e segure 1s no final. É o movimento de segurar o cabo do wake.",
      "ok": [
       "Peito aberto e tronco firme, quase reto.",
       "Puxe com os cotovelos rente ao corpo até o triângulo encostar na barriga.",
       "Segure 1s e volte devagar, sentindo alongar as costas."
      ],
      "cu": [
       "Não balance o tronco para frente e para trás para roubar carga.",
       "Ombros longe das orelhas o tempo todo."
      ],
      "alts": [
       {
        "n": "Remada cavalinho",
        "dica": "Peito apoiado, puxe com os cotovelos e segure 1s.",
        "c": 35,
        "u": "kg"
       },
       {
        "n": "Remada na máquina",
        "dica": "Puxe com os cotovelos, peito aberto, segure 1s.",
        "c": 50,
        "u": "kg"
       },
       {
        "n": "Remada unilateral com halter",
        "dica": "Joelho e mão no banco, puxe até a cintura.",
        "c": 17,
        "u": "kg"
       }
      ]
     },
     {
      "id": "s3",
      "n": "Supino reto com halteres",
      "s": 4,
      "r": "8",
      "d": 90,
      "c": 20,
      "u": "kg cada mão",
      "dica": "Desce controlado em 2s, sobe forte.",
      "ok": [
       "Escápulas apertadas contra o banco, pés firmes no chão.",
       "Desce os halteres em 2s até a linha do peito, cotovelos a uns 45° do corpo.",
       "Sobe forte, sem bater um halter no outro."
      ],
      "cu": [
       "Cotovelo aberto a 90° sobrecarrega o ombro.",
       "Para terminar, apoie os halteres nas coxas antes de sentar: não solte para os lados."
      ],
      "alts": [
       {
        "n": "Supino na máquina (chest press)",
        "dica": "Desce controlado, sobe forte.",
        "c": 41,
        "u": "kg"
       },
       {
        "n": "Supino reto com barra",
        "dica": "Barra na linha do peito, desce em 2s.",
        "c": 30,
        "u": "kg"
       },
       {
        "n": "Flexão de braço",
        "dica": "Corpo reto, peito quase encosta no chão."
       }
      ]
     },
     {
      "id": "s4",
      "n": "Terra romeno com barra",
      "s": 3,
      "r": "8",
      "d": 120,
      "c": null,
      "u": "kg",
      "ref": "Comece leve e suba conforme a técnica permitir.",
      "dica": "Joelho levemente dobrado, quadril para trás, coluna reta, barra rente à perna.",
      "ok": [
       "Barra rente às coxas o tempo todo, joelhos levemente dobrados.",
       "O movimento é do quadril: empurre o bumbum para trás até sentir alongar atrás da coxa.",
       "Sobe contraindo o glúteo."
      ],
      "cu": [
       "Coluna reta sempre: se a lombar arredondar, a carga está alta ou desceu demais.",
       "Comece leve (barra + pouco peso) até dominar a técnica."
      ],
      "alts": [
       {
        "n": "Stiff com halteres",
        "dica": "Quadril para trás, coluna reta.",
        "c": 15,
        "u": "kg cada mão"
       },
       {
        "n": "Flexora deitada",
        "dica": "Sobe forte, desce em 2s.",
        "c": 45,
        "u": "kg"
       },
       {
        "n": "Back extension com anilha",
        "dica": "Anilha no peito, sobe até ficar reto.",
        "c": 10,
        "u": "kg"
       }
      ]
     },
     {
      "id": "s5",
      "n": "Puxada frontal aberta",
      "s": 3,
      "r": "10",
      "d": 90,
      "c": 55,
      "u": "kg",
      "dica": "Puxe até o queixo, sem jogar o tronco para trás.",
      "ok": [
       "Peito para cima, pegada um pouco mais aberta que os ombros.",
       "Puxe a barra até o queixo levando os cotovelos para baixo.",
       "Volta controlada até esticar os braços."
      ],
      "cu": [
       "Nunca puxe atrás da nuca.",
       "Não jogue o tronco para trás para ajudar."
      ],
      "alts": [
       {
        "n": "Puxada na máquina (lat pulldown)",
        "dica": "Puxe até o queixo, sem jogar o tronco.",
        "c": 59,
        "u": "kg"
       },
       {
        "n": "Puxada com pegada neutra",
        "dica": "Pegada de palmas viradas uma para a outra, puxe até o peito.",
        "c": 55,
        "u": "kg"
       },
       {
        "n": "Barra fixa no graviton",
        "dica": "Peso de ajuda: quanto menor, mais difícil.",
        "c": 45,
        "u": "kg"
       }
      ]
     },
     {
      "id": "s6",
      "n": "Farmer walk",
      "s": 3,
      "r": "30–40 m",
      "d": 60,
      "c": 22,
      "u": "kg cada mão",
      "dica": "Ande com halteres pesados, ombros para trás, abdômen firme. Treina a pegada que cansa no wake.",
      "ok": [
       "Halteres pesados, ombros para trás, abdômen firme.",
       "Passos curtos e firmes, olhar para frente."
      ],
      "cu": [
       "Não deixe os ombros caírem para frente.",
       "Para soltar, agache com a coluna reta: não largue o peso no chão."
      ],
      "alts": [
       {
        "n": "Segurar halteres pesados parado",
        "dica": "Em pé, segure 30–40s com ombros para trás.",
        "c": 24,
        "u": "kg cada mão"
       },
       {
        "n": "Encolhimento com halteres",
        "dica": "Sobe os ombros, segura 1s em cima.",
        "c": 22,
        "u": "kg cada mão"
       }
      ]
     },
     {
      "id": "s7",
      "n": "Pallof press no cabo",
      "s": 3,
      "r": "12 cada lado",
      "d": 45,
      "c": 10,
      "u": "kg",
      "dica": "De lado para o cabo, empurre as mãos à frente sem deixar o tronco girar.",
      "ok": [
       "Pés na largura do quadril, de lado para o cabo.",
       "Mãos no peito, empurre à frente e segure 1–2s sem o tronco girar."
      ],
      "cu": [
       "Carga leve: se o tronco gira, está pesado.",
       "Não prenda a respiração."
      ],
      "alts": [
       {
        "n": "Pallof press com elástico",
        "dica": "Mesmo movimento, preso no elástico."
       },
       {
        "n": "Prancha com toque no ombro",
        "dica": "Toque o ombro oposto sem deixar o quadril girar."
       }
      ]
     },
     {
      "id": "s8",
      "n": "HIIT na bike",
      "s": 1,
      "r": "10 × (30s forte + 60s leve)",
      "d": 0,
      "dica": "Forte = não conseguiria falar. Leve = recupera o fôlego. 15 min no total.",
      "ok": [
       "Forte é forte de verdade: não daria para conversar.",
       "No leve, recupere o fôlego por completo antes do próximo tiro."
      ],
      "cu": [
       "Na esteira, não segure no corrimão nem pule para fora com ela rodando.",
       "Tontura, dor no peito ou falta de ar fora do normal: pare na hora."
      ],
      "alts": [
       {
        "n": "Elíptico",
        "dica": "Mesmo esquema de tempo e intensidade."
       },
       {
        "n": "Esteira com inclinação",
        "dica": "Mesmo esquema de tempo e intensidade."
       },
       {
        "n": "Remo ergométrico",
        "dica": "Mesmo esquema de tempo e intensidade."
       }
      ]
     }
    ]
   },
   {
    "key": "ter",
    "dia": "Terça",
    "nome": "Pilates",
    "ex": [
     {
      "id": "pil-ter",
      "n": "Aula de pilates",
      "s": 1,
      "r": "50 min",
      "d": 0,
      "dica": "Aula com a professora, cerca de 50 min. Avise sobre o treino da véspera e do dia seguinte para ela ajustar a intensidade.",
      "ok": [
       "Foque na respiração e no controle do centro (core): ajuda direto na estabilidade em cima da prancha.",
       "Aproveite para trabalhar mobilidade de quadril, ombro e coluna torácica."
      ],
      "cu": [
       "Se a lombar ou o ombro estiverem cansados da musculação, peça para a professora adaptar.",
       "Não force amplitude além do confortável."
      ]
     }
    ]
   },
   {
    "key": "qua",
    "dia": "Quarta",
    "nome": "Resistência Wake",
    "ex": [
     {
      "id": "q0",
      "n": "Aquecimento",
      "s": 1,
      "r": "8 min",
      "d": 0,
      "dica": "Remo ou elíptico leve + giros de tronco e de ombro.",
      "ok": [
       "Comece bem leve e aumente o ritmo aos poucos.",
       "Mobilidade: círculos de quadril, ombro e tornozelo, 10 de cada."
      ],
      "cu": [
       "Não pule: articulação fria é a maior causa de lesão em quem treina cedo.",
       "Se algo estalar com dor, avise antes de colocar carga."
      ]
     },
     {
      "id": "c1",
      "n": "Remada baixa com pausa",
      "s": 5,
      "r": "40s",
      "d": 30,
      "c": 40,
      "u": "kg",
      "dica": "Puxe e segure 3s no peito em cada repetição.",
      "bloco": "Bloco de resistência",
      "ok": [
       "Mesma técnica da remada baixa, mas segure 3s com o triângulo no peito.",
       "Ritmo constante durante os 40s."
      ],
      "cu": [
       "Carga mais leve que no dia de força: o objetivo é aguentar o tempo todo."
      ],
      "alts": [
       {
        "n": "Remada cavalinho com pausa",
        "dica": "Puxe e segure 3s no peito.",
        "c": 30,
        "u": "kg"
       },
       {
        "n": "Remada unilateral com pausa",
        "dica": "Puxe e segure 3s em cima, alterne os lados.",
        "c": 16,
        "u": "kg"
       }
      ]
     },
     {
      "id": "c2",
      "n": "Agachamento isométrico na parede",
      "s": 5,
      "r": "40s",
      "d": 30,
      "dica": "Costas na parede, coxa paralela ao chão, parado. É a posição de base do wake.",
      "bloco": "Bloco de resistência",
      "ok": [
       "Costas inteiras na parede, joelhos a 90°, pés à frente.",
       "Peso nos calcanhares, respiração constante."
      ],
      "cu": [
       "Joelho não passa muito da ponta do pé.",
       "Ardência é normal; dor aguda no joelho não: suba um pouco."
      ],
      "alts": [
       {
        "n": "Agachamento isométrico com halter",
        "dica": "Halter no peito, para no meio do agachamento.",
        "c": 16,
        "u": "kg"
       }
      ]
     },
     {
      "id": "c3",
      "n": "Farmer walk",
      "s": 5,
      "r": "40s",
      "d": 30,
      "c": 18,
      "u": "kg cada mão",
      "dica": "Caminhe sem parar os 40s, ombros para trás.",
      "bloco": "Bloco de resistência",
      "ok": [
       "Halteres moderados, caminhe sem parar os 40s.",
       "Ombros para trás, peito aberto."
      ],
      "cu": [
       "Se a pegada abrir, apoie o peso no chão com a coluna reta e retome."
      ],
      "alts": [
       {
        "n": "Segurar halteres pesados parado",
        "dica": "Em pé, segure os 40s.",
        "c": 20,
        "u": "kg cada mão"
       }
      ]
     },
     {
      "id": "c4",
      "n": "Pallof press isométrico",
      "s": 5,
      "r": "20s cada lado",
      "d": 30,
      "c": 9,
      "u": "kg",
      "dica": "Braços esticados à frente, segure parado sem deixar o tronco girar.",
      "bloco": "Bloco de resistência",
      "ok": [
       "Braços esticados à frente, segure parado 20s de cada lado.",
       "Abdômen e glúteo contraídos."
      ],
      "cu": [
       "Se o tronco gira, diminua a carga."
      ],
      "alts": [
       {
        "n": "Prancha frontal",
        "dica": "Corpo reto, abdômen e glúteo contraídos."
       }
      ]
     },
     {
      "id": "c5",
      "n": "Pendurar na barra",
      "s": 5,
      "r": "até 40s",
      "d": 30,
      "dica": "Pegada firme, ombros ativos. Se não aguentar 40s, solte, respire e volte até completar.",
      "bloco": "Bloco de resistência",
      "ok": [
       "Pegada firme na barra, ombros \"ligados\" (puxe-os levemente para baixo).",
       "Pernas paradas, sem balançar."
      ],
      "cu": [
       "Não fique pendurado com os ombros soltos perto das orelhas.",
       "Para descer, use um banco: não pule de longe."
      ],
      "alts": [
       {
        "n": "Isometria na puxada",
        "dica": "Puxe a barra até o peito e segure parado.",
        "c": 45,
        "u": "kg"
       },
       {
        "n": "Segurar halteres pesados parado",
        "dica": "Pegada máxima, segure os 40s.",
        "c": 24,
        "u": "kg cada mão"
       }
      ]
     },
     {
      "id": "c6",
      "n": "Prancha lateral",
      "s": 5,
      "r": "20s cada lado",
      "d": 30,
      "dica": "Corpo reto da cabeça ao pé, quadril alto.",
      "bloco": "Bloco de resistência",
      "ok": [
       "Cotovelo embaixo do ombro, corpo reto da cabeça ao pé.",
       "Quadril alto, abdômen contraído, 20s de cada lado."
      ],
      "cu": [
       "Se o quadril cair, apoie o joelho de baixo e continue."
      ],
      "alts": [
       {
        "n": "Prancha frontal",
        "dica": "Corpo reto da cabeça ao pé."
       },
       {
        "n": "Dead bug",
        "dica": "Deitado, estique braço e perna opostos sem tirar a lombar do chão."
       }
      ]
     },
     {
      "id": "q1",
      "n": "Remada unilateral com halter",
      "s": 3,
      "r": "12 cada lado",
      "d": 60,
      "c": 17,
      "u": "kg",
      "dica": "Joelho e mão no banco, puxe o halter até a cintura.",
      "ok": [
       "Joelho e mão do mesmo lado no banco, coluna reta.",
       "Puxe o halter até a cintura com o cotovelo rente ao corpo."
      ],
      "cu": [
       "Não gire o tronco para subir o peso.",
       "Pescoço alinhado: olhe para o chão."
      ],
      "alts": [
       {
        "n": "Remada na máquina com apoio no peito",
        "dica": "Peito colado no apoio, pegadas na altura do peito. Pode fazer um braço por vez: 12 de cada lado. Puxe o cotovelo para trás, segure 1s.",
        "c": 25,
        "u": "kg"
       },
       {
        "n": "Remada baixa com triângulo",
        "dica": "Puxe com os cotovelos, segure 1s.",
        "c": 52,
        "u": "kg"
       },
       {
        "n": "Remada cavalinho",
        "dica": "Peito apoiado, puxe com os cotovelos.",
        "c": 35,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q2",
      "n": "Woodchopper no cabo",
      "s": 3,
      "r": "12 cada lado",
      "d": 45,
      "c": 10,
      "u": "kg",
      "dica": "Gire o tronco puxando o cabo na diagonal, de cima para baixo. Rotação controlada.",
      "ok": [
       "Polia no alto, pés afastados.",
       "Gire o tronco puxando o cabo na diagonal até o quadril oposto, braços quase esticados."
      ],
      "cu": [
       "Quem gira é o tronco inteiro, com o quadril acompanhando: não force só a lombar.",
       "Carga leve, movimento controlado."
      ],
      "alts": [
       {
        "n": "Rotação russa com anilha",
        "dica": "Sentado, gire o tronco de um lado ao outro.",
        "c": 10,
        "u": "kg"
       },
       {
        "n": "Pallof press no cabo",
        "dica": "Empurre à frente sem deixar o tronco girar.",
        "c": 10,
        "u": "kg"
       }
      ],
      "ajustes": {
       "data": "vídeo de 02/12",
       "itens": [
        "Diagonal com giro: do alto até o quadril oposto, peito girando junto (não puxar reto para baixo).",
        "Braços quase esticados: o giro vem do tronco, não dos cotovelos.",
        "Pés além da largura do ombro; calcanhar de trás gira junto, como no golfe.",
        "Termine na altura do quadril, tronco mais em pé, sem descer ao joelho.",
        "Pense em levar o peito para o lado; carga um pouco menor."
       ]
      }
     },
     {
      "id": "q3",
      "n": "Afundo caminhando com halteres",
      "s": 3,
      "r": "12 cada perna",
      "d": 60,
      "c": 12,
      "u": "kg cada mão",
      "dica": "Passo longo, joelho de trás quase encosta no chão.",
      "ok": [
       "Passo longo, desce até o joelho de trás quase encostar no chão.",
       "Tronco ereto, empurre com o calcanhar da frente."
      ],
      "cu": [
       "Joelho da frente não entra para dentro.",
       "Passo curto demais força o joelho: alongue o passo."
      ],
      "alts": [
       {
        "n": "Afundo parado com halteres",
        "dica": "Passo longo, desce e sobe no lugar.",
        "c": 12,
        "u": "kg cada mão"
       },
       {
        "n": "Step-up no banco",
        "dica": "Sobe no banco empurrando pela perna da frente.",
        "c": 10,
        "u": "kg cada mão"
       },
       {
        "n": "Agachamento búlgaro",
        "dica": "Pé de trás no banco.",
        "c": 14,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q4",
      "n": "Rosca martelo",
      "s": 3,
      "r": "12",
      "d": 60,
      "c": 11,
      "u": "kg cada mão",
      "dica": "Pegada neutra. Trabalha antebraço junto com o bíceps.",
      "ok": [
       "Palmas viradas uma para a outra, cotovelos colados ao corpo.",
       "Sobe até a altura do ombro e desce em 2s."
      ],
      "cu": [
       "Não balance o tronco.",
       "Punho firme e reto o tempo todo."
      ],
      "alts": [
       {
        "n": "Rosca martelo na polia (corda)",
        "dica": "Cotovelo colado ao corpo.",
        "c": 15,
        "u": "kg"
       },
       {
        "n": "Rosca direta com barra W",
        "dica": "Sem balançar o tronco.",
        "c": 20,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q5",
      "n": "Extensão lombar no banco romano",
      "s": 3,
      "r": "15",
      "d": 60,
      "dica": "Sobe até o corpo ficar reto, sem hiperestender.",
      "ok": [
       "Quadril apoiado na borda, desce dobrando no quadril.",
       "Sobe até o corpo ficar em linha reta, contraindo o glúteo."
      ],
      "cu": [
       "Não passe da linha reta: hiperestender comprime a lombar.",
       "Movimento lento, sem tranco."
      ],
      "alts": [
       {
        "n": "Back extension na máquina",
        "dica": "Sobe até ficar reto, controla a volta.",
        "c": 72,
        "u": "kg"
       },
       {
        "n": "Elevação pélvica",
        "dica": "Deitado, sobe o quadril e segura 1s em cima."
       }
      ]
     },
     {
      "id": "q6",
      "n": "Cardio contínuo moderado",
      "s": 1,
      "r": "15 min",
      "d": 0,
      "dica": "Ritmo em que dá para falar frases curtas. Termine com 5 min de alongamento.",
      "ok": [
       "Ritmo constante em que dá para falar frases curtas.",
       "Termine com 5 min de alongamento de posterior, quadril e peito."
      ],
      "cu": [
       "Não transforme em HIIT: hoje o objetivo é recuperar, não se acabar."
      ],
      "alts": [
       {
        "n": "Elíptico",
        "dica": "Mesmo esquema de tempo e intensidade."
       },
       {
        "n": "Esteira com inclinação",
        "dica": "Mesmo esquema de tempo e intensidade."
       },
       {
        "n": "Remo ergométrico",
        "dica": "Mesmo esquema de tempo e intensidade."
       }
      ]
     }
    ]
   },
   {
    "key": "qui",
    "dia": "Quinta",
    "nome": "Braços, ombros e panturrilha",
    "ex": [
     {
      "id": "q0",
      "n": "Aquecimento",
      "s": 1,
      "r": "6 min",
      "d": 0,
      "dica": "Bike ou esteira leve + círculos de ombro e tornozelo.",
      "ok": [
       "Comece leve."
      ],
      "cu": [
       "Faça uma série bem leve antes do primeiro exercício."
      ]
     },
     {
      "id": "q1",
      "n": "Elevação lateral",
      "s": 4,
      "r": "12–15",
      "d": 60,
      "c": 6,
      "u": "kg cada mão",
      "dica": "Sobe até a altura do ombro, desce em 2s. Pare 2 reps antes da falha.",
      "ok": [
       "Cotovelo levemente dobrado."
      ],
      "cu": [
       "Sem balançar o tronco."
      ],
      "alts": [
       {
        "n": "Elevação lateral na polia",
        "dica": "Um braço por vez.",
        "c": 5,
        "u": "kg"
       },
       {
        "n": "Elevação lateral na máquina",
        "dica": "Mesma execução.",
        "c": null,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q2",
      "n": "Crucifixo invertido",
      "s": 3,
      "r": "12–15",
      "d": 60,
      "c": null,
      "u": "kg",
      "ref": "Ache a carga que deixa 2 reps de sobra.",
      "dica": "Abre os braços até a linha dos ombros. Ombro posterior.",
      "ok": [
       "Tronco firme."
      ],
      "cu": [
       "Sem impulso."
      ],
      "alts": [
       {
        "n": "Crucifixo invertido com halteres",
        "dica": "Tronco inclinado, abre os braços.",
        "c": 5,
        "u": "kg cada mão"
       },
       {
        "n": "Face pull no cabo",
        "dica": "Puxa a corda até o rosto.",
        "c": 10,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q3",
      "n": "Rosca direta com barra W",
      "s": 3,
      "r": "10",
      "d": 75,
      "c": null,
      "u": "kg",
      "ref": "Ache a carga que deixa 2 reps de sobra.",
      "dica": "Cotovelos colados ao corpo, desce em 2s.",
      "ok": [
       "Punhos firmes."
      ],
      "cu": [
       "Não jogue o quadril."
      ],
      "alts": [
       {
        "n": "Rosca direta com halteres",
        "dica": "Palmas para cima.",
        "c": 10,
        "u": "kg cada mão"
       },
       {
        "n": "Rosca no cabo",
        "dica": "Cotovelo fixo.",
        "c": 20,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q4",
      "n": "Rosca inclinada",
      "s": 2,
      "r": "12",
      "d": 60,
      "c": 8,
      "u": "kg cada mão",
      "dica": "Banco a 45°, sobe sem mover o cotovelo.",
      "ok": [
       "Alongue bem embaixo."
      ],
      "cu": [
       "Se sentir o ombro, suba o encosto."
      ],
      "alts": [
       {
        "n": "Rosca concentrada",
        "dica": "Cotovelo na coxa.",
        "c": 10,
        "u": "kg"
       },
       {
        "n": "Rosca alternada",
        "dica": "Um braço por vez.",
        "c": 10,
        "u": "kg cada mão"
       }
      ]
     },
     {
      "id": "q5",
      "n": "Tríceps francês com halter",
      "s": 3,
      "r": "12",
      "d": 60,
      "c": 12,
      "u": "kg",
      "dica": "Um halter nas duas mãos, desce atrás da cabeça.",
      "ok": [
       "Cotovelos apontando para cima."
      ],
      "cu": [
       "Só o antebraço se move."
      ],
      "alts": [
       {
        "n": "Tríceps francês na polia",
        "dica": "Cotovelos fechados.",
        "c": null,
        "u": "kg"
       },
       {
        "n": "Tríceps corda no pulley",
        "dica": "Abre a corda no final.",
        "c": 21,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q6",
      "n": "Tríceps testa",
      "s": 2,
      "r": "10",
      "d": 75,
      "c": null,
      "u": "kg",
      "ref": "Ache a carga que deixa 2 reps de sobra.",
      "dica": "Deitado, desce até a testa com controle.",
      "ok": [
       "Cotovelos fechados."
      ],
      "cu": [
       "Se incomodar o cotovelo, troque."
      ],
      "alts": [
       {
        "n": "Tríceps com barra W na polia",
        "dica": "Cotovelos colados.",
        "c": null,
        "u": "kg"
       },
       {
        "n": "Mergulho no banco",
        "dica": "Desce até 90° no cotovelo."
       }
      ]
     },
     {
      "id": "q7",
      "n": "Panturrilha em pé",
      "s": 4,
      "r": "15",
      "d": 45,
      "c": null,
      "u": "kg",
      "ref": "Ache a carga que deixa 2 reps de sobra.",
      "dica": "Sobe na ponta dos pés, segura 1s, desce alongando.",
      "ok": [
       "Amplitude completa."
      ],
      "cu": [
       "Sem quicar."
      ],
      "alts": [
       {
        "n": "Panturrilha no leg press",
        "dica": "Pontas dos pés na plataforma.",
        "c": null,
        "u": "kg"
       }
      ]
     },
     {
      "id": "q8",
      "n": "Panturrilha sentado",
      "s": 3,
      "r": "15–20",
      "d": 45,
      "c": null,
      "u": "kg",
      "ref": "Anote o total das anilhas (os dois lados). A máquina já parte de 11,3 kg.",
      "dica": "Apoio sobre as coxas, ponta dos pés na plataforma. Desce o calcanhar até alongar, sobe e segura 1s.",
      "ok": [
       "Amplitude completa."
      ],
      "cu": [
       "Sem quicar.",
       "Trave a máquina antes de sair."
      ]
     }
    ]
   },
   {
    "key": "sex",
    "dia": "Sexta",
    "nome": "Força B",
    "ex": [
     {
      "id": "x0",
      "n": "Aquecimento",
      "s": 1,
      "r": "8 min",
      "d": 0,
      "dica": "Esteira ou bike leve + mobilidade. Termine com 10 afundos sem peso.",
      "ok": [
       "Comece bem leve e aumente o ritmo aos poucos.",
       "Mobilidade: círculos de quadril, ombro e tornozelo, 10 de cada."
      ],
      "cu": [
       "Não pule: articulação fria é a maior causa de lesão em quem treina cedo.",
       "Se algo estalar com dor, avise antes de colocar carga."
      ]
     },
     {
      "id": "x1",
      "n": "Leg press",
      "s": 4,
      "r": "8–10",
      "d": 120,
      "c": 90,
      "u": "kg",
      "dica": "Desce até o joelho fazer 90°, sem tirar a lombar do encosto.",
      "ok": [
       "Pés no meio da plataforma, na largura do ombro.",
       "Desce até o joelho fazer 90° e empurre com o pé inteiro."
      ],
      "cu": [
       "Lombar e quadril sempre colados no encosto.",
       "Não trave o joelho esticado no final."
      ],
      "alts": [
       {
        "n": "Leg press sentado",
        "dica": "Desce até 90° no joelho.",
        "c": 81,
        "u": "kg"
       },
       {
        "n": "Hack squat",
        "dica": "Desce até a coxa paralela.",
        "c": 40,
        "u": "kg"
       },
       {
        "n": "Agachamento no smith",
        "dica": "Coxa paralela, joelho acompanha o pé.",
        "c": 40,
        "u": "kg"
       }
      ]
     },
     {
      "id": "x2",
      "n": "Puxada frontal fechada",
      "s": 4,
      "r": "8",
      "d": 90,
      "c": 58,
      "u": "kg",
      "dica": "Puxe até o peito, cotovelos para baixo e para trás.",
      "ok": [
       "Pegada fechada (triângulo ou barra), peito para cima.",
       "Puxe até o peito, cotovelos para baixo e para trás."
      ],
      "cu": [
       "Não use o balanço do tronco.",
       "Ombros longe das orelhas."
      ],
      "alts": [
       {
        "n": "Puxada na máquina (lat pull)",
        "dica": "Puxe até o peito, cotovelos para baixo.",
        "c": 52,
        "u": "kg"
       },
       {
        "n": "Remada baixa com triângulo",
        "dica": "Puxe com os cotovelos, segure 1s.",
        "c": 52,
        "u": "kg"
       }
      ]
     },
     {
      "id": "x3",
      "n": "Supino inclinado na máquina",
      "s": 4,
      "r": "8",
      "d": 90,
      "c": null,
      "u": "kg",
      "ref": "Referência: supino inclinado 20 kg. Ache a carga que deixa 2 reps de sobra.",
      "dica": "Desce controlado, sobe forte.",
      "ok": [
       "Escápulas apertadas no encosto, pegada na linha do peito.",
       "Desce controlado e sobe forte."
      ],
      "cu": [
       "Ajuste o banco: a pegada não pode ficar acima da linha dos ombros.",
       "Cotovelos a 45°, não abertos a 90°."
      ],
      "alts": [
       {
        "n": "Supino inclinado com halteres",
        "dica": "Banco a 30°, desce controlado.",
        "c": 18,
        "u": "kg cada mão"
       },
       {
        "n": "Supino inclinado com barra",
        "dica": "Barra na parte alta do peito.",
        "c": 20,
        "u": "kg"
       }
      ]
     },
     {
      "id": "x4",
      "n": "Stiff com halteres",
      "s": 3,
      "r": "10",
      "d": 90,
      "c": 15,
      "u": "kg cada mão",
      "dica": "Quadril para trás, coluna reta, sente alongar atrás da coxa.",
      "ok": [
       "Halteres rente às coxas, joelhos levemente dobrados.",
       "Quadril para trás até alongar atrás da coxa, sobe contraindo o glúteo."
      ],
      "cu": [
       "Coluna reta sempre; se arredondar, desce menos.",
       "Peso perto do corpo: halter longe sobrecarrega a lombar."
      ],
      "alts": [
       {
        "n": "Terra romeno com barra",
        "dica": "Quadril para trás, barra rente à perna.",
        "c": 30,
        "u": "kg"
       },
       {
        "n": "Flexora sentada",
        "dica": "Desce em 2s.",
        "c": 50,
        "u": "kg"
       }
      ]
     },
     {
      "id": "x5",
      "n": "Agachamento búlgaro com halter",
      "s": 3,
      "r": "10 cada perna",
      "d": 90,
      "c": 16,
      "u": "kg",
      "dica": "Pé de trás no banco. Equilíbrio de uma perna ajuda nas aterrissagens.",
      "ok": [
       "Peito do pé de trás apoiado no banco, pé da frente bem à frente.",
       "Desce reto até a coxa da frente ficar paralela."
      ],
      "cu": [
       "Joelho da frente alinhado com o pé.",
       "Comece sem peso se o equilíbrio estiver ruim."
      ],
      "alts": [
       {
        "n": "Afundo com halteres",
        "dica": "Passo longo, joelho de trás quase no chão.",
        "c": 12,
        "u": "kg cada mão"
       },
       {
        "n": "Leg press unilateral",
        "dica": "Uma perna por vez, desce até 90°.",
        "c": 40,
        "u": "kg"
       }
      ]
     },
     {
      "id": "x6",
      "n": "Desenvolvimento na máquina",
      "s": 3,
      "r": "10",
      "d": 90,
      "c": 30,
      "u": "kg",
      "dica": "Sem arquear a lombar.",
      "ok": [
       "Costas apoiadas, pegada um pouco mais aberta que os ombros.",
       "Sobe até quase esticar e desce até a altura do queixo."
      ],
      "cu": [
       "Não arqueie a lombar para empurrar.",
       "Sem dor no ombro: se doer, diminua a amplitude."
      ],
      "alts": [
       {
        "n": "Desenvolvimento com halteres sentado",
        "dica": "Sem arquear a lombar.",
        "c": 12,
        "u": "kg cada mão"
       },
       {
        "n": "Desenvolvimento Arnold",
        "dica": "Gira as palmas enquanto sobe.",
        "c": 8,
        "u": "kg cada mão"
       }
      ]
     },
     {
      "id": "x7",
      "n": "Face pull no cabo",
      "s": 3,
      "r": "15",
      "d": 60,
      "c": 10,
      "u": "kg",
      "dica": "Puxe a corda em direção ao rosto, abrindo os cotovelos. Protege o ombro.",
      "ok": [
       "Corda na altura do rosto, puxe abrindo os cotovelos.",
       "No final as mãos ficam ao lado das orelhas; segure 1s."
      ],
      "cu": [
       "Carga leve: o exercício é de controle.",
       "Não jogue o tronco para trás."
      ],
      "alts": [
       {
        "n": "Crucifixo invertido na máquina",
        "dica": "Abre os braços apertando as escápulas.",
        "c": 45,
        "u": "kg"
       },
       {
        "n": "Elevação posterior com halteres",
        "dica": "Tronco inclinado, abre os braços.",
        "c": 6,
        "u": "kg cada mão"
       }
      ]
     },
     {
      "id": "x8",
      "n": "Tríceps corda no pulley",
      "s": 3,
      "r": "12",
      "d": 60,
      "c": 21,
      "u": "kg",
      "dica": "Cotovelo colado ao corpo, abre a corda no final.",
      "ok": [
       "Cotovelos colados ao corpo e parados.",
       "Estique os braços e abra a corda no final."
      ],
      "cu": [
       "Só o antebraço se mexe: se o ombro sobe junto, está pesado.",
       "Punho reto."
      ],
      "alts": [
       {
        "n": "Tríceps com barra W na polia",
        "dica": "Cotovelo colado ao corpo.",
        "c": 20,
        "u": "kg"
       },
       {
        "n": "Tríceps francês na polia",
        "dica": "Braços acima da cabeça, estende.",
        "c": 10,
        "u": "kg"
       }
      ]
     },
     {
      "id": "x9",
      "n": "Abdominal crunch na máquina",
      "s": 3,
      "r": "12",
      "d": 60,
      "c": 59,
      "u": "kg",
      "dica": "Enrole o tronco devagar, sem puxar com os braços.",
      "ok": [
       "Enrole o tronco aproximando as costelas do quadril.",
       "Solte o ar ao descer e volte devagar."
      ],
      "cu": [
       "Não puxe com os braços nem com o pescoço.",
       "Movimento curto e controlado vale mais que carga."
      ],
      "alts": [
       {
        "n": "Abdominal supra no solo",
        "dica": "Enrole o tronco, sem puxar o pescoço."
       },
       {
        "n": "Abdominal na polia ajoelhado",
        "dica": "Enrole o tronco puxando a corda para baixo.",
        "c": 30,
        "u": "kg"
       }
      ]
     },
     {
      "id": "x10",
      "n": "HIIT na esteira com inclinação",
      "s": 1,
      "r": "8 × (30s forte + 60s leve)",
      "d": 0,
      "dica": "Uns 12 min. Sexta não é dia de forçar a pegada: poupe o antebraço para o wake.",
      "ok": [
       "Forte é forte de verdade: não daria para conversar.",
       "No leve, recupere o fôlego por completo antes do próximo tiro."
      ],
      "cu": [
       "Na esteira, não segure no corrimão nem pule para fora com ela rodando.",
       "Tontura, dor no peito ou falta de ar fora do normal: pare na hora."
      ],
      "alts": [
       {
        "n": "Elíptico",
        "dica": "Mesmo esquema de tempo e intensidade."
       },
       {
        "n": "Esteira com inclinação",
        "dica": "Mesmo esquema de tempo e intensidade."
       },
       {
        "n": "Remo ergométrico",
        "dica": "Mesmo esquema de tempo e intensidade."
       }
      ]
     }
    ]
   }
  ]
 }
};
