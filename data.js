// Daggerheart PT-BR (Jambô Editora) — Base de Dados Oficial Completa (100% Offline)
window.DH_DATA = {
  "version": "2.0.0-ptbr",
  "attributes": [
    {
      "key": "agilidade",
      "label": "Agilidade",
      "short": "AGI",
      "verbs": "Correr • Equilibrar-se • Saltar"
    },
    {
      "key": "forca",
      "label": "Força",
      "short": "FOR",
      "verbs": "Agarrar • Levantar • Romper"
    },
    {
      "key": "acuidade",
      "label": "Acuidade",
      "short": "ACU",
      "verbs": "Esconder-se • Manipular • Manobrar"
    },
    {
      "key": "instinto",
      "label": "Instinto",
      "short": "INS",
      "verbs": "Perceber • Pressentir • Orientar"
    },
    {
      "key": "presenca",
      "label": "Presença",
      "short": "PRE",
      "verbs": "Comover • Convencer • Enganar"
    },
    {
      "key": "conhecimento",
      "label": "Conhecimento",
      "short": "CON",
      "verbs": "Analisar • Aprender • Lembrar"
    }
  ],
  "domains": {
    "Arcano": {
      "id": "Arcano",
      "color": "#9b5de5",
      "icon": "✦",
      "desc": "Magia instintiva e forças primordiais."
    },
    "Códice": {
      "id": "Códice",
      "color": "#3a86ff",
      "icon": "📖",
      "desc": "Estudo arcano, grimórios e conhecimento místico."
    },
    "Esplendor": {
      "id": "Esplendor",
      "color": "#f4c430",
      "icon": "☀",
      "desc": "Luz curativa, proteção e poder da vida."
    },
    "Falange": {
      "id": "Falange",
      "color": "#2ec4b6",
      "icon": "⚔",
      "desc": "Tática, precisão marcial e controle de campo."
    },
    "Graça": {
      "id": "Graça",
      "color": "#e05780",
      "icon": "🎭",
      "desc": "Carisma, ilusão, arte e influência social."
    },
    "Lâmina": {
      "id": "Lâmina",
      "color": "#d62828",
      "icon": "🗡",
      "desc": "Maestria em armas, brutalidade e combate direto."
    },
    "Meia-noite": {
      "id": "Meia-noite",
      "color": "#5e60ce",
      "icon": "🌙",
      "desc": "Sombras, furtividade, segredos e astúcia."
    },
    "Sabedoria": {
      "id": "Sabedoria",
      "color": "#43aa8b",
      "icon": "🌿",
      "desc": "Vínculo com a natureza, feras e os ermos."
    },
    "Valor": {
      "id": "Valor",
      "color": "#e76f51",
      "icon": "🛡",
      "desc": "Coragem, resistência e defesa dos aliados."
    }
  },
  "classes": [
    {
      "id": "bardo",
      "name": "Bardo",
      "domains": [
        "Códice",
        "Graça"
      ],
      "evasion": 10,
      "hp": 5,
      "classItems": "Um livro de romance ou uma carta que nunca foi aberta",
      "suggestedStats": {
        "agilidade": 0,
        "forca": -1,
        "acuidade": 1,
        "instinto": 0,
        "presenca": 2,
        "conhecimento": 1
      },
      "hopeFeature": {
        "name": "Fazer uma Cena",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para distrair temporariamente um alvo próximo, aplicando uma penalidade de –2 à Dificuldade dele."
      },
      "classFeatures": [
        {
          "name": "Reunir o Grupo",
          "desc": "Uma vez por sessão, descreva como você inspira seus aliados e conceda a si mesmo e a cada aliado um Dado de Incentivo (d6 no 1º nível; d8 a partir do 5º nível). Um personagem pode gastar seu Dado de Incentivo para somá-lo a um teste de ação, reação, dano ou para recuperar Pontos de Fadiga iguais ao resultado."
        }
      ],
      "backgroundQuestions": [
        "Quem da sua comunidade ensinou você a ter tanta confiança em si mesmo?",
        "Você já foi apaixonado uma vez. Quem era essa pessoa e como ela partiu seu coração?",
        "Você sempre admirou outro bardo. Quem é essa pessoa e por que você a idolatra?"
      ],
      "connections": [
        "O que fez você perceber que somos grandes amigos?",
        "O que eu faço que sempre irrita você?",
        "Por que você agarra minha mão à noite?"
      ],
      "subclasses": [
        {
          "id": "beletrista",
          "name": "Beletrista",
          "spellcast": "Presença",
          "summary": "Use a sagacidade e o jogo de palavras para inspirar aliados e abalar inimigos.",
          "fundamental": "Fala Rápida: como uma ação, faça um teste de Presença contra um adversário próximo. Em um sucesso, escolha: você inspira um aliado próximo (ele recebe +1d4 no próximo teste) ou distrai o alvo (ele sofre –2 no próximo teste). Palavras Afiadas: ao usar Fazer uma Cena, o alvo também marca 1 PF.",
          "especializacao": "Discurso Eloquente: uma vez por descanso longo, faça um discurso para o grupo; todos recuperam 1 PF e recebem +1 em testes de Presença até o próximo descanso.",
          "maestria": "Épico Vivo: uma vez por descanso longo, ao gastar 1 Esperança para ajudar um aliado, você pode rolar 1d10 em vez de 1d6 como dado de vantagem e, se o teste for bem-sucedido, o aliado ganha 1 Esperança."
        },
        {
          "id": "trovador",
          "name": "Trovador",
          "spellcast": "Presença",
          "summary": "Teça canções mágicas que fortalecem, curam e protegem seus aliados.",
          "fundamental": "Artista Talentoso: uma vez por descanso longo por canção, toque: Canção Comovente (você e aliados próximos recebem 1 Esperança), Canção Tranquilizante (você e aliados próximos recuperam 1 PV) ou Canção Desconcertante (adversários próximos marcam 1 PF).",
          "especializacao": "Maestro: quando concede um Dado de Incentivo a um aliado, ele pode receber 1 Ponto de Esperança ou recuperar 1 Ponto de Fadiga.",
          "maestria": "Virtuoso: você pode tocar cada uma de suas canções de Artista Talentoso duas vezes por descanso longo em vez de uma."
        }
      ]
    },
    {
      "id": "druida",
      "name": "Druida",
      "domains": [
        "Arcano",
        "Sabedoria"
      ],
      "evasion": 10,
      "hp": 6,
      "classItems": "Uma pequena bolsa com ossos e pedras ou um estranho pingente encontrado na terra",
      "suggestedStats": {
        "agilidade": 1,
        "forca": 0,
        "acuidade": 1,
        "instinto": 2,
        "presenca": -1,
        "conhecimento": 0
      },
      "hopeFeature": {
        "name": "Evolução",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para usar Forma de Fera sem marcar Pontos de Fadiga. Ao fazer isso, aumente um atributo em +1 até sair da forma."
      },
      "classFeatures": [
        {
          "name": "Forma de Fera",
          "desc": "Marque 1 PF para se transformar magicamente em uma criatura do seu patamar ou inferior. Enquanto transformado, você soma o bônus de atributo e de Evasão da forma, usa seu ataque e habilidades, e não pode conjurar feitiços nem usar armas. Reverte ao marcar seu último PV ou voluntariamente."
        },
        {
          "name": "Toque Selvagem",
          "desc": "Você pode realizar efeitos sutis e inofensivos ligados à natureza à vontade (fazer flores brotarem, criar uma brisa, acender uma chama pequena etc.)."
        }
      ],
      "backgroundQuestions": [
        "Por que a comunidade onde você cresceu dependia tanto da natureza ao redor?",
        "Qual foi o primeiro animal selvagem com o qual você criou um vínculo e por que ele acabou?",
        "Quem tem perseguido você? O que essa pessoa quer?"
      ],
      "connections": [
        "Em que você confiou a mim que jamais contou a mais ninguém?",
        "Qual animal você diz que me lembra?",
        "Que apelido carinhoso você me deu?"
      ],
      "subclasses": [
        {
          "id": "protetor_elementos",
          "name": "Protetor dos Elementos",
          "spellcast": "Instinto",
          "summary": "Incorpore as forças primordiais da água, ar, fogo ou terra em combate.",
          "fundamental": "Encarnação Elemental: marque 1 PF para canalizar um elemento até sofrer dano grave ou descansar — Água (adversário CaC sofre dano e é empurrado), Ar (pode pairar/voar e ganha +1 Evasão), Fogo (adversários que o atingem CaC sofrem 1d10 de dano mágico) ou Terra (recebe bônus de Proficiência nos limiares de dano).",
          "especializacao": "Aura Elemental: uma vez por descanso, enquanto canaliza, estenda uma aura próxima que beneficia aliados ou atrapalha inimigos conforme o elemento escolhido.",
          "maestria": "Domínio Elemental: enquanto canaliza, você tem resistência a dano mágico e pode gastar 1 Esperança para trocar seu elemento canalizado instantaneamente."
        },
        {
          "id": "protetor_renovacao",
          "name": "Protetor da Renovação",
          "spellcast": "Instinto",
          "summary": "Cure o grupo com magia restauradora e proteja a vida ao seu redor.",
          "fundamental": "Clareza da Natureza: uma vez por descanso longo, crie um espaço de serenidade natural por alguns minutos; você e aliados dentro dele recuperam 1d4 PV. Regeneração: toque uma criatura e gaste 3 Pontos de Esperança; ela recupera 1d4 PV.",
          "especializacao": "Regeneração Aprimorada: sua habilidade Regeneração recupera 1d4+2 PV (ou gaste 3 Esperança para curar 2 PV de até 1d4 aliados próximos).",
          "maestria": "Defensor da Vida: quando um aliado próximo marcar seu último PV, você pode marcar 2 PF para que ele recupere 2 PV imediatamente."
        }
      ]
    },
    {
      "id": "feiticeiro",
      "name": "Feiticeiro",
      "domains": [
        "Arcano",
        "Meia-noite"
      ],
      "evasion": 10,
      "hp": 6,
      "classItems": "Um orbe sussurrante ou uma herança de família",
      "suggestedStats": {
        "agilidade": 0,
        "forca": -1,
        "acuidade": 1,
        "instinto": 2,
        "presenca": 1,
        "conhecimento": 0
      },
      "hopeFeature": {
        "name": "Magia Volátil",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para rolar novamente uma quantidade qualquer de dados de dano em um ataque que causa dano mágico."
      },
      "classFeatures": [
        {
          "name": "Sentido Arcano",
          "desc": "Você sente a presença de pessoas e objetos mágicos em alcance próximo."
        },
        {
          "name": "Ilusão Menor",
          "desc": "Faça um teste de Conjuração (10). Em um sucesso, crie uma ilusão visual menor não maior que você em alcance próximo."
        },
        {
          "name": "Canalizar Poder Bruto",
          "desc": "Uma vez por descanso longo, coloque uma carta de domínio de sua mão na reserva para ganhar Esperança igual ao nível da carta, ou some o dobro do nível da carta à rolagem de dano de um feitiço."
        }
      ],
      "backgroundQuestions": [
        "O que aconteceu que fez você perceber que tinha esse poder inato?",
        "Qual acontecimento passado ainda faz você temer perder o controle da sua magia?",
        "O que você esconde das pessoas ao seu redor sobre a origem do seu poder?"
      ],
      "connections": [
        "Por que você confia tanto em mim?",
        "O que eu fiz que faz você desconfiar de mim?",
        "Por que mantemos nossa antiga amizade em segredo?"
      ],
      "subclasses": [
        {
          "id": "elementalista",
          "name": "Elementalista",
          "spellcast": "Instinto",
          "summary": "Canalize magia bruta e molde-a na forma de um elemento específico.",
          "fundamental": "Elementalismo: escolha um elemento (água, ar, fogo, relâmpago ou terra). Molde-o para efeitos inofensivos e gaste 1 Esperança para receber +2 em um teste de ação ou +3 em dano ligado ao elemento.",
          "especializacao": "Evasão Natural: você pode convocar seu elemento para se defender; marque 1 PF para rolar 1d6 e somar à sua Evasão contra um ataque.",
          "maestria": "Transcendência: uma vez por descanso longo, transforme-se em manifestação física do seu elemento até o próximo descanso, escolhendo dois benefícios (como +4 limiar grave, +1 atributo, +1 Proficiência ou +2 Evasão)."
        },
        {
          "id": "primordialista",
          "name": "Primordialista",
          "spellcast": "Instinto",
          "summary": "Altere a essência dos feitiços com metamagia versátil e poderosa.",
          "fundamental": "Manipular Magia: após conjurar um feitiço ou atacar com arma mágica, marque 1 PF para estender o alcance em 1 passo, receber +2 no resultado do teste, dobrar um dado de dano ou atingir um alvo adicional no alcance.",
          "especializacao": "Fluxo Encantado: você pode usar Manipular Magia para alterar o tipo de dano (físico/mágico) ou forçar um alvo a refazer um teste de reação.",
          "maestria": "Fonte Primordial: uma vez por descanso longo, ao conjurar um feitiço, você pode aplicar dois efeitos de Manipular Magia gastando apenas 1 PF."
        }
      ]
    },
    {
      "id": "guardiao",
      "name": "Guardião",
      "domains": [
        "Valor",
        "Lâmina"
      ],
      "evasion": 9,
      "hp": 7,
      "classItems": "Um totem de seu mentor ou uma chave secreta",
      "suggestedStats": {
        "agilidade": 1,
        "forca": 2,
        "acuidade": -1,
        "instinto": 0,
        "presenca": 1,
        "conhecimento": 0
      },
      "hopeFeature": {
        "name": "Linha de Frente",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para recuperar 2 Pontos de Armadura."
      },
      "classFeatures": [
        {
          "name": "Determinação",
          "desc": "Uma vez por descanso longo, fique Determinado com um dado de Determinação (d4 no 1º nível; d6 no 5º nível) começando em 1. Enquanto Determinado: reduza a gravidade de danos físicos em 1 limiar, some o valor atual do dado às rolagens de dano e não pode ser Contido ou Vulnerável. Sempre que marcar 1+ PV, aumente o valor do dado em 1; ao exceder o máximo ou acabar a cena, a Determinação termina."
        }
      ],
      "backgroundQuestions": [
        "Quem da sua comunidade você não conseguiu proteger e por que ainda pensa nisso?",
        "Você recebeu a tarefa de proteger algo importante e levá-lo a um lugar perigoso. O que é e para onde deve ir?",
        "Você considera um aspecto seu uma fraqueza. O que é e como isso o afetou?"
      ],
      "connections": [
        "Como eu salvei sua vida na primeira vez em que nos conhecemos?",
        "Qual pequena lembrança você deu a mim que eu sempre carrego?",
        "Qual mentira você me contou sobre si mesmo em que eu acredito absolutamente?"
      ],
      "subclasses": [
        {
          "id": "baluarte",
          "name": "Baluarte",
          "spellcast": null,
          "summary": "Torne-se uma muralha inabalável capaz de absorver golpes devastadores.",
          "fundamental": "Inabalável: receba um bônus permanente de +1 nos seus limiares de dano. Armadura Viva: quando marca 1 PA, você pode gastar 1 Esperança para recuperar 1 PF.",
          "especializacao": "Inabalável Aprimorado: o bônus nos seus limiares de dano aumenta para +2 (+1 adicional). Quando Determinado, você recebe resistência a dano mágico.",
          "maestria": "Fortaleza Impenetrável: o bônus nos limiares aumenta para +3. Uma vez por descanso longo, ao marcar seu último PV, permaneça de pé com 1 PV restante."
        },
        {
          "id": "vingador",
          "name": "Vingador",
          "spellcast": null,
          "summary": "Responda com fúria implacável a qualquer inimigo que fira você ou seus aliados.",
          "fundamental": "À Vontade: receba 1 PF máximo adicional. Vingança: quando um adversário CaC acerta um ataque em você, você pode marcar 2 PF para forçá-lo a marcar 1 PV.",
          "especializacao": "Ato de Represália: quando um adversário causa dano a um aliado próximo, você recebe +1d6 no seu próximo teste de dano contra esse adversário.",
          "maestria": "Nêmesis: gaste 2 Esperança para priorizar um adversário; até ele ser derrotado, sempre que você causar dano a ele, troque a gravidade de dano para 1 limiar acima."
        }
      ]
    },
    {
      "id": "guerreiro",
      "name": "Guerreiro",
      "domains": [
        "Falange",
        "Lâmina"
      ],
      "evasion": 11,
      "hp": 6,
      "classItems": "O desenho de alguém que ama ou uma pedra de amolar",
      "suggestedStats": {
        "agilidade": 2,
        "forca": 1,
        "acuidade": 0,
        "instinto": 1,
        "presenca": -1,
        "conhecimento": 0
      },
      "hopeFeature": {
        "name": "Sem Piedade",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para receber um bônus de +1 em testes de ataque até seu próximo descanso."
      },
      "classFeatures": [
        {
          "name": "Ataque de Oportunidade",
          "desc": "Se um adversário em alcance CaC tentar sair desse alcance, faça um teste de reação com um atributo apropriado contra a Dificuldade dele. Em um sucesso, escolha: impedir o movimento, causar dano igual à sua arma principal ou mover-se com ele (em sucesso crítico, escolha dois)."
        },
        {
          "name": "Treinamento de Combate",
          "desc": "Ignore empunhadura ao equipar armas. Quando causa dano físico, some um bônus igual ao seu nível à rolagem de dano."
        }
      ],
      "backgroundQuestions": [
        "Quem ensinou você a lutar e por que essa pessoa ficou para trás quando você partiu?",
        "Alguém derrotou você em batalha anos atrás e deixou uma cicatriz. Quem foi e como isso mudou você?",
        "Qual lugar você tem dificuldade para visitar e por quê?"
      ],
      "connections": [
        "Nós nos conhecíamos muito antes de este grupo se reunir. Como?",
        "Qual tarefa mundana você costuma me ajudar a fazer entre as batalhas?",
        "Que medo estou escondendo de você?"
      ],
      "subclasses": [
        {
          "id": "escolhido_bravura",
          "name": "Escolhido da Bravura",
          "spellcast": null,
          "summary": "Lute com audácia contra probabilidades impossíveis e vire o jogo sob pressão.",
          "fundamental": "Coragem: quando falhar em um teste com Medo, você recebe 1 Ponto de Esperança. Ritual de Batalha: uma vez por descanso longo, antes de tentar algo incrivelmente perigoso ou enfrentar um inimigo muito mais forte, recupere 2 PF, recupere 1 PV e ganhe 2 Esperança.",
          "especializacao": "Ascensão ao Desafio: enquanto tiver 2 ou menos PV restantes, você rola 1d20 como seu Dado de Esperança.",
          "maestria": "Camaradagem: você pode iniciar um teste em dupla gastando apenas 2 Esperança, e aliados também gastam apenas 2 Esperança para iniciar um teste em dupla com você."
        },
        {
          "id": "escolhido_matanca",
          "name": "Escolhido da Matança",
          "spellcast": null,
          "summary": "Acumule Dados de Matança e libere golpes esmagadores no campo de batalha.",
          "fundamental": "Matança: ao rolar com Esperança, você pode colocar 1d6 nesta carta (seus Dados de Matança, máx. igual à sua Proficiência) em vez de ganhar 1 Esperança. Gaste quantos quiser em ataques ou danos para somá-los ao resultado.",
          "especializacao": "Especialista em Armas: você pode carregar uma arma principal adicional no inventário e trocá-la livremente. Ao gastar um Dado de Matança, adicione +1 ao resultado dele.",
          "maestria": "Mestre da Matança: seus Dados de Matança passam a ser d8. Uma vez por descanso longo, recupere todos os seus Dados de Matança gastos."
        }
      ]
    },
    {
      "id": "ladino",
      "name": "Ladino",
      "domains": [
        "Graça",
        "Meia-noite"
      ],
      "evasion": 12,
      "hp": 6,
      "classItems": "Ferramentas de falsificação ou um arpéu",
      "suggestedStats": {
        "agilidade": 1,
        "forca": -1,
        "acuidade": 2,
        "instinto": 0,
        "presenca": 1,
        "conhecimento": 0
      },
      "hopeFeature": {
        "name": "Esquiva de Ladino",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para receber um bônus de +2 na Evasão até o próximo ataque que acertar você (ou até seu próximo descanso)."
      },
      "classFeatures": [
        {
          "name": "Manto das Sombras",
          "desc": "Quando estiver em área de penumbra ou escuridão, você pode ficar Oculto. Enquanto Oculto, permanece invisível se ficar imóvel e até fazer um ataque ou movimento chamativo."
        },
        {
          "name": "Ataque Furtivo",
          "desc": "Ao acertar um ataque estando Oculto ou com um aliado em alcance CaC do alvo, some um número de d6 igual ao seu patamar à rolagem de dano (1d6 no 1º patamar, 2d6 no 2º, 3d6 no 3º, 4d6 no 4º)."
        }
      ],
      "backgroundQuestions": [
        "O que você foi pego fazendo que o expulsou de casa?",
        "Você costumava ter outra ocupação, mas tentou abandoná-la. O que era?",
        "De quem você tem mais medo neste mundo e por quê?"
      ],
      "connections": [
        "O que eu finalmente convenci você a fazer que nos meteu em apuros?",
        "O que eu descobri sobre o seu passado que estou guardando em segredo?",
        "Quem do meu passado você conhece, mas ainda não me contou?"
      ],
      "subclasses": [
        {
          "id": "gatuno",
          "name": "Gatuno",
          "spellcast": "Acuidade",
          "summary": "Manipule as sombras para se teletransportar e atacar sem ser visto.",
          "fundamental": "Passo Sombrio: ao entrar em escuridão ou sombra, marque 1 PF para desaparecer e reaparecer em outra sombra até alcance distante, ficando Oculto.",
          "especializacao": "Mortalha Sombria: marque 1 PF para criar uma nuvem de escuridão em alcance próximo que obscurece a visão e permite usar Passo Sombrio.",
          "maestria": "Forma de Sombra: gaste 2 Esperança para se tornar sombra viva até o fim da cena, ganhando resistência a dano físico e podendo atravessar frestas."
        },
        {
          "id": "mafioso",
          "name": "Mafioso",
          "spellcast": "Acuidade",
          "summary": "Conte com uma rede clandestina de contatos, favores e informantes em qualquer cidade.",
          "fundamental": "Conexões: ao chegar a uma cidade ou local importante, você conhece alguém lá. Defina nome, utilidade e um fato (deve um favor, tem informações, pode conseguir recursos).",
          "especializacao": "Conheço um Cara: uma vez por sessão, ao falar com uma conexão, role 1d6 ou gaste Esperança para obter apoio imediato (suborno, esconderijo, equipamento ou informação).",
          "maestria": "Chefe do Submundo: suas conexões têm alcance regional; uma vez por descanso longo, invoque aliados do submundo para interferir em uma cena a seu favor."
        }
      ]
    },
    {
      "id": "mago",
      "name": "Mago",
      "domains": [
        "Códice",
        "Esplendor"
      ],
      "evasion": 11,
      "hp": 5,
      "classItems": "Um livro que você está tentando traduzir ou um pequeno e inofensivo elemental de estimação",
      "suggestedStats": {
        "agilidade": -1,
        "forca": 0,
        "acuidade": 0,
        "instinto": 1,
        "presenca": 1,
        "conhecimento": 2
      },
      "hopeFeature": {
        "name": "Não Dessa Vez",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para forçar um adversário distante ou mais próximo a refazer um teste de ataque ou de dano."
      },
      "classFeatures": [
        {
          "name": "Prestidigitação",
          "desc": "Você pode realizar efeitos mágicos sutis e inofensivos à vontade (mudar cores, criar cheiros, acender velas, fazer objetos minúsculos flutuarem)."
        },
        {
          "name": "Padrões Estranhos",
          "desc": "Escolha um número de 1 a 12. Sempre que rolar esse número em um Dado de Dualidade, ganhe 1 Ponto de Esperança ou recupere 1 Ponto de Fadiga. Você pode mudar o número ao fazer um descanso longo."
        }
      ],
      "backgroundQuestions": [
        "Quais responsabilidades você já teve na sua comunidade e como se sentia sobre elas?",
        "Você passou a vida inteira procurando um livro ou objeto de grande importância. O que é e por que é tão importante?",
        "Você tem um rival poderoso. Quem é essa pessoa e por que vocês são rivais?"
      ],
      "connections": [
        "Qual favor eu pedi a você de que você não tem certeza se pode cumprir?",
        "Qual hobby ou fascínio estranho nós dois compartilhamos?",
        "Qual segredo sobre si mesmo você só confiou a mim?"
      ],
      "subclasses": [
        {
          "id": "discipulo_conhecimento",
          "name": "Discípulo do Conhecimento",
          "spellcast": "Conhecimento",
          "summary": "Estude profundamente os segredos arcanos para ampliar seu repertório de cartas.",
          "fundamental": "Preparado: escolha uma carta de domínio adicional de seu nível ou inferior. Adepto: ao marcar PF para usar uma carta de domínio ou gastar Esperança para Experiência de Conhecimento, reduza o custo em 1 (mín. 1) ou some +1.",
          "especializacao": "Realizado: escolha mais uma carta de domínio adicional do seu nível ou inferior e receba +1 em testes de Conjuração.",
          "maestria": "Brilhante: escolha uma terceira carta de domínio adicional; uma vez por descanso longo, conjure um feitiço de sua reserva sem pagar o custo de troca."
        },
        {
          "id": "discipulo_guerra",
          "name": "Discípulo da Guerra",
          "spellcast": "Conhecimento",
          "summary": "Combine treinamento marcial com magia ofensiva e proteção de batalha.",
          "fundamental": "Mago de Batalha: você recebe 1 PV adicional. Enfrentar o Medo: quando obtiver sucesso com Medo em um teste de ataque, cause 1d10 de dano mágico adicional.",
          "especializacao": "Conjurar Escudo: enquanto tiver pelo menos 2 Pontos de Esperança, some sua Proficiência à sua Evasão.",
          "maestria": "Prosperar no Caos: quando acertar um ataque, você pode marcar 1 PF após rolar o dano para forçar o alvo a marcar 1 PV adicional."
        }
      ]
    },
    {
      "id": "patrulheiro",
      "name": "Patrulheiro",
      "domains": [
        "Falange",
        "Sabedoria"
      ],
      "evasion": 12,
      "hp": 6,
      "classItems": "Um troféu do seu primeiro abate ou uma bússola quebrada",
      "suggestedStats": {
        "agilidade": 2,
        "forca": 0,
        "acuidade": 1,
        "instinto": 1,
        "presenca": -1,
        "conhecimento": 0
      },
      "hopeFeature": {
        "name": "Segurem Eles",
        "cost": 3,
        "desc": "Quando acerta um ataque com uma arma, gaste 3 Pontos de Esperança para usar o mesmo teste contra dois adversários adicionais dentro do alcance."
      },
      "classFeatures": [
        {
          "name": "Foco do Patrulheiro",
          "desc": "Gaste 1 Ponto de Esperança e faça um ataque contra um alvo. Em um sucesso, além do dano normal, ele se torna seu Foco até você escolher outro. Enquanto for seu Foco: você sabe exatamente a direção dele, quando causa dano a ele o alvo marca 1 PF, e se errar um ataque contra ele pode encerrar o Foco para refazer os Dados de Dualidade."
        }
      ],
      "backgroundQuestions": [
        "Qual criatura terrível feriu sua comunidade e por que você jurou caçá-la?",
        "Sua primeira presa quase matou você. O que era e como você escapou?",
        "Você já viajou por muitos lugares perigosos, mas há um lugar aonde jamais voltará. Qual é?"
      ],
      "connections": [
        "Que competição amigável temos mantido?",
        "Por que você age de forma diferente perto de mim do que perto dos outros?",
        "Qual ameaça você me pediu para ficar de olho?"
      ],
      "subclasses": [
        {
          "id": "rastreador",
          "name": "Rastreador",
          "spellcast": "Agilidade",
          "summary": "Persiga sua presa sem descanso e desferir golpes precisos de longa distância.",
          "fundamental": "Predador Implacável: marque 1 PF ao fazer um teste de ataque contra seu Foco para receber +2 no teste ou causar +1d6 de dano. Batedor: vantagem em testes para rastrear e evitar emboscadas.",
          "especializacao": "Presa Esquiva: enquanto seu Foco estiver vivo, você recebe +2 na Evasão contra ataques dele.",
          "maestria": "Caçador Supremo: uma vez por descanso longo, ao acertar um ataque contra seu Foco, role o dobro de dados de dano e some todos."
        },
        {
          "id": "treinador",
          "name": "Treinador",
          "spellcast": "Agilidade",
          "summary": "Forme um laço profundo com um companheiro animal fiel em combate e exploração.",
          "fundamental": "Companheiro Animal: você possui um companheiro animal com ficha própria (Evasão 10, 3 PF, ataque d6, 2 Experiências +2). Faça um teste de Conjuração (Agilidade) para ordená-lo a atacar, ajudar ou agir.",
          "especializacao": "Treinamento Especializado: seu companheiro recebe +1 dado de dano (d6→d8) e você pode gastar 1 Esperança para que ele aja imediatamente após seu turno.",
          "maestria": "Vínculo Inquebrável: quando você ou seu companheiro sofrerem dano, podem dividir a marcação de PF ou o companheiro pode interceptar um ataque dirigido a você."
        }
      ]
    },
    {
      "id": "serafim",
      "name": "Serafim",
      "domains": [
        "Valor",
        "Esplendor"
      ],
      "evasion": 9,
      "hp": 7,
      "classItems": "Algumas oferendas ou um símbolo de seu deus",
      "suggestedStats": {
        "agilidade": 0,
        "forca": 2,
        "acuidade": -1,
        "instinto": 1,
        "presenca": 1,
        "conhecimento": 0
      },
      "hopeFeature": {
        "name": "Alicerce da Vida",
        "cost": 3,
        "desc": "Gaste 3 Pontos de Esperança para recuperar 1 Ponto de Vida de um aliado próximo."
      },
      "classFeatures": [
        {
          "name": "Dados de Oração",
          "desc": "No início de cada sessão, role um número de d4 igual ao seu atributo de conjuração (mín. 1) e guarde-os como seus Dados de Oração. Gaste qualquer quantidade para ajudar a si mesmo ou a um aliado até alcance distante: reduza dano sofrido, some o valor a uma rolagem após ela ser feita ou ganhe Pontos de Esperança iguais ao resultado."
        }
      ],
      "backgroundQuestions": [
        "A qual deus você se devotou? Que feito incrível ele realizou por você em um momento de desespero?",
        "Como sua aparência mudou depois que você fez seu juramento?",
        "De que maneira estranha ou única você se comunica com seu deus?"
      ],
      "connections": [
        "Qual promessa você me fez caso eu morra no campo de batalha?",
        "Por que você me faz tantas perguntas sobre o meu deus?",
        "Você me disse para proteger um membro do grupo acima de todos os outros, até de você. Quem é e por quê?"
      ],
      "subclasses": [
        {
          "id": "portador_divino",
          "name": "Portador Divino",
          "spellcast": "Força",
          "summary": "Domine o campo de batalha com uma arma espiritual voadora e toque curativo.",
          "fundamental": "Arma Espiritual: sua arma equipada (CaC ou muito próximo) pode voar para atacar um adversário próximo e retornar; marque 1 PF para atingir um alvo adicional com o mesmo teste. Toque Piedoso: uma vez por descanso longo, toque uma criatura para recuperar 2 PV ou 2 PF.",
          "especializacao": "Devoção: ao rolar Dados de Oração, role 1 dado adicional e descarte o menor. Use Toque Piedoso duas vezes por descanso longo.",
          "maestria": "Ressonância Sagrada: ao rolar dano de sua Arma Espiritual, se dois ou mais dados mostrarem o mesmo número, dobre o valor de cada dado repetido."
        },
        {
          "id": "sentinela_alada",
          "name": "Sentinela Alada",
          "spellcast": "Força",
          "summary": "Levante voo com asas de luz e desfira golpes aéreos devastadores.",
          "fundamental": "Asas de Luz: você pode voar; enquanto voa, pode marcar 1 PF para erguer e carregar uma criatura voluntária do seu tamanho ou menor, ou gastar 1 Esperança para causar +1d8 de dano adicional em um ataque bem-sucedido.",
          "especializacao": "Visagem Etérea: enquanto voa, você tem vantagem em testes de Presença. Em sucesso com Esperança em Presença, em vez de ganhar Esperança, faça o mestre perder 1 Ponto de Medo.",
          "maestria": "Ascensão: receba +4 permanente em seu limiar de dano grave. Poder dos Deuses: enquanto voa, reduza a gravidade de danos recebidos em 1 limiar ao gastar 1 Esperança."
        }
      ]
    }
  ],
  "ancestries": [
    {
      "id": "anao",
      "name": "Anão",
      "summary": "Humanoides robustos, resistentes e de musculatura densa.",
      "f1": {
        "name": "Pele Espessa",
        "desc": "Quando sofre dano menor, você pode marcar 2 Pontos de Fadiga em vez de marcar 1 Ponto de Vida."
      },
      "f2": {
        "name": "Vigoroso",
        "desc": "Gaste 3 Pontos de Esperança para reduzir à metade o dano físico sofrido."
      }
    },
    {
      "id": "clank",
      "name": "Clank",
      "summary": "Seres mecânicos sencientes construídos com propósito específico.",
      "f1": {
        "name": "Projeto Intencional",
        "desc": "Escolha uma de suas Experiências alinhada ao propósito para o qual foi construído e receba um bônus permanente de +1 nela na criação.",
        "bonus": {
          "exp1": 1
        }
      },
      "f2": {
        "name": "Eficiente",
        "desc": "Quando fizer um descanso curto, você pode escolher um movimento de descanso longo em vez de um movimento de descanso curto."
      }
    },
    {
      "id": "drakona",
      "name": "Drakona",
      "summary": "Dragões humanoides sem asas com escamas espessas e sopro elemental.",
      "f1": {
        "name": "Escamas",
        "desc": "Quando sofrer dano grave, você pode marcar 1 PF para marcar 1 PV a menos."
      },
      "f2": {
        "name": "Sopro Elemental",
        "desc": "Escolha um elemento. Você pode usar seu sopro contra um grupo de alvos muito próximos à sua frente (teste de Instinto, d8 de dano mágico usando sua Proficiência)."
      }
    },
    {
      "id": "elfo",
      "name": "Elfo",
      "summary": "Humanoides esguios de sentidos aguçados e longa longevidade.",
      "f1": {
        "name": "Reação Rápida",
        "desc": "Marque 1 Ponto de Fadiga para receber vantagem em um teste de reação."
      },
      "f2": {
        "name": "Transe Celestial",
        "desc": "Durante um descanso, você pode entrar em transe celestial para escolher um movimento de repouso adicional."
      }
    },
    {
      "id": "fada",
      "name": "Fada",
      "summary": "Humanoides alados com traços feéricos e insetoides.",
      "f1": {
        "name": "Testar a Sorte",
        "desc": "Uma vez por sessão, após você ou um aliado voluntário próximo fazer um teste, gaste 3 Pontos de Esperança para rolar novamente os Dados de Dualidade."
      },
      "f2": {
        "name": "Asas",
        "desc": "Você pode voar. Enquanto voa, marque 1 PF após um ataque contra você para receber +2 na Evasão contra esse ataque."
      }
    },
    {
      "id": "fauno",
      "name": "Fauno",
      "summary": "Humanoides caprinos ágeis com chifres e cascos fortes.",
      "f1": {
        "name": "Salto Caprino",
        "desc": "Você pode saltar para qualquer ponto em alcance próximo como movimento normal, transpondo obstáculos e fendas."
      },
      "f2": {
        "name": "Coice",
        "desc": "Ao acertar um ataque CaC, marque 1 PF para desferir um coice, causando +2d6 de dano e empurrando você ou o alvo para fora do alcance CaC."
      }
    },
    {
      "id": "firbolg",
      "name": "Firbolg",
      "summary": "Humanoides bovinos altos e resilientes ligados às florestas.",
      "f1": {
        "name": "Investida",
        "desc": "Ao obter sucesso em um teste de Agilidade para se mover de distante/muito distante para CaC de um ou mais alvos, marque 1 PF para causar 1d12 de dano físico a todos os alvos CaC."
      },
      "f2": {
        "name": "Inabalável",
        "desc": "Sempre que for marcar 1 PF, role 1d6. Em um resultado 6, não marque o PF."
      }
    },
    {
      "id": "fungril",
      "name": "Fungril",
      "summary": "Humanoides fúngicos conectados por uma rede micelial.",
      "f1": {
        "name": "Conexão Fungril",
        "desc": "Faça um teste de Instinto (12) para conversar com outros fungrils através da rede micelial a qualquer distância."
      },
      "f2": {
        "name": "Vínculo com a Morte",
        "desc": "Ao tocar um cadáver que morreu recentemente, marque 1 PF para extrair uma memória ligada a uma emoção ou sensação específica."
      }
    },
    {
      "id": "galapa",
      "name": "Galapa",
      "summary": "Tartarugas antropomórficas com carapaças protetoras.",
      "f1": {
        "name": "Carapaça",
        "desc": "Você recebe um bônus nos seus limiares de dano igual à sua Proficiência.",
        "bonus": {
          "thresholdProf": true
        }
      },
      "f2": {
        "name": "Retração",
        "desc": "Marque 1 PF para entrar na carapaça: você tem resistência a dano físico, desvantagem em testes de ação e não pode se mover até sair."
      }
    },
    {
      "id": "gigante",
      "name": "Gigante",
      "summary": "Humanoides imponentes de grande estatura e vigor.",
      "f1": {
        "name": "Resistência",
        "desc": "Receba 1 Ponto de Vida adicional durante a criação de personagem.",
        "bonus": {
          "hp": 1
        }
      },
      "f2": {
        "name": "Alcance",
        "desc": "Trate qualquer arma, talento, magia ou habilidade com alcance corpo a corpo como se tivesse alcance muito próximo."
      }
    },
    {
      "id": "goblin",
      "name": "Goblin",
      "summary": "Pequenos humanoides ágeis de audição e visão aguçadas.",
      "f1": {
        "name": "Passo Firme",
        "desc": "Você ignora desvantagem em testes de Agilidade."
      },
      "f2": {
        "name": "Cheiro de Perigo",
        "desc": "Uma vez por descanso, marque 1 Ponto de Fadiga para forçar um adversário a refazer um teste de ataque contra você."
      }
    },
    {
      "id": "humano",
      "name": "Humano",
      "summary": "Versáteis, determinados e notavelmente adaptáveis.",
      "f1": {
        "name": "Resiliência",
        "desc": "Receba 1 Ponto de Fadiga adicional durante a criação de personagem.",
        "bonus": {
          "stress": 1
        }
      },
      "f2": {
        "name": "Adaptabilidade",
        "desc": "Ao rolar uma falha em um teste que usou uma de suas Experiências, marque 1 PF para rolar o teste novamente."
      }
    },
    {
      "id": "infernis",
      "name": "Infernis",
      "summary": "Descendentes de demônios dos Círculos Inferiores com chifres e presença intensa.",
      "f1": {
        "name": "Destemido",
        "desc": "Quando rolar com Medo, você pode marcar 2 Pontos de Fadiga para rolar com Esperança em vez disso."
      },
      "f2": {
        "name": "Aspecto Apavorante",
        "desc": "Você tem vantagem em testes para intimidar criaturas hostis."
      }
    },
    {
      "id": "katari",
      "name": "Katari",
      "summary": "Felinos humanoides ágeis de reflexos afiados.",
      "f1": {
        "name": "Instinto Felino",
        "desc": "Ao fazer um teste de Agilidade, gaste 2 Pontos de Esperança para rolar seu Dado de Esperança novamente."
      },
      "f2": {
        "name": "Garras Retráteis",
        "desc": "Faça um teste de Agilidade para arranhar um alvo CaC; em um sucesso, o alvo fica temporariamente Vulnerável."
      }
    },
    {
      "id": "orc",
      "name": "Orc",
      "summary": "Humanoides corpulentos com presas marcantes e tenacidade lendária.",
      "f1": {
        "name": "Robusto",
        "desc": "Quando você tem apenas 1 Ponto de Vida restante, ataques contra você têm desvantagem."
      },
      "f2": {
        "name": "Presas",
        "desc": "Quando acerta um ataque contra um alvo corpo a corpo, gaste 1 Ponto de Esperança para morder o alvo e causar +1d6 de dano adicional."
      }
    },
    {
      "id": "pequenino",
      "name": "Pequenino",
      "summary": "Pequenos aventureiros otimistas, perceptivos e sortudos.",
      "f1": {
        "name": "Talismã da Sorte",
        "desc": "No início de cada sessão, todos os membros do seu grupo recebem 1 Ponto de Esperança."
      },
      "f2": {
        "name": "Senso de Direção",
        "desc": "Ao rolar 1 no Dado de Esperança, você pode rolá-lo novamente."
      }
    },
    {
      "id": "quacho",
      "name": "Quacho",
      "summary": "Anfíbios humanoides ágeis com língua longa e natação natural.",
      "f1": {
        "name": "Anfíbio",
        "desc": "Você pode respirar e se movimentar naturalmente debaixo d'água."
      },
      "f2": {
        "name": "Linguarudo",
        "desc": "Você pode usar sua língua para agarrar coisas próximas. Marque 1 PF para usá-la como arma de Acuidade próxima que causa d12 de dano físico usando sua Proficiência."
      }
    },
    {
      "id": "simio",
      "name": "Símio",
      "summary": "Escaladores ágeis de reflexos rápidos e grande destreza.",
      "f1": {
        "name": "Escalador Natural",
        "desc": "Você tem vantagem em testes de Agilidade envolvendo equilibrar-se e escalar."
      },
      "f2": {
        "name": "Ágil",
        "desc": "Você recebe um bônus permanente de +1 na Evasão durante a criação de personagem.",
        "bonus": {
          "evasion": 1
        }
      }
    }
  ],
  "communities": [
    {
      "id": "aristocratica",
      "name": "Aristocrática",
      "adjectives": "Afável, cândido, conspirador, empreendedor, exibido, imperturbável",
      "feature": {
        "name": "Privilégio",
        "desc": "Você tem vantagem em testes para se relacionar com nobres, negociar preços ou se aproveitar de sua reputação para conseguir o que quer."
      }
    },
    {
      "id": "disciplinada",
      "name": "Disciplinada",
      "adjectives": "Ambicioso, benevolente, cínico, estoico, pensativo, prudente",
      "feature": {
        "name": "Princípios",
        "desc": "Anote três ditados ou valores com os quais você cresceu. Uma vez por descanso, ao descrever como você incorpora um destes princípios na sua ação atual, você pode jogar 1d20 como seu Dado de Esperança."
      }
    },
    {
      "id": "erudita",
      "name": "Erudita",
      "adjectives": "Altivo, direto, eloquente, inquisitivo, paciente, sagaz",
      "feature": {
        "name": "Culto",
        "desc": "Você tem vantagem em testes que envolvem cultura, história ou política de um lugar ou pessoa importante."
      }
    },
    {
      "id": "fora_da_lei",
      "name": "Fora da lei",
      "adjectives": "Calculista, esperto, formidável, perceptivo, perseverante, sagaz",
      "feature": {
        "name": "Malandro",
        "desc": "Você tem vantagem em testes para negociar com criminosos, perceber mentiras ou encontrar um lugar seguro para se esconder."
      }
    },
    {
      "id": "maritima",
      "name": "Marítima",
      "adjectives": "Calejado, cooperativo, ferrenho, puro, resoluto, vivaz",
      "feature": {
        "name": "Conhecer a Maré",
        "desc": "Ao rolar com Medo, coloque 1 marcador na sua carta de comunidade (máx. igual ao seu nível). Antes de fazer um teste, gaste quantos marcadores quiser para receber +1 por marcador. Marcadores não gastos somem ao descansar."
      }
    },
    {
      "id": "montanhesa",
      "name": "Montanhesa",
      "adjectives": "Intrépido, indômito, leal, obstinado, reservado, teimoso",
      "feature": {
        "name": "Firme",
        "desc": "Você tem vantagem em testes para cruzar abismos e saliências, orientar-se em ambientes inóspitos e usar seus conhecimentos de sobrevivência."
      }
    },
    {
      "id": "nomade",
      "name": "Nômade",
      "adjectives": "Alegre, atento, confiável, heterodoxo, magnânimo, misterioso",
      "feature": {
        "name": "Mochila de Nômade",
        "desc": "Adicione uma mochila de nômade ao seu inventário. Uma vez por sessão, gaste 1 Ponto de Esperança para tirar um item mundano e útil para a situação de dentro dela."
      }
    },
    {
      "id": "silvestre",
      "name": "Silvestre",
      "adjectives": "Leal, recluso, resoluto, sagaz, vibrante, zeloso",
      "feature": {
        "name": "Pés Leves",
        "desc": "Seu movimento é naturalmente silencioso. Você tem vantagem em testes para se mover sem ser ouvido."
      }
    },
    {
      "id": "subterranea",
      "name": "Subterrânea",
      "adjectives": "Criativo, modesto, engenhoso, esquivo, indômito, sensato",
      "feature": {
        "name": "Habituado à Penumbra",
        "desc": "Você tem vantagem em testes para se esconder, investigar ou perceber detalhes em áreas de penumbra ou sombra forte."
      }
    }
  ],
  "weaponsPrimary": [
    {
      "id": "wp_adaga_1",
      "name": "Adaga",
      "tier": 1,
      "category": "Física",
      "attr": "Acuidade",
      "range": "Corpo a corpo",
      "damage": "d8+1",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_alabarda_1",
      "name": "Alabarda",
      "tier": 1,
      "category": "Física",
      "attr": "Força",
      "range": "Muito próximo",
      "damage": "d10+2",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Inconveniente: –1 em Acuidade"
    },
    {
      "id": "wp_alfange_1",
      "name": "Alfange",
      "tier": 1,
      "category": "Física",
      "attr": "Presença",
      "range": "Corpo a corpo",
      "damage": "d8+1",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_arco_curto_1",
      "name": "Arco curto",
      "tier": 1,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Distante",
      "damage": "d6+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_arco_longo_1",
      "name": "Arco longo",
      "tier": 1,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Muito distante",
      "damage": "d8+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Inconveniente: –1 em Acuidade"
    },
    {
      "id": "wp_besta_1",
      "name": "Besta",
      "tier": 1,
      "category": "Física",
      "attr": "Acuidade",
      "range": "Distante",
      "damage": "d6+1",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_bordao_1",
      "name": "Bordão",
      "tier": 1,
      "category": "Física",
      "attr": "Instinto",
      "range": "Corpo a corpo",
      "damage": "d10+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_espada_larga_1",
      "name": "Espada larga",
      "tier": 1,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d8",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Confiável: +1 em testes de ataque"
    },
    {
      "id": "wp_espada_longa_1",
      "name": "Espada longa",
      "tier": 1,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d10+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_lanca_1",
      "name": "Lança",
      "tier": 1,
      "category": "Física",
      "attr": "Acuidade",
      "range": "Muito próximo",
      "damage": "d8+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_maca_1",
      "name": "Maça",
      "tier": 1,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d8+1",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_machado_batalha_1",
      "name": "Machado de batalha",
      "tier": 1,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_martelo_guerra_1",
      "name": "Martelo de guerra",
      "tier": 1,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d12+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Pesado: –1 em Evasão"
    },
    {
      "id": "wp_montante_1",
      "name": "Montante",
      "tier": 1,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Enorme: –1 em Evasão; ao acertar, role +1 dado de dano e descarte o menor"
    },
    {
      "id": "wp_rapieira_1",
      "name": "Rapieira",
      "tier": 1,
      "category": "Física",
      "attr": "Presença",
      "range": "Corpo a corpo",
      "damage": "d8",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Veloz: ao atacar, marque 1 PF para atingir outra criatura no alcance"
    },
    {
      "id": "wp_aneis_lum_1",
      "name": "Anéis luminosos",
      "tier": 1,
      "category": "Mágica",
      "attr": "Agilidade",
      "range": "Muito próximo",
      "damage": "d10+2",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_cajado_curto_1",
      "name": "Cajado curto",
      "tier": 1,
      "category": "Mágica",
      "attr": "Instinto",
      "range": "Próximo",
      "damage": "d8+1",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_cajado_duplo_1",
      "name": "Cajado duplo",
      "tier": 1,
      "category": "Mágica",
      "attr": "Instinto",
      "range": "Distante",
      "damage": "d6+3",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_cajado_grande_1",
      "name": "Cajado grande",
      "tier": 1,
      "category": "Mágica",
      "attr": "Conhecimento",
      "range": "Muito distante",
      "damage": "d6",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "Poderoso: ao acertar, role +1 dado de dano e descarte o menor"
    },
    {
      "id": "wp_cetro_1",
      "name": "Cetro",
      "tier": 1,
      "category": "Mágica",
      "attr": "Presença",
      "range": "Distante",
      "damage": "d6",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "Versátil: também pode ser usado como Presença, Corpo a corpo, d8"
    },
    {
      "id": "wp_lamina_retorno_1",
      "name": "Lâmina do retorno",
      "tier": 1,
      "category": "Mágica",
      "attr": "Acuidade",
      "range": "Próximo",
      "damage": "d8",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "Retornável: reaparece em sua mão após ser arremessada"
    },
    {
      "id": "wp_machado_sagrado_1",
      "name": "Machado sagrado",
      "tier": 1,
      "category": "Mágica",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d8+1",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_manoplas_arcanas_1",
      "name": "Manoplas arcanas",
      "tier": 1,
      "category": "Mágica",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+3",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_runas_mao_1",
      "name": "Runas de mão",
      "tier": 1,
      "category": "Mágica",
      "attr": "Instinto",
      "range": "Muito próximo",
      "damage": "d10",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_varinha_1",
      "name": "Varinha",
      "tier": 1,
      "category": "Mágica",
      "attr": "Conhecimento",
      "range": "Distante",
      "damage": "d6+1",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_cr_leve_1",
      "name": "Cadeira de rodas leve",
      "tier": 1,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d8",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Veloz: ao atacar, marque 1 PF para atingir outra criatura no alcance"
    },
    {
      "id": "wp_cr_pesada_1",
      "name": "Cadeira de rodas pesada",
      "tier": 1,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d12+3",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Pesada: –1 em Evasão"
    },
    {
      "id": "wp_cr_arcana_1",
      "name": "Cadeira de rodas arcana",
      "tier": 1,
      "category": "Mágica",
      "attr": "Conjuração",
      "range": "Distante",
      "damage": "d6",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Confiável: +1 em testes de ataque"
    },
    {
      "id": "wp_adaga_2",
      "name": "Adaga aprimorada",
      "tier": 2,
      "category": "Física",
      "attr": "Acuidade",
      "range": "Corpo a corpo",
      "damage": "d8+4",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "wp_arco_curto_2",
      "name": "Arco curto aprimorado",
      "tier": 2,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Distante",
      "damage": "d6+6",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_espada_larga_2",
      "name": "Espada larga aprimorada",
      "tier": 2,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d8+3",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Confiável: +1 em testes de ataque"
    },
    {
      "id": "wp_espada_longa_2",
      "name": "Espada longa aprimorada",
      "tier": 2,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d10+6",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "—"
    },
    {
      "id": "wp_montante_2",
      "name": "Montante aprimorada",
      "tier": 2,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+6",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Enorme: –1 em Evasão; role +1 dado de dano e descarte o menor"
    },
    {
      "id": "wp_falcione_2",
      "name": "Falcione dourado",
      "tier": 2,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+4",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Poderoso: ao acertar, role +1 dado de dano e descarte o menor"
    },
    {
      "id": "wp_bacamarte_2",
      "name": "Bacamarte",
      "tier": 2,
      "category": "Física",
      "attr": "Acuidade",
      "range": "Próximo",
      "damage": "d8+6",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Recarregável: após atacar, role 1d6; em 1, marque 1 PF para recarregar"
    },
    {
      "id": "wp_chicote_lam_2",
      "name": "Chicote laminado",
      "tier": 2,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Muito próximo",
      "damage": "d8+3",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Veloz: marque 1 PF para atingir outra criatura no alcance"
    },
    {
      "id": "wp_cajado_defensor_2",
      "name": "Cajado do defensor",
      "tier": 2,
      "category": "Mágica",
      "attr": "Conhecimento",
      "range": "Distante",
      "damage": "d6+4",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "Confiável: +1 em testes de ataque"
    },
    {
      "id": "wp_espada_conj_2",
      "name": "Espada conjuradora",
      "tier": 2,
      "category": "Mágica",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+4",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "Versátil: também Conhecimento, Distante, d6+3"
    },
    {
      "id": "wp_varinha_fascinio_2",
      "name": "Varinha do Fascínio",
      "tier": 2,
      "category": "Mágica",
      "attr": "Presença",
      "range": "Distante",
      "damage": "d6+4",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "Convincente: marque 1 PF antes de teste de Presença para +2"
    },
    {
      "id": "wp_espada_bravura_3",
      "name": "Espada da Bravura",
      "tier": 3,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d12+7",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Valente: –1 em Evasão; +3 no limiar de dano grave"
    },
    {
      "id": "wp_lamina_oscilume_3",
      "name": "Lâmina do Oscilume",
      "tier": 3,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d8+5",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Fugaz: receba bônus igual à sua Agilidade em rolagens de dano"
    },
    {
      "id": "wp_martelo_ira_3",
      "name": "Martelo da Ira",
      "tier": 3,
      "category": "Física",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+7",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Atroz: antes de atacar, marque 1 PF para usar d20 como dado de dano"
    },
    {
      "id": "wp_cajado_fogo_3",
      "name": "Cajado de fogo",
      "tier": 3,
      "category": "Mágica",
      "attr": "Instinto",
      "range": "Distante",
      "damage": "d6+7",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "Ardente: se rolar 6 em um dado de dano, o alvo marca 1 PF"
    },
    {
      "id": "wp_lamina_fantasma_3",
      "name": "Lâmina Fantasma",
      "tier": 3,
      "category": "Mágica",
      "attr": "Presença",
      "range": "Corpo a corpo",
      "damage": "d10+7",
      "dmgType": "fís/mág",
      "burden": "Uma mão",
      "feature": "De Outro Mundo: ao acertar, escolha causar dano físico ou mágico"
    },
    {
      "id": "wp_orbe_magico_3",
      "name": "Orbe mágico",
      "tier": 3,
      "category": "Mágica",
      "attr": "Conhecimento",
      "range": "Distante",
      "damage": "d6+7",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "Poderoso: ao acertar, role +1 dado de dano e descarte o menor"
    },
    {
      "id": "wp_espada_dupla_4",
      "name": "Espada dupla",
      "tier": 4,
      "category": "Física",
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d10+9",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Veloz: marque 1 PF para atingir outra criatura no alcance"
    },
    {
      "id": "wp_arco_aantari_4",
      "name": "Arco de Aantari",
      "tier": 4,
      "category": "Física",
      "attr": "Acuidade",
      "range": "Distante",
      "damage": "d6+11",
      "dmgType": "fís",
      "burden": "Duas mãos",
      "feature": "Confiável: +1 em testes de ataque"
    },
    {
      "id": "wp_espada_luz_4",
      "name": "Espada da Luz e da Chama",
      "tier": 4,
      "category": "Mágica",
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d10+11",
      "dmgType": "mág",
      "burden": "Duas mãos",
      "feature": "Quente: esta arma consegue cortar material sólido"
    },
    {
      "id": "wp_varinha_essek_4",
      "name": "Varinha de Essek",
      "tier": 4,
      "category": "Mágica",
      "attr": "Conhecimento",
      "range": "Distante",
      "damage": "d8+13",
      "dmgType": "mág",
      "burden": "Uma mão",
      "feature": "Distorção Temporal: escolha o alvo após fazer seu teste"
    }
  ],
  "weaponsSecondary": [
    {
      "id": "ws_adaga_peq_1",
      "name": "Adaga pequena",
      "tier": 1,
      "attr": "Acuidade",
      "range": "Corpo a corpo",
      "damage": "d8",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Par: sua arma principal causa +2 de dano em alvos CaC"
    },
    {
      "id": "ws_besta_mao_1",
      "name": "Besta de mão",
      "tier": 1,
      "attr": "Acuidade",
      "range": "Distante",
      "damage": "d6+1",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "—"
    },
    {
      "id": "ws_chicote_1",
      "name": "Chicote",
      "tier": 1,
      "attr": "Presença",
      "range": "Muito próximo",
      "damage": "d6",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Alarmante: marque 1 PF para forçar adversários CaC a recuar para alcance próximo"
    },
    {
      "id": "ws_escudo_red_1",
      "name": "Escudo redondo",
      "tier": 1,
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d4",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Armadura: +1 Ponto de Armadura",
      "armorBonus": 1
    },
    {
      "id": "ws_escudo_torre_1",
      "name": "Escudo-torre",
      "tier": 1,
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d6",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Barreira: +2 Pontos de Armadura; –1 na Evasão",
      "armorBonus": 2,
      "evasionMod": -1
    },
    {
      "id": "ws_espada_curta_1",
      "name": "Espada curta",
      "tier": 1,
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d8",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Par: sua arma principal causa +2 de dano em alvos CaC"
    },
    {
      "id": "ws_gancho_1",
      "name": "Gancho",
      "tier": 1,
      "attr": "Acuidade",
      "range": "Próximo",
      "damage": "d6",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Gancho: ao acertar, você pode puxar o alvo para alcance CaC"
    },
    {
      "id": "ws_adaga_apar_2",
      "name": "Adaga Aparadora",
      "tier": 2,
      "attr": "Acuidade",
      "range": "Corpo a corpo",
      "damage": "d6+2",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Aparar: ao sofrer ataque, role dano desta arma e descarte dados iguais do inimigo"
    },
    {
      "id": "ws_escudo_esp_2",
      "name": "Escudo com espinhos",
      "tier": 2,
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d6+2",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Dupla Função: +1 PA; +1 de dano para arma principal em alvos CaC",
      "armorBonus": 1
    },
    {
      "id": "ws_machado_ret_2",
      "name": "Machado retornável",
      "tier": 2,
      "attr": "Agilidade",
      "range": "Próximo",
      "damage": "d6+4",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Retornável: reaparece em sua mão após arremessado"
    },
    {
      "id": "ws_broquel_3",
      "name": "Broquel",
      "tier": 3,
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d6+4",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Desviar: marque 1 PA ao sofrer ataque para somar PA disponíveis à Evasão"
    },
    {
      "id": "ws_manopla_fort_3",
      "name": "Manopla fortalecida",
      "tier": 3,
      "attr": "Conhecimento",
      "range": "Próximo",
      "damage": "d6+4",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Carregar: marque 1 PF para +1 Proficiência no ataque da arma principal"
    },
    {
      "id": "ws_escudo_brav_4",
      "name": "Escudo da Bravura",
      "tier": 4,
      "attr": "Agilidade",
      "range": "Corpo a corpo",
      "damage": "d4+6",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Proteção: marcar 1 PA reduz dano em você e em aliados CaC"
    },
    {
      "id": "ws_luva_garras_4",
      "name": "Luva com garras",
      "tier": 4,
      "attr": "Força",
      "range": "Corpo a corpo",
      "damage": "d6+8",
      "dmgType": "fís",
      "burden": "Uma mão",
      "feature": "Alvo Duplo: ao atacar com a arma principal, cause dano a outro alvo CaC"
    }
  ],
  "armors": [
    {
      "id": "arm_sem",
      "name": "Sem Armadura",
      "tier": 1,
      "major": 0,
      "severe": 0,
      "score": 0,
      "evasionMod": 0,
      "feature": "Limiares sem armadura: Maior = Nível, Grave = 2 × Nível"
    },
    {
      "id": "arm_gibao_1",
      "name": "Gibão",
      "tier": 1,
      "major": 5,
      "severe": 11,
      "score": 3,
      "evasionMod": 1,
      "feature": "Flexível: +1 em Evasão"
    },
    {
      "id": "arm_couro_1",
      "name": "Armadura de couro",
      "tier": 1,
      "major": 6,
      "severe": 13,
      "score": 3,
      "evasionMod": 0,
      "feature": "—"
    },
    {
      "id": "arm_malha_1",
      "name": "Cota de malha",
      "tier": 1,
      "major": 7,
      "severe": 15,
      "score": 4,
      "evasionMod": -1,
      "feature": "Pesada: –1 em Evasão"
    },
    {
      "id": "arm_placas_1",
      "name": "Armadura de placas",
      "tier": 1,
      "major": 8,
      "severe": 17,
      "score": 4,
      "evasionMod": -2,
      "feature": "Muito Pesada: –2 em Evasão; –1 em Agilidade"
    },
    {
      "id": "arm_gibao_2",
      "name": "Gibão aprimorado",
      "tier": 2,
      "major": 7,
      "severe": 16,
      "score": 4,
      "evasionMod": 1,
      "feature": "Flexível: +1 em Evasão"
    },
    {
      "id": "arm_couro_2",
      "name": "Armadura de couro aprimorada",
      "tier": 2,
      "major": 9,
      "severe": 20,
      "score": 4,
      "evasionMod": 0,
      "feature": "—"
    },
    {
      "id": "arm_malha_2",
      "name": "Cota de malha aprimorada",
      "tier": 2,
      "major": 11,
      "severe": 24,
      "score": 5,
      "evasionMod": -1,
      "feature": "Pesada: –1 em Evasão"
    },
    {
      "id": "arm_placas_2",
      "name": "Armadura de placas aprimorada",
      "tier": 2,
      "major": 13,
      "severe": 28,
      "score": 5,
      "evasionMod": -2,
      "feature": "Muito Pesada: –2 em Evasão; –1 em Agilidade"
    },
    {
      "id": "arm_elundriana_2",
      "name": "Cota de Malha Elundriana",
      "tier": 2,
      "major": 9,
      "severe": 21,
      "score": 4,
      "evasionMod": 0,
      "feature": "Égide: reduza sua Armadura do dano mágico sofrido antes de comparar aos limiares"
    },
    {
      "id": "arm_rosamata_2",
      "name": "Armadura de Rosamata",
      "tier": 2,
      "major": 11,
      "severe": 23,
      "score": 5,
      "evasionMod": 0,
      "feature": "Esperança: quando for gastar 1 Esperança, pode marcar 1 PA em vez disso"
    },
    {
      "id": "arm_gibao_3",
      "name": "Gibão avançado",
      "tier": 3,
      "major": 9,
      "severe": 23,
      "score": 5,
      "evasionMod": 1,
      "feature": "Flexível: +1 em Evasão"
    },
    {
      "id": "arm_couro_3",
      "name": "Armadura de couro avançada",
      "tier": 3,
      "major": 11,
      "severe": 27,
      "score": 5,
      "evasionMod": 0,
      "feature": "—"
    },
    {
      "id": "arm_malha_3",
      "name": "Cota de malha avançada",
      "tier": 3,
      "major": 13,
      "severe": 31,
      "score": 6,
      "evasionMod": -1,
      "feature": "Pesada: –1 em Evasão"
    },
    {
      "id": "arm_placas_3",
      "name": "Armadura de placas avançada",
      "tier": 3,
      "major": 15,
      "severe": 35,
      "score": 6,
      "evasionMod": -2,
      "feature": "Muito Pesada: –2 em Evasão; –1 em Agilidade"
    },
    {
      "id": "arm_escamas_3",
      "name": "Armadura de escamas de dragão",
      "tier": 3,
      "major": 11,
      "severe": 27,
      "score": 5,
      "evasionMod": 0,
      "feature": "Impenetrável: 1x/descanso curto, marque 1 PF em vez do seu último PV"
    },
    {
      "id": "arm_gibao_4",
      "name": "Gibão lendário",
      "tier": 4,
      "major": 11,
      "severe": 32,
      "score": 6,
      "evasionMod": 1,
      "feature": "Flexível: +1 em Evasão"
    },
    {
      "id": "arm_couro_4",
      "name": "Armadura de couro lendária",
      "tier": 4,
      "major": 13,
      "severe": 36,
      "score": 6,
      "evasionMod": 0,
      "feature": "—"
    },
    {
      "id": "arm_malha_4",
      "name": "Cota de malha lendária",
      "tier": 4,
      "major": 15,
      "severe": 40,
      "score": 7,
      "evasionMod": -1,
      "feature": "Pesada: –1 em Evasão"
    },
    {
      "id": "arm_placas_4",
      "name": "Armadura de placas lendária",
      "tier": 4,
      "major": 17,
      "severe": 44,
      "score": 7,
      "evasionMod": -2,
      "feature": "Muito Pesada: –2 em Evasão; –1 em Agilidade"
    },
    {
      "id": "arm_canalizacao_4",
      "name": "Armadura da Canalização",
      "tier": 4,
      "major": 13,
      "severe": 36,
      "score": 5,
      "evasionMod": 0,
      "feature": "Canalização: +1 em testes de conjuração"
    }
  ],
  "domainCards": [
    {
      "id": "card_001",
      "name": "Caminhar na Parede",
      "domain": "Arcano",
      "level": 1,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Gaste 1 Ponto de Esperança: uma criatura tocada por você pode escalar paredes e tetos como se estivesse caminhando em terra firme. Esse efeito dura até o fim da cena ou até você conjurar Caminhar na Parede novamente."
    },
    {
      "id": "card_002",
      "name": "Caos Liberto",
      "domain": "Arcano",
      "level": 1,
      "type": "Feitiço",
      "recall": 1,
      "desc": "No início da sessão, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Faça um teste de conjuração contra um alvo distante e gaste qualquer número de marcadores para canalizar energia bruta de seu interior e liberá-la contra ele. Em um sucesso, role uma quantidade de d10 igual ao número de marcadores que gastou e cause o resultado deles como dano mágico ao alvo. Marque 1 Ponto de Fadiga para recarregar esta carta com marcadores (até uma quantidade igual ao seu atributo de conjuração). No fim de cada sessão, marcadores não utilizados são perdidos."
    },
    {
      "id": "card_003",
      "name": "Proteção Rúnica",
      "domain": "Arcano",
      "level": 1,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Você tem um talismã pessoal que pode ser infundido com magia protetora e usado por você ou por um aliado. Descreva o que esse item é e por que ele é importante para você. Oportador da proteção pode gastar 1 Ponto de Esperança para reduzir o dano sofrido em 1d8. Se tirar 8 nesse dado, o poder da Proteção Rúnica se encerra após reduzir dano neste turno. Ela pode ser recarregada sem custo no seu próximo descanso."
    },
    {
      "id": "card_004",
      "name": "Incendiar",
      "domain": "Arcano",
      "level": 2,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo corpo a corpo. Em um sucesso, o alvo instantaneamente irrompe em chamas, sofre 1d20+3 de dano mágico e fica temporariamente Em Chamas. Quando uma criatura Em Chamas age, ela sofre 2d6 de dano mágico adicional se ainda estiver Em Chamas no fim da ação dela."
    },
    {
      "id": "card_005",
      "name": "Olho Flutuante",
      "domain": "Arcano",
      "level": 2,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Gaste 1 Ponto de Esperança para criar um pequeno orbe flutuante que você pode mover para um ponto qualquer em alcance muito distante. Enquanto este feitiço estiver ativo, você pode ver pelo orbe como se estivesse onde ele está. Você pode escolher entre usar seus próprios sentidos ou os do orbe como quiser. Se o orbe sofrer dano ou sair do alcance, o feitiço termina."
    },
    {
      "id": "card_006",
      "name": "Contramágica",
      "domain": "Arcano",
      "level": 3,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Você pode interromper um efeito mágico em andamento fazendo um teste de reação com seu atributo de conjuração. Em um sucesso, o efeito termina, quaisquer consequências são evitadas e esta carta vai para sua reserva."
    },
    {
      "id": "card_007",
      "name": "Voo",
      "domain": "Arcano",
      "level": 3,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (15). Em um sucesso, coloque um número de marcadores igual à sua Agilidade nesta carta (mínimo de 1). Ao fazer um teste enquanto estiver voando, gaste um marcador desta carta. Após terminar a ação que consumiu o último marcador, você desce para o solo diretamente abaixo de você."
    },
    {
      "id": "card_008",
      "name": "Impacto Defensivo",
      "domain": "Arcano",
      "level": 4,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração contra todos os alvos corpo a corpo. Alvos atingidos são empurrados para um ponto qualquer em alcance distante e sofrem d8+3 de dano mágico usando seu atributo de conjuração."
    },
    {
      "id": "card_009",
      "name": "Translocação",
      "domain": "Arcano",
      "level": 4,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (12). Em um sucesso, gaste 1 Ponto de Esperança para se teleportar a um ponto que você possa ver em alcance distante. Se houver criaturas voluntárias Muito Próximas, gaste 1 Ponto de Esperança adicional para cada criatura que quiser levar consigo."
    },
    {
      "id": "card_010",
      "name": "Corrente de Relâmpagos",
      "domain": "Arcano",
      "level": 5,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Marque 2 Pontos de Fadiga para fazer um teste de conjuração e liberar relâmpagos em cadeia contra todos os alvos próximos. Alvos atingidos devem fazer um teste de reação com Dificuldade igual ao resultado de seu teste de conjuração. Se falharem, sofrem 2d8+4 de dano mágico. Adversários adicionais que não tenham sido alvo da Corrente de Relâmpagos e estejam próximos dos alvos que sofreram dano também devem fazer um teste de reação. Se falharem, sofrem 2d8+4 de dano mágico. Acorrente continua até não haver mais adversários no alcance."
    },
    {
      "id": "card_011",
      "name": "Premonição",
      "domain": "Arcano",
      "level": 5,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Você pode canalizar energia arcana para ter visões do futuro. Uma vez por descanso longo, imediatamente após o mestre apresentar as consequências de um teste que você fez, você pode ignorar esse movimento e suas consequências como se elas não tivessem acontecido e fazer outro movimento no lugar."
    },
    {
      "id": "card_012",
      "name": "Fenda Espacial",
      "domain": "Arcano",
      "level": 6,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (15). Em um sucesso, você faz uma marca arcana no solo onde está no momento. Na próxima vez que você conjurar Fenda Espacial, abre-se um portal que fornece passagem segura para o ponto exato onde a marca foi colocada. Afenda permanece aberta até você fechá-la ou até conjurar outro feitiço. Você pode cancelar o feitiço a qualquer momento para conjurar Fenda Espacial novamente e marcar outro lugar."
    },
    {
      "id": "card_013",
      "name": "Telecinese",
      "domain": "Arcano",
      "level": 6,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Faça um teste de conjuração contra um alvo distante. Em um sucesso, você pode usar sua mente para movê-lo para um ponto qualquer em alcance distante relativo à posição inicial dele. Você também pode arremessá-lo como um ataque, fazendo um teste de conjuração adicional contra o alvo desse ataque. Em um sucesso, você causa d12+4 de dano físico ao segundo alvo com sua Proficiência. Depois disso, o feitiço acaba."
    },
    {
      "id": "card_014",
      "name": "Dom Arcano",
      "domain": "Arcano",
      "level": 7,
      "type": "Talento",
      "recall": 2,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio Arcano, receba os seguintes benefícios: • Bônus de +1 em testes de conjuração; • Uma vez por descanso, você pode trocar os resultados dos Dados de Esperança e Medo um pelo outro."
    },
    {
      "id": "card_015",
      "name": "Ocultação",
      "domain": "Arcano",
      "level": 7,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Ao ter sucesso em um teste de conjuração para conjurar um feitiço diferente, você pode gastar 1 Ponto de Esperança para ficar Oculto. Enquanto estiver Oculto, quando um adversário se movimentar para um lugar de onde normalmente veria você, ele não pode vê-lo se você estiver parado. Ao entrar ou se movimentar dentro da linha de visão de um adversário, ou ao atacar, você deixa de estar Oculto."
    },
    {
      "id": "card_016",
      "name": "Aura de Confusão",
      "domain": "Arcano",
      "level": 8,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (14). Uma vez por descanso longo, em um sucesso, você cria uma camada ilusória sobre seu corpo, que torna difícil distinguir exatamente onde você está. Marque um número qualquer de Pontos de Fadiga e crie uma quantidade de camadas igual aos PF marcados. Quando um adversário ataca você, role um número de d6 igual à quantidade de camadas que tem no momento. Se tirar 5 ou mais em qualquer dado, uma camada da aura é destruída e o ataque falha. Se todos os resultados forem 4 ou menos, você sofre o dano e o feitiço termina."
    },
    {
      "id": "card_017",
      "name": "Reflexo Arcano",
      "domain": "Arcano",
      "level": 8,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Quando for sofrer dano mágico, você pode gastar qualquer quantidade de Pontos de Esperança e rolar um número equivalente de d6. Se tirar 6 em qualquer um desses dados, o ataque é refletido e, em vez de causar dano a você, causa dano ao atacante."
    },
    {
      "id": "card_018",
      "name": "Projeção Sensorial",
      "domain": "Arcano",
      "level": 9,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Uma vez por descanso, faça um teste de conjuração (15). Em um sucesso, você entra numa visão que lhe permite ver e ouvir claramente qualquer lugar onde já esteve anteriormente, como se estivesse lá no momento. Você pode se mover livremente dentro da visão, sem sofrer as restrições físicas de ter um corpo material. Este feitiço não pode ser detectado por meios mágicos ou mundanos. Você sai da visão ao sofrer dano ou ao conjurar outra magia."
    },
    {
      "id": "card_019",
      "name": "Terremoto",
      "domain": "Arcano",
      "level": 9,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (16). Uma vez por descanso, em um sucesso, todos os alvos Muito distantes que não estiverem voando devem fazer um teste de reação (18). Quem falhar sofre 3d10+8 de dano físico e fica temporariamente Vulnerável. Quem passar sofre metade do dano. Além disso, quando você tem sucesso no teste de conjuração, o terreno dentro do alcance muito distante tornase difícil e as estruturas dentro desse alcance podem ser danificadas ou desmoronar completamente."
    },
    {
      "id": "card_020",
      "name": "Ajustar Realidade",
      "domain": "Arcano",
      "level": 10,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Quando você ou um aliado voluntário faz uma rolagem, você pode gastar 5 Pontos de Esperança para mudar o resultado para um à sua escolha — ele deve ser plausível dentro das possibilidades fornecidas pelos dados."
    },
    {
      "id": "card_021",
      "name": "Chuva Arcana",
      "domain": "Arcano",
      "level": 10,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra todos os adversários distantes. Marque uma quantidade qualquer de Pontos de Fadiga para fazer chover fragmentos arcanos. Alvos atingidos sofrem 1d20+2 de dano mágico para cada PF marcado."
    },
    {
      "id": "card_022",
      "name": "Livro de Ava",
      "domain": "Códice",
      "level": 1,
      "type": "Grimório",
      "recall": 2,
      "desc": "Propelir: faça um teste de conjuração contra um alvo corpo a corpo. Em um sucesso, ele é empurrado para um ponto em alcance distante e sofre d10+2 de dano mágico com sua Proficiência. Armadura de Tava: gaste 1 Ponto de Esperança para conceder um bônus de +1 na Armadura a um alvo que você possa tocar. Esse bônus dura até o próximo descanso do alvo ou até que você conjure Armadura de Tava novamente. Estaca de Gelo: faça um teste de conjuração (12) para invocar um grande espinho de gelo em alcance distante. Se usá-lo como arma, em vez disso, faça o teste de conjuração contra a Dificuldade do alvo. Em um sucesso, você causa d6 de dano físico usando sua Proficiência."
    },
    {
      "id": "card_023",
      "name": "Livro de Illiat",
      "domain": "Códice",
      "level": 1,
      "type": "Grimório",
      "recall": 2,
      "desc": "Sonolência: faça um teste de conjuração contra um alvo muito próximo. Em um sucesso, ele fica Adormecido até sofrer dano ou até o mestre gastar 1 Ponto de Medo no turno dele para encerrar a condição. 329Apêndice: Cartas de Domínio Saraivada Arcana: uma vez por descanso, gaste qualquer quantidade de Pontos de Esperança para atirar projéteis mágicos que acertam um alvo próximo à sua escolha. Role um número de d6 igual à quantidade de Pontos de Esperança gasta e cause o resultado deles como dano mágico ao alvo. Telepatia: gaste 1 Ponto de Esperança para criar uma linha de comunicação mental com um alvo que você possa ver. Essa conexão dura até seu próximo descanso ou até você conjurar Telepatia novamente."
    },
    {
      "id": "card_024",
      "name": "Livro de Tyfar",
      "domain": "Códice",
      "level": 1,
      "type": "Grimório",
      "recall": 2,
      "desc": "Chama Selvagem: faça um teste de conjuração contra até três adversários corpo a corpo. Chamas irrompem de sua mão. Alvos atingidos sofrem 2d6 de dano mágico e marcam 1 Ponto de Fadiga. Mão Arcana: você conjura uma mão mágica idêntica à sua em força e tamanho num ponto em alcance distante. Névoa Misteriosa: faça um teste de conjuração (13) para conjurar uma névoa densa que fica em uma área estática dentro do alcance muito próximo. Aneblina deixa essa área e tudo o que há nela fortemente obscurecido."
    },
    {
      "id": "card_025",
      "name": "Livro de Sitil",
      "domain": "Códice",
      "level": 2,
      "type": "Grimório",
      "recall": 2,
      "desc": "Ajustar Aparência: você muda magicamente sua aparência e vestimentas para evitar ser reconhecido. Paralelos: gaste 2 Pontos de Esperança para conjurar este feitiço sobre si mesmo ou sobre um aliado próximo. Na próxima vez que o alvo fizer um ataque, ele pode acertar um alvo adicional dentro do alcance contra o qual seu teste de ataque seria bem-sucedido. Você pode manter este feitiço ativo sobre uma única criatura por vez. Ilusão: faça um teste de conjuração (14). Em um sucesso, você cria uma ilusão visual temporária em um ponto em alcance próximo. Ela não pode ultrapassar seu tamanho e dura enquanto você olhar para ela. Ailusão não levanta suspeitas até um observador estar corpo a corpo dela."
    },
    {
      "id": "card_026",
      "name": "Livro de Vagras",
      "domain": "Códice",
      "level": 2,
      "type": "Grimório",
      "recall": 2,
      "desc": "Portal Arcano: se não houver adversários corpo a corpo, faça um teste de conjuração (13). Em um sucesso, gaste 1 Ponto de Esperança para criar um portal de onde você está para outro ponto que você possa ver em alcance distante. Ele se fecha depois que uma criatura passar por ele. Revelar: faça um teste de conjuração. Se houver algo escondido por magia em alcance próximo, ela é revelada. Tranca Rúnica: faça um teste de conjuração (15) sobre um objeto que esteja tocando e que possa fechar (como um baú, cadeado, caixa ou fechadura). Uma vez por descanso, em um sucesso, você pode trancar o objeto de modo que ele só possa ser aberto por criaturas designadas por você. Este feitiço pode ser quebrado em uma hora por uma pessoa com acesso à magia."
    },
    {
      "id": "card_027",
      "name": "Livro de Korvax",
      "domain": "Códice",
      "level": 3,
      "type": "Grimório",
      "recall": 2,
      "desc": "Círculo Rúnico: marque 1 Ponto de Fadiga para criar um círculo mágico temporário abaixo de onde você está. Todos os adversários que entrarem ou estiverem em alcance CaC sofrem 2d12+4 de dano mágico e são empurrados para um ponto em alcance muito próximo. Lapso: gaste 1 Ponto de Esperança para forçar um alvo corpo a corpo a fazer um teste de reação (15). Se falhar, ele esquece o último minuto de conversa com você. Levitação: faça um teste de conjuração para suspender temporariamente no ar um alvo que você possa ver e movê-lo para um ponto em alcance próximo relativo à posição original dele."
    },
    {
      "id": "card_028",
      "name": "Livro de Norai",
      "domain": "Códice",
      "level": 3,
      "type": "Grimório",
      "recall": 2,
      "desc": "Amarração Mística: faça um teste de conjuração contra um alvo distante. Em um sucesso, ele fica temporariamente Imobilizado e deve marcar 1 Ponto de Fadiga. Se tiver uma criatura que esteja voando como alvo, este feitiço faz com que ela aterrisse e fique temporariamente Imobilizada. Bola de Fogo: faça um teste de conjuração contra um alvo muito distante. Em um sucesso, lance uma esfera de fogo que explode ao se chocar contra ele. Oalvo e todas as criaturas Muito Próximas dele devem fazer um teste de reação (13). Alvos que falharem sofrem d20+5 de dano mágico com sua Proficiência. Alvos bem-sucedidos sofrem metade do dano."
    },
    {
      "id": "card_029",
      "name": "Livro de Ecsota",
      "domain": "Códice",
      "level": 4,
      "type": "Grimório",
      "recall": 3,
      "desc": "Criar Construto: gaste 1 Ponto de Esperança para escolher um grupo de objetos ao seu redor e, a partir deles, crie um construto animado que obedece comandos básicos. Faça um teste de conjuração para mandá-lo agir. Quando necessário, ele compartilha sua Evasão e atributos, e os ataques dele causam 2d10+3 de dano físico. Você pode manter apenas um construto por vez, e ele se desfaz ao sofrer qualquer quantidade de dano. Repudiar: você pode interromper um efeito mágico em andamento. Faça um teste de conjuração usando seu atributo de conjuração. Se passar, uma vez por descanso, o efeito cessa e quaisquer consequências são evitadas."
    },
    {
      "id": "card_030",
      "name": "Livro de Grynn",
      "domain": "Códice",
      "level": 4,
      "type": "Grimório",
      "recall": 2,
      "desc": "Deflexão: uma vez por descanso longo, gaste 1 Ponto de Esperança para negar o dano de um ataque que tenha você ou um aliado muito próximo como alvo. Muralha de Fogo: faça um teste de conjuração (15). Em um sucesso, crie uma muralha de fogo mágico entre dois pontos em alcance distante. Todas as criaturas no caminho dela devem escolher ficar em um dos lados, e tudo o que atravessá-la depois disso sofre 4d10+3 de dano mágico. Tranca Temporal: escolha um objeto distante como alvo. Esse objeto para no tempo e espaço exatamente onde está até o seu próximo descanso. Se uma criatura tentar movê-lo, faça um teste de conjuração contra ela para sustentar este feitiço."
    },
    {
      "id": "card_031",
      "name": "Muralha",
      "domain": "Códice",
      "level": 5,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (15). Em um sucesso, gaste 1 Ponto de Esperança uma vez por descanso para criar uma parede mágica temporária entre dois pontos em alcance distante. Ela pode ter até 15m de altura e se formar em qualquer ângulo. Criaturas ou objetos no caminho dela são desviados para um dos lados à sua escolha. Amuralha perdura até seu próximo descanso ou até você conjurar Muralha novamente."
    },
    {
      "id": "card_032",
      "name": "Teleporte",
      "domain": "Códice",
      "level": 5,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Uma vez por descanso longo, você pode instantaneamente teleportar a si mesmo e qualquer número de alvos próximos voluntários para um lugar onde você já esteve anteriormente. Escolha uma das opções a seguir e faça um teste de conjuração (16): • Se conhece o lugar muito bem, receba +3 de bônus; • Se visitou o lugar com alguma frequência, receba +1 de bônus; • Se não visitou o lugar com frequência, você não ganha um modificador; • Se visitou o lugar apenas uma vez, sofra uma penalidade de –2. Em um sucesso, você aparece no lugar pretendido. Se falhar, você aparece em um lugar diferente do pretendido. Ograu da falha determina quão longe você aparece."
    },
    {
      "id": "card_033",
      "name": "Banir",
      "domain": "Códice",
      "level": 6,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Faça um teste de conjuração contra um alvo próximo. Em um sucesso, role um número de d20 igual ao seu atributo de conjuração. Oalvo deve fazer um teste de reação com Dificuldade igual ao seu resultado mais alto. Em um sucesso, o alvo marca 1 Ponto de Fadiga, mas não é banido. Uma vez por descanso, se falhar, ele é banido deste reino. Quando os personagens rolarem com Medo, a Dificuldade sofre uma penalidade de –1 e o alvo faz outro teste de reação. Em um sucesso, ele volta do banimento."
    },
    {
      "id": "card_034",
      "name": "Sigilo da Retaliação",
      "domain": "Códice",
      "level": 6,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Marque um adversário próximo com um Sigilo da Retaliação. Omestre ganha 1 Ponto de Medo. Quando o adversário marcado causar dano a você ou aos seus aliados, coloque 1d8 nesta carta. Você pode acumular um número de d8 igual ao seu nível. Ao atacar o adversário marcado com sucesso, role os dados que estão nesta carta e some o total à sua rolagem de dano; em seguida, retire os dados. Este efeito termina quando o adversário marcado é derrotado ou quando você conjura Sigilo da Retaliação novamente."
    },
    {
      "id": "card_035",
      "name": "Dom do Códice",
      "domain": "Códice",
      "level": 7,
      "type": "Talento",
      "recall": 2,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Códice, receba os seguintes benefícios: • Você pode marcar 1 Ponto de Fadiga para somar sua Proficiência a um teste de conjuração; • Uma vez por descanso, substitua esta carta por qualquer carta em sua reserva sem pagar o custo de troca."
    },
    {
      "id": "card_036",
      "name": "Livro de Homet",
      "domain": "Códice",
      "level": 7,
      "type": "Grimório",
      "recall": 0,
      "desc": "Atravessar: faça um teste de conjuração (13). Uma vez por descanso, em um sucesso, você e todas as criaturas que o estejam tocando podem atravessar uma parede ou porta Próxima. Oefeito termina quando todos estiverem do outro lado. Portal Planar: faça um teste de conjuração (14). Uma vez por descanso longo, em um sucesso, abra um portal para uma localidade que você já tenha visitado em outra dimensão ou plano de existência. Esse portal perdura até seu próximo descanso."
    },
    {
      "id": "card_037",
      "name": "Livro de Vyola",
      "domain": "Códice",
      "level": 8,
      "type": "Grimório",
      "recall": 2,
      "desc": "Clareza Compartilhada: uma vez por descanso longo, gaste 1 Ponto de Esperança para escolher duas criaturas voluntárias. Quando uma delas for marcar PF, ela pode escolher qual das duas irá marcar. Este feitiço dura até o próximo descanso dos alvos. Sondar Memórias: faça um teste de conjuração contra um alvo distante. Em um sucesso, espione a mente do alvo e faça uma pergunta ao mestre. Omestre descreve as memórias do alvo que estejam relacionadas à resposta."
    },
    {
      "id": "card_038",
      "name": "Refúgio Seguro",
      "domain": "Códice",
      "level": 8,
      "type": "Feitiço",
      "recall": 3,
      "desc": "Quando tem alguns minutos de calma para se concentrar, você pode gastar 2 Pontos de Esperança para invocar seu Refúgio Seguro: um grande abrigo interdimensional onde você e seus aliados podem ficar. Ao fazer isso, uma porta mágica aparece em algum lugar em alcance próximo. Apenas criaturas designadas por você podem entrar. Após entrar, você pode deixar a entrada invisível. Qualquer pessoa no interior do refúgio pode sair a hora que quiser. Depois que você sair, a porta de entrada deve ser invocada novamente. Ao fazer um descanso em seu Refúgio Seguro, você pode escolher um movimento de repouso adicional."
    },
    {
      "id": "card_039",
      "name": "Livro de Ronin",
      "domain": "Códice",
      "level": 9,
      "type": "Grimório",
      "recall": 4,
      "desc": "Enervação Eterna: uma vez por descanso longo, faça um teste de conjuração contra um alvo próximo. Em um sucesso, ele fica permanentemente Vulnerável. Oalvo não pode se recuperar dessa condição por quaisquer meios. Transformação: faça um teste de conjuração (15). Em um sucesso, transforme-se em um objeto inanimado que não exceda o dobro de seu tamanho normal. Você pode permanecer nessa forma até sofrer dano."
    },
    {
      "id": "card_040",
      "name": "Onda Desintegradora",
      "domain": "Códice",
      "level": 9,
      "type": "Feitiço",
      "recall": 4,
      "desc": "Faça um teste de conjuração (18). Uma vez por descanso longo, em um sucesso, o mestre lhe informa quais adversários distantes têm Dificuldade 18 ou menor. Marque 1 Ponto de Fadiga para cada alvo que quiser atingir com este feitiço. Oalvo morre e não pode voltar à vida por quaisquer meios."
    },
    {
      "id": "card_041",
      "name": "Livro de Yarrow",
      "domain": "Códice",
      "level": 10,
      "type": "Grimório",
      "recall": 2,
      "desc": "Imunidade Mágica: gaste 5 Pontos de Esperança para ficar imune a dano mágico até seu próximo descanso. Manipulação Temporal: faça um teste de conjuração (18). Em um sucesso, o tempo desacelera temporariamente até parar para todos que estiverem em alcance distante, com exceção de você. Ele volta ao normal na próxima vez que você fizer um teste que tenha outra criatura como alvo."
    },
    {
      "id": "card_042",
      "name": "União Transcendental",
      "domain": "Códice",
      "level": 10,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Uma vez por descanso longo, gaste 5 Pontos de Esperança para conjurar este feitiço sobre duas ou mais criaturas voluntárias. Até seu próximo descanso, quando uma criatura conectada por essa união for marcar Pontos de Vida ou Pontos de Fadiga, as criaturas conectadas podem escolher qual delas marcará. 331Apêndice: Cartas de Domínio"
    },
    {
      "id": "card_043",
      "name": "Raio Luminoso",
      "domain": "Esplendor",
      "level": 1,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo distante. Em um sucesso, gaste 1 Ponto de Esperança para lançar um raio de luz radiante contra ele, causando d8+2 de dano mágico usando sua Proficiência. Oalvo fica temporariamente Vulnerável e emite uma luz intensa até se recuperar dessa condição."
    },
    {
      "id": "card_044",
      "name": "Toque Reparador",
      "domain": "Esplendor",
      "level": 1,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Você toca uma criatura e canaliza magia curativa para fechar seus ferimentos. Quando pode passar alguns minutos se concentrando em quem está ajudando, gaste 2 Pontos de Esperança para recuperar 1 PV ou PF do alvo. Uma vez por descanso longo, ao passar esse momento curativo descobrindo algo novo sobre a criatura ou revelando algo sobre si mesmo a ela, você pode fazê-la recuperar 2 Pontos de Vida ou Pontos de Fadiga, em vez de 1."
    },
    {
      "id": "card_045",
      "name": "Validação",
      "domain": "Esplendor",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Uma vez por descanso, após o teste de um aliado, mas antes das consequências ocorrerem, você pode auxiliá-lo com palavras de apoio. Ao fazer isso, seu aliado pode rolar os dados novamente."
    },
    {
      "id": "card_046",
      "name": "Mãos Curativas",
      "domain": "Esplendor",
      "level": 2,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (13) tendo como alvo uma criatura corpo a corpo que não seja você. Em um sucesso, marque 1 Ponto de Fadiga para recuperar 2 Pontos de Vida ou Pontos de Fadiga do alvo. Se falhar, marque 1 Ponto de Fadiga para recuperar 1 PV ou PF do alvo. Você não pode curar o mesmo alvo novamente até seu próximo descanso longo."
    },
    {
      "id": "card_047",
      "name": "Últimas Palavras",
      "domain": "Esplendor",
      "level": 2,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Você pode conceder um momento de vida a um cadáver para conversar com ele. Faça um teste de conjuração (13). Em um sucesso com Esperança, o cadáver responde até três perguntas. Em um sucesso com Medo, o cadáver responde uma pergunta. Ocadáver responde com sinceridade, mas não pode fornecer informações que desconhecia enquanto estava vivo. Se falhar, ou após o cadáver terminar de responder às suas perguntas, ele se desfaz em pó."
    },
    {
      "id": "card_048",
      "name": "Novo Fôlego",
      "domain": "Esplendor",
      "level": 3,
      "type": "Talento",
      "recall": 2,
      "desc": "Uma vez por descanso, ao acertar um ataque contra um adversário, você pode recuperar 1 Ponto de Vida ou 3 Pontos de Fadiga. Em um sucesso com Esperança, você também recupera 1 PV ou 3 PF de um aliado próximo."
    },
    {
      "id": "card_049",
      "name": "Voz da Razão",
      "domain": "Esplendor",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Você fala com poder e autoridade sem igual. Você tem vantagem em testes para acalmar situações violentas ou convencer alguém a seguir sua ordem. Além disso, você demonstra mais firmeza sob pressão. Quando todos seus Pontos de Fadiga estiverem marcados, você ganha um bônus de +1 na Proficiência para rolagens de dano."
    },
    {
      "id": "card_050",
      "name": "Adivinhação",
      "domain": "Esplendor",
      "level": 4,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Uma vez por descanso longo, gaste 3 Pontos de Esperança para se comunicar com as forças do além e fazer uma única pergunta sobre algum evento, lugar, pessoa ou situação no futuro próximo que possa ser respondida com “sim” ou “não”. Otempo presente desaparece por um momento e a resposta surge magicamente diante de você."
    },
    {
      "id": "card_051",
      "name": "Sigilo da Vida",
      "domain": "Esplendor",
      "level": 4,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Gaste 3 Pontos de Esperança e escolha um aliado próximo. Ele é marcado por um brilhante sigilo de proteção. Quando esse aliado for fazer um movimento de morte, ele recupera 1 PV em vez disso. Este efeito termina quando salva o alvo de um movimento de morte, quando você conjura Sigilo da Vida sobre outro alvo ou quando faz um descanso longo."
    },
    {
      "id": "card_052",
      "name": "Moldar Material",
      "domain": "Esplendor",
      "level": 5,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Gaste 1 Ponto de Esperança para moldar parte de um material natural que esteja tocando (como gelo, madeira ou pedra) à sua vontade. Aárea do material não pode ser maior que você. Por exemplo, você pode criar uma ferramenta rudimentar ou criar uma porta. Você só pode afetar o material próximo do ponto que você está tocando."
    },
    {
      "id": "card_053",
      "name": "Punição",
      "domain": "Esplendor",
      "level": 5,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Uma vez por descanso, gaste 3 Pontos de Esperança para carregar sua Punição. Ao acertar seu próximo ataque com uma arma, dobre o resultado da rolagem de dano. Independentemente do tipo de dano da arma, este ataque causa dano mágico."
    },
    {
      "id": "card_054",
      "name": "Restauração",
      "domain": "Esplendor",
      "level": 6,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Após um descanso longo, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Toque uma criatura e gaste qualquer quantidade de marcadores. Para cada marcador gasto, recupere 2 Pontos de Vida ou Pontos de Fadiga do alvo. Você também pode gastar um marcador desta carta para tocar uma criatura e recuperá-la da condição Vulnerável ou curar uma doença física ou mágica (o mestre pode exigir o gasto de mais marcadores, dependendo da potência da doença). Após um descanso longo, marcadores não utilizados são perdidos."
    },
    {
      "id": "card_055",
      "name": "Zona de Proteção",
      "domain": "Esplendor",
      "level": 6,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (16). Uma vez por descanso longo, em um sucesso, escolha um ponto em alcance distante e crie uma zona de proteção visível para todos os aliados Muito próximos do ponto de origem. Ao fazer isso, coloque 1d6 nesta carta, com o 1 virado para cima. Quando um aliado na zona de proteção sofre dano, reduza esse dano pelo valor do dado. Em seguida, aumente o valor do dado em um. Se o valor do dado for ultrapassar 6, este efeito termina."
    },
    {
      "id": "card_056",
      "name": "Dom do Esplendor",
      "domain": "Esplendor",
      "level": 7,
      "type": "Talento",
      "recall": 2,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Esplendor, receba os seguintes benefícios: • Um bônus de +3 no seu limiar de dano grave; • Uma vez por descanso longo, quando o dano sofrido exigir que marque PV, você pode, em vez disso, marcar uma quantidade equivalente de PF ou gastar uma quantidade equivalente de Esperança."
    },
    {
      "id": "card_057",
      "name": "Golpe Curativo",
      "domain": "Esplendor",
      "level": 7,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Ao causar dano a um adversário, você pode gastar 2 Pontos de Esperança para recuperar 1 PV de um aliado próximo."
    },
    {
      "id": "card_058",
      "name": "Aura Defensora",
      "domain": "Esplendor",
      "level": 8,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Marque 1 Ponto de Fadiga para conjurar uma aura protetora sobre um alvo muito próximo. Quando o alvo marca 1 Ponto de Armadura, ele reduz a gravidade do ataque em um limiar adicional. Se este feitiço fizer uma criatura que sofreria dano não marcar Pontos de Vida, o efeito termina. Você pode manter a Aura Defensora apenas sobre uma criatura por vez."
    },
    {
      "id": "card_059",
      "name": "Fulgor Atordoante",
      "domain": "Esplendor",
      "level": 8,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração para disparar raios solares contra todos os adversários distantes à sua frente. Em um sucesso, gaste qualquer quantidade de Pontos de Esperança e force um número equivalente de alvos atingidos a fazer um teste de reação (14). Alvos bem-sucedidos sofrem 3d20+3 de dano mágico. Alvos que falharem sofrem 4d20+5 de dano mágico e ficam temporariamente Atordoados. Enquanto estiverem Atordoados, os alvos não podem usar reações e não podem fazer quaisquer outras ações até que se recuperem dessa condição."
    },
    {
      "id": "card_060",
      "name": "Aura Esmagadora",
      "domain": "Esplendor",
      "level": 9,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (15) para fortalecer sua aura com magia. Em um sucesso, gaste 2 Pontos de Esperança para tornar sua Presença igual ao seu atributo de conjuração até seu próximo descanso longo. Enquanto este feitiço estiver ativo, seus adversários devem marcar 1 Ponto de Fadiga ao selecionarem você como alvo de um ataque."
    },
    {
      "id": "card_061",
      "name": "Feixe de Remissão",
      "domain": "Esplendor",
      "level": 9,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (16). Em um sucesso, marque uma quantidade qualquer de PF para escolher uma linha de aliados em alcance distante como alvo. Você pode recuperar um número de Pontos de Vida, divididos como você quiser entre os alvos, igual à quantidade de PF que marcou."
    },
    {
      "id": "card_062",
      "name": "Ressurreição",
      "domain": "Esplendor",
      "level": 10,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (20). Em um sucesso, faça com que uma criatura morta há no máximo 100 anos volte à vida com todas as suas capacidades. Em seguida, role 1d6. Se tirar 5 ou menos, coloque esta carta na reserva permanentemente. Se falhar, você não pode conjurar Ressurreição novamente por uma semana."
    },
    {
      "id": "card_063",
      "name": "Revigorar",
      "domain": "Esplendor",
      "level": 10,
      "type": "Feitiço",
      "recall": 3,
      "desc": "Após você ou um aliado próximo usar uma habilidade com limite de uso (como uma vez por descanso ou uma vez por sessão), você pode gastar uma quantidade qualquer de Pontos de Esperança e rolar um número equivalente de d6. Se tirar 6 em qualquer dado, a habilidade pode ser usada novamente."
    },
    {
      "id": "card_064",
      "name": "Intocável",
      "domain": "Falange",
      "level": 1,
      "type": "Talento",
      "recall": 1,
      "desc": "Receba um bônus na Evasão igual à metade da sua Agilidade."
    },
    {
      "id": "card_065",
      "name": "Movimento Ligeiro",
      "domain": "Falange",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Uma vez por descanso, marque 1 PF para se deslocar para qualquer lugar em alcance distante sem precisar de um teste de Agilidade. Se terminar esse movimento em alcance corpo a corpo de um adversário e imediatamente atacá-lo, você ganha um bônus de +1 no teste de ataque."
    },
    {
      "id": "card_066",
      "name": "Um Passo à Frente",
      "domain": "Falange",
      "level": 1,
      "type": "Talento",
      "recall": 1,
      "desc": "Quando você é alvo de um ataque originado de um ponto fora de alcance corpo a corpo, você pode marcar 1 Ponto de Fadiga para rolar 1d4 e receber um bônus igual ao resultado na sua Evasão contra este ataque."
    },
    {
      "id": "card_067",
      "name": "Aproximação Estratégica",
      "domain": "Falange",
      "level": 2,
      "type": "Talento",
      "recall": 1,
      "desc": "Após um descanso longo, coloque um número de marcadores igual ao seu Conhecimento nesta carta (mínimo de 1). Na primeira vez que você se mover para ficar próximo de um adversário e atacá-lo, você pode gastar um marcador para escolher uma das opções abaixo: • Você faz o ataque com vantagem; • Você recupera 1 Ponto de Fadiga de um aliado CaC ao adversário; • Você soma 1d8 à rolagem de dano. Após um descanso longo, marcadores não utilizados são perdidos."
    },
    {
      "id": "card_068",
      "name": "Ferocidade",
      "domain": "Falange",
      "level": 2,
      "type": "Talento",
      "recall": 2,
      "desc": "Ao fazer com que um adversário marque 1 ou mais Pontos de Vida, você pode gastar 2 Pontos de Esperança para aumentar sua Evasão em um número igual à quantidade de PV que ele marcou. Esse bônus dura até o término do próximo ataque feito contra você."
    },
    {
      "id": "card_069",
      "name": "Resistir",
      "domain": "Falange",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Ao marcar 1 Ponto de Armadura para reduzir o dano sofrido, você pode marcar 1 Ponto de Fadiga para marcar 1 Ponto de Armadura adicional."
    },
    {
      "id": "card_070",
      "name": "Táticas",
      "domain": "Falange",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Ao prestar ajuda a um aliado, você pode gastar 1 Ponto de Esperança para somar uma de suas Experiências à rolagem, junto ao seu dado de vantagem. Ao fazer um teste em dupla, você pode usar 1d20 como seu Dado de Esperança."
    },
    {
      "id": "card_071",
      "name": "Impulso",
      "domain": "Falange",
      "level": 4,
      "type": "Talento",
      "recall": 1,
      "desc": "Marque 1 Ponto de Fadiga para usar um aliado próximo voluntário como impulso para se lançar no ar e fazer um ataque aéreo contra um alvo distante. 333Apêndice: Cartas de Domínio Você tem vantagem no ataque, soma 1d10 à rolagem de dano e termina seu movimento corpo a corpo ao alvo."
    },
    {
      "id": "card_072",
      "name": "Redirecionar",
      "domain": "Falange",
      "level": 4,
      "type": "Talento",
      "recall": 1,
      "desc": "Quando um ataque originado de um ponto além do alcance corpo a corpo falha contra você, role um número de d6 igual à sua Proficiência. Se tirar 6 em qualquer dado, você pode marcar 1 Ponto de Fadiga para redirecionar o ataque, fazendo-o causar dano a um adversário muito próximo."
    },
    {
      "id": "card_073",
      "name": "Conhece Teu Inimigo",
      "domain": "Falange",
      "level": 5,
      "type": "Talento",
      "recall": 1,
      "desc": "Enquanto estiver observando uma criatura, você pode fazer um teste de Instinto contra ela. Em um sucesso, gaste 1 Ponto de Esperança e pergunte ao mestre uma das seguintes informações a respeito dela: • PV e PF restantes; • Dificuldade e limiares de dano; • Táticas e dados de dano padrão; • Habilidades e Experiências. Além disso, em um sucesso, você pode marcar 1 PF para fazer o mestre perder 1 Ponto de Medo."
    },
    {
      "id": "card_074",
      "name": "Golpe Pessoal",
      "domain": "Falange",
      "level": 5,
      "type": "Talento",
      "recall": 1,
      "desc": "Você tem um golpe icônico de combate. Descreva-o e dê um nome a ele. Uma vez por descanso, ao utilizá-lo como parte de uma ação, você pode rolar 1d20 como seu Dado de Esperança. Em um sucesso, recupere 1 Ponto de Fadiga."
    },
    {
      "id": "card_075",
      "name": "Contra-ataque Rápido",
      "domain": "Falange",
      "level": 6,
      "type": "Talento",
      "recall": 0,
      "desc": "Quando um ataque originado de um ponto em alcance corpo a corpo falha contra você, você pode marcar 1 Ponto de Fadiga e aproveitar a oportunidade para causar o dano de uma de suas armas ativas ao atacante."
    },
    {
      "id": "card_076",
      "name": "Recuperação",
      "domain": "Falange",
      "level": 6,
      "type": "Talento",
      "recall": 1,
      "desc": "Durante um descanso curto, você pode escolher um movimento de repouso de descanso longo. Você pode gastar 1 Ponto de Esperança para permitir que um aliado também faça isso."
    },
    {
      "id": "card_077",
      "name": "Dom da Falange",
      "domain": "Falange",
      "level": 7,
      "type": "Talento",
      "recall": 2,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Falange, receba os seguintes benefícios: • Bônus de +1 na Agilidade; • Uma vez por descanso, você pode gastar 3 Pontos de Esperança para fazer com que um ataque bem-sucedido contra você falhe."
    },
    {
      "id": "card_078",
      "name": "Acuidade Cruel",
      "domain": "Falange",
      "level": 7,
      "type": "Talento",
      "recall": 1,
      "desc": "Ao acertar um ataque com uma arma, receba um bônus igual à sua Acuidade ou Agilidade na rolagem de dano."
    },
    {
      "id": "card_079",
      "name": "Amontoar",
      "domain": "Falange",
      "level": 8,
      "type": "Talento",
      "recall": 1,
      "desc": "Faça um teste de Agilidade contra todos os alvos próximos. Gaste 1 Ponto de Esperança para mover os alvos que você acerta, bem como quaisquer aliados próximos voluntários, para outro ponto em alcance próximo."
    },
    {
      "id": "card_080",
      "name": "Golpe Debilitante",
      "domain": "Falange",
      "level": 8,
      "type": "Talento",
      "recall": 3,
      "desc": "Ao acertar um ataque, você pode marcar 1 PF para fazer com que o próximo ataque bem-sucedido contra o mesmo alvo cause 2d12 de dano adicional."
    },
    {
      "id": "card_081",
      "name": "Quase Lá",
      "domain": "Falange",
      "level": 9,
      "type": "Talento",
      "recall": 1,
      "desc": "Se tiver 2 PV ou menos desmarcados, você não sofre dano menor."
    },
    {
      "id": "card_082",
      "name": "Ataque Fragmentado",
      "domain": "Falange",
      "level": 9,
      "type": "Talento",
      "recall": 3,
      "desc": "Gaste 1 Ponto de Esperança e faça um ataque contra todos os adversários no alcance de sua arma. Uma vez por descanso longo, em um sucesso contra qualquer um dos alvos, some todo o dano causado e em seguida o redistribua como quiser entre os alvos atingidos. Ao causar dano a um alvo, role um dado de dano adicional e some o resultado dele ao dano causado a esse alvo."
    },
    {
      "id": "card_083",
      "name": "Passo Célere",
      "domain": "Falange",
      "level": 10,
      "type": "Talento",
      "recall": 2,
      "desc": "Quando um ataque falha contra você, recupere 1 Ponto de Fadiga. Se não puder recuperar PF, receba 1 Ponto de Esperança."
    },
    {
      "id": "card_084",
      "name": "Trajeto Mortal",
      "domain": "Falange",
      "level": 10,
      "type": "Talento",
      "recall": 1,
      "desc": "Gaste 3 Pontos de Esperança para percorrer o campo de batalha em linha reta até um ponto em alcance distante, fazendo um ataque contra todos os adversários no alcance da sua arma ao longo do caminho percorrido. Escolha a ordem na qual o dano é causado aos alvos atingidos. Para o primeiro alvo, role o dano de sua arma com +1 de bônus na Proficiência. Depois disso, remova um dado do teste de dano e cause o dano restante ao próximo alvo. Continue removendo um dado para cada alvo subsequente até que não tenha mais dados de dano ou adversários. Você não pode escolher o mesmo alvo mais de uma vez por ataque."
    },
    {
      "id": "card_085",
      "name": "Dissimulação",
      "domain": "Graça",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Gaste 1 Ponto de Esperança para receber vantagem em um teste para enganar ou fazer alguém acreditar em uma mentira que você contar."
    },
    {
      "id": "card_086",
      "name": "Enfeitiçar",
      "domain": "Graça",
      "level": 1,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Faça um teste de conjuração contra um alvo próximo. Em um sucesso, ele fica temporariamente Enfeitiçado. Enquanto estiver Enfeitiçado, a atenção do alvo se fixa em você. Ocampo de visão dele se estreita e todos os sons além da sua voz são abafados. Uma vez por descanso, você pode marcar 1 Ponto de Fadiga para forçar o alvo Enfeitiçado a marcar 1 PF também."
    },
    {
      "id": "card_087",
      "name": "Palavras Inspiradoras",
      "domain": "Graça",
      "level": 1,
      "type": "Talento",
      "recall": 1,
      "desc": "Suas palavras são imbuídas de poder. Após um descanso longo, coloque um número de marcadores igual à sua Presença nesta carta. Ao falar com um aliado, você pode gastar um marcador desta carta para dar a ele um benefício dentre os seguintes: • Seu aliado recupera 1 PF; • Seu aliado recupera 1 PV; • Seu aliado recebe 1 Ponto de Esperança. Após um descanso longo, marcadores não utilizados são perdidos."
    },
    {
      "id": "card_088",
      "name": "Insolência",
      "domain": "Graça",
      "level": 2,
      "type": "Talento",
      "recall": 2,
      "desc": "Ao insultar ou provocar um alvo distante, faça um teste de Presença contra ele. Uma vez por descanso, em um sucesso, role um número de d4 igual à sua Proficiência. Oalvo deve marcar um número de Pontos de Fadiga igual ao maior resultado obtido."
    },
    {
      "id": "card_089",
      "name": "Não Minta para Mim",
      "domain": "Graça",
      "level": 2,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo muito próximo. Em um sucesso, ele não pode mentir para você enquanto estiver em alcance próximo, porém não é obrigado a falar. Se você fizer uma pergunta e ele se recusar a responder, ele deve marcar 1 Ponto de Fadiga e o efeito termina. Oalvo em geral não está ciente de que este feitiço foi conjurado sobre ele até que fale uma verdade contra sua vontade."
    },
    {
      "id": "card_090",
      "name": "Invisibilidade",
      "domain": "Graça",
      "level": 3,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (10). Em um sucesso, marque 1 Ponto de Fadiga e deixe você ou um aliado corpo a corpo Invisível. Uma criatura Invisível só pode ser vista por meios mágicos e testes de ataque contra ela são feitos com desvantagem. Coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Quando a criatura Invisível faz uma ação, gaste um marcador desta carta. Após o término da ação que consumiu o último marcador, o efeito termina. Você pode manter apenas uma criatura sob efeito de Invisibilidade por vez."
    },
    {
      "id": "card_091",
      "name": "Lampejo Hipnótico",
      "domain": "Graça",
      "level": 3,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra todos os adversários próximos na sua frente. Uma vez por descanso, em um sucesso, crie lampejos ilusórios de cores e luzes que deixam os alvos atingidos temporariamente Atordoados e os força a marcar 1 PF. Enquanto estiverem Atordoados, os alvos não podem usar reações e não podem fazer quaisquer outras ações até que se recuperem desta condição."
    },
    {
      "id": "card_092",
      "name": "Espionar",
      "domain": "Graça",
      "level": 4,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Escolha um alvo muito distante. Você pode ver e ouvir pelos olhos e ouvidos dele. Você pode escolher entre usar seus próprios sentidos ou os do alvo à vontade até seu próximo descanso ou até você conjurar outro feitiço."
    },
    {
      "id": "card_093",
      "name": "Palavras Tranquilizantes",
      "domain": "Graça",
      "level": 4,
      "type": "Talento",
      "recall": 1,
      "desc": "Durante um descanso curto, ao passar um tempo amparando outro personagem por meio do movimento de repouso Tratar Ferimentos, recupere 1 Ponto de Vida adicional desse personagem. Ao fazer isso, você também recupera 2 Pontos de Vida."
    },
    {
      "id": "card_094",
      "name": "Palavras de Discórdia",
      "domain": "Graça",
      "level": 5,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Sussurre palavras de discórdia para um adversário corpo a corpo e faça um teste de conjuração (13). Em um sucesso, o alvo deve marcar 1 Ponto de Fadiga e atacar outro adversário em vez de você ou seus aliados. Após concluir o ataque, o alvo percebe o que aconteceu. Na próxima vez que conjurar Palavras de Discórdia sobre ele, você sofre uma penalidade de –5 no teste de conjuração."
    },
    {
      "id": "card_095",
      "name": "Sondar Pensamentos",
      "domain": "Graça",
      "level": 5,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Você pode espionar a mente dos outros. Gaste 1 Ponto de Esperança para ler pensamentos vagos e superficiais de um alvo distante. Faça um teste de conjuração contra o alvo para sondar pensamentos profundos e escondidos. Se rolar com Medo, a critério do mestre, o alvo pode perceber que você está lendo a mente dele."
    },
    {
      "id": "card_096",
      "name": "Jamais Esquecido",
      "domain": "Graça",
      "level": 6,
      "type": "Talento",
      "recall": 2,
      "desc": "Ao marcar 1 ou mais Pontos de Vida devido a um ataque, você pode marcar 1 Ponto de Fadiga para colocar um número de marcadores nesta carta igual ao número de PV marcados. Para cada marcador nesta carta, você recebe um bônus de +5 na rolagem de dano do próximo ataque que você acertar. Em seguida, zere todos os marcadores."
    },
    {
      "id": "card_097",
      "name": "Partilhar o Fardo",
      "domain": "Graça",
      "level": 6,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Uma vez por descanso, absorva a Fadiga de uma criatura corpo a corpo voluntária. Oalvo descreve quais conhecimentos ou emoções particulares são transferidos da mente dele para a sua. Transfira qualquer número de PF do alvo para você e em seguida receba 1 Ponto de Esperança para cada PF transferido."
    },
    {
      "id": "card_098",
      "name": "Carisma Infinito",
      "domain": "Graça",
      "level": 7,
      "type": "Talento",
      "recall": 1,
      "desc": "Após fazer um teste para obter favores, mentir ou persuadir, você pode gastar 1 Ponto de Esperança para rolar novamente seu Dado de Esperança ou Medo."
    },
    {
      "id": "card_099",
      "name": "Dom da Graça",
      "domain": "Graça",
      "level": 7,
      "type": "Talento",
      "recall": 2,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Graça, receba os seguintes benefícios: • Você pode marcar 1 PA em vez de 1 PF; • Quando for fazer com que um alvo marque PV, você pode forçá-lo a marcar um número equivalente de PF em vez disso."
    },
    {
      "id": "card_100",
      "name": "Enfeitiçar em Massa",
      "domain": "Graça",
      "level": 8,
      "type": "Feitiço",
      "recall": 3,
      "desc": "Faça um teste de conjuração contra todos os alvos distantes. Alvos atingidos ficam temporariamente Enfeitiçados. Enquanto um alvo estiver Enfeitiçado, a atenção dele se fixa em você. Ocampo de visão dele se estreita e todos os sons além da sua voz são abafados. Marque 1 Ponto de Fadiga para forçar todos os alvos Enfeitiçados a marcarem 1 PF, encerrando este feitiço."
    },
    {
      "id": "card_101",
      "name": "Projeção Astral",
      "domain": "Graça",
      "level": 8,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Uma vez por descanso longo, marque 1 Ponto de Fadiga para projetar uma cópia de si mesmo que pode aparecer em qualquer lugar no qual você já tenha estado anteriormente. Você pode ver e ouvir através da projeção e pode afetar o mundo como se você estivesse no lugar dela. Uma criatura que investigue a projeção pode discernir sua origem mágica. Esse efeito dura até seu próximo descanso ou até sua projeção sofrer qualquer dano."
    },
    {
      "id": "card_102",
      "name": "Imitador",
      "domain": "Graça",
      "level": 9,
      "type": "Feitiço",
      "recall": 3,
      "desc": "Uma vez por descanso longo, esta carta pode imitar as habilidades de outra carta de domínio de 8º nível ou menor na mão de outro jogador. Gaste uma quantidade de Esperança igual à metade do nível da carta para ter acesso à habilidade. Acópia permanece até seu próximo descanso ou até o outro jogador colocar a carta original na reserva. 335Apêndice: Cartas de Domínio"
    },
    {
      "id": "card_103",
      "name": "Mestre do Ofício",
      "domain": "Graça",
      "level": 9,
      "type": "Talento",
      "recall": 0,
      "desc": "Receba um bônus permanente de +2 em duas de suas Experiências, ou +3 em apenas uma. Em seguida, coloque esta carta na sua reserva permanentemente."
    },
    {
      "id": "card_104",
      "name": "Em Dobro",
      "domain": "Graça",
      "level": 10,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Quando um aliado próximo causa dano a um adversário, você pode fazer um teste de conjuração contra esse mesmo alvo. Em um sucesso, você causa o mesmo dano que seu aliado causou. Se você rolar um sucesso com Medo, coloque esta carta na reserva."
    },
    {
      "id": "card_105",
      "name": "Notoriedade",
      "domain": "Graça",
      "level": 10,
      "type": "Talento",
      "recall": 0,
      "desc": "As pessoas sabem quem você é e o que já fez; por isso, o tratam de forma diferente. Ao se aproveitar de sua notoriedade para conseguir o que quer, você pode marcar 1 Ponto de Fadiga antes do teste para receber um bônus de +10 no resultado. Onde quer que vá, você obtém comida e bebida grátis, e o preço das outras mercadorias que você compra diminui em uma bolsa de ouro (até o mínimo de um punhado). Esta carta não conta para o limite de 5 cartas de domínio na sua mão e não pode ser colocada na reserva."
    },
    {
      "id": "card_106",
      "name": "Levante-se",
      "domain": "Lâmina",
      "level": 1,
      "type": "Talento",
      "recall": 1,
      "desc": "Ao sofrer dano grave, você pode marcar 1 Ponto de Fadiga para reduzir a gravidade em um limiar."
    },
    {
      "id": "card_107",
      "name": "Não o Suficiente",
      "domain": "Lâmina",
      "level": 1,
      "type": "Talento",
      "recall": 1,
      "desc": "Ao rolar dados de dano, você pode rolar novamente quaisquer resultados 1 ou 2."
    },
    {
      "id": "card_108",
      "name": "Turbilhão",
      "domain": "Lâmina",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Quando acerta um ataque contra um alvo muito próximo, você pode gastar 1 Ponto de Esperança para usar este ataque contra todos os outros alvos Muito próximos. Todos os adversários adicionais que você acertar ao usar este talento sofrem metade do dano."
    },
    {
      "id": "card_109",
      "name": "Ataque Imprudente",
      "domain": "Lâmina",
      "level": 2,
      "type": "Talento",
      "recall": 1,
      "desc": "Marque 1 Ponto de Fadiga para receber vantagem em um teste de ataque."
    },
    {
      "id": "card_110",
      "name": "Fraternidade Marcial",
      "domain": "Lâmina",
      "level": 2,
      "type": "Talento",
      "recall": 1,
      "desc": "Uma vez por descanso longo, ao elogiar ou perguntar algo que alguém faz bem, vocês recebem 3 Pontos de Esperança."
    },
    {
      "id": "card_111",
      "name": "Mexa-se",
      "domain": "Lâmina",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Uma vez por descanso, quando uma criatura corpo a corpo for causar dano a você, você pode evitar o ataque e sair com segurança do alcance do inimigo."
    },
    {
      "id": "card_112",
      "name": "Versatilidade",
      "domain": "Lâmina",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Em vez de usar o atributo requerido por uma arma equipada, você pode usar um atributo diferente. Ao causar dano, você pode marcar 1 Ponto de Fadiga para usar o valor máximo de um de seus dados de dano."
    },
    {
      "id": "card_113",
      "name": "Armadura Fortificada",
      "domain": "Lâmina",
      "level": 4,
      "type": "Talento",
      "recall": 0,
      "desc": "Você recebe um bônus de +2 nos seus limiares de dano enquanto estiver usando armadura."
    },
    {
      "id": "card_114",
      "name": "Concentração Mortal",
      "domain": "Lâmina",
      "level": 4,
      "type": "Talento",
      "recall": 2,
      "desc": "Uma vez por descanso, você pode se concentrar totalmente em um alvo à sua escolha, recebendo um bônus de +1 em sua Proficiência. Esse bônus dura até você derrotar o alvo, atacar outra criatura ou a batalha terminar."
    },
    {
      "id": "card_115",
      "name": "Vantagem do Campeão",
      "domain": "Lâmina",
      "level": 5,
      "type": "Talento",
      "recall": 1,
      "desc": "Ao ter sucesso crítico em um ataque, você pode gastar até 3 Pontos de Esperança e escolher uma das opções a seguir para cada Ponto de Esperança gasto dessa forma: • Você recupera 1 Ponto de Vida; • Você recupera 1 Ponto de Armadura; • Oalvo deve marcar 1 PV adicional. Você não pode escolher a mesma opção mais de uma vez."
    },
    {
      "id": "card_116",
      "name": "Vitalidade",
      "domain": "Lâmina",
      "level": 5,
      "type": "Talento",
      "recall": 0,
      "desc": "Ao escolher esta carta, receba dois destes benefícios permanentemente: • 1 PF adicional; • 1 PV adicional; • Bônus de +2 em seus limiares de dano. Em seguida, coloque esta carta na sua reserva permanentemente."
    },
    {
      "id": "card_117",
      "name": "Calejado Pela Batalha",
      "domain": "Lâmina",
      "level": 6,
      "type": "Talento",
      "recall": 2,
      "desc": "Uma vez por descanso longo, quando for fazer um movimento de morte, você pode gastar 1 Ponto de Esperança para, em vez disso, recuperar 1 PV."
    },
    {
      "id": "card_118",
      "name": "Fúria",
      "domain": "Lâmina",
      "level": 6,
      "type": "Talento",
      "recall": 1,
      "desc": "Antes de fazer um ataque, você pode marcar 1 Ponto de Fadiga para receber um bônus igual ao dobro de sua Força na rolagem de dano. Você pode ativar este talento duas vezes por ataque."
    },
    {
      "id": "card_119",
      "name": "Dom da Lâmina",
      "domain": "Lâmina",
      "level": 7,
      "type": "Talento",
      "recall": 1,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Lâmina, receba os seguintes benefícios: • Bônus de +2 em testes de ataque; • Bônus de +4 no seu limiar de dano grave."
    },
    {
      "id": "card_120",
      "name": "Golpe de Raspão",
      "domain": "Lâmina",
      "level": 7,
      "type": "Talento",
      "recall": 1,
      "desc": "Quando erra um ataque, você pode marcar 1 Ponto de Fadiga para causar o dano da arma usando metade de sua Proficiência."
    },
    {
      "id": "card_121",
      "name": "Grito de Guerra",
      "domain": "Lâmina",
      "level": 8,
      "type": "Talento",
      "recall": 2,
      "desc": "Uma vez por descanso longo, enquanto se lança rumo ao perigo, você pode emitir um grito de guerra que inspira seus aliados. Cada aliado capaz de ouvilo recupera 1 Ponto de Fadiga e ganha 1 Ponto de Esperança. Além disso, seus aliados fazem testes de ataque com vantagem até que você ou algum aliado role uma falha com Medo."
    },
    {
      "id": "card_122",
      "name": "Frenesi",
      "domain": "Lâmina",
      "level": 8,
      "type": "Talento",
      "recall": 3,
      "desc": "Uma vez por descanso longo, você pode entrar Em Frenesi até que não haja mais adversários na sua linha de visão. Enquanto estiver Em Frenesi, você não pode usar PA, ganha um bônus de +10 em rolagens de dano e um bônus de +8 no seu limiar de dano grave."
    },
    {
      "id": "card_123",
      "name": "Golpe da Morte",
      "domain": "Lâmina",
      "level": 9,
      "type": "Talento",
      "recall": 3,
      "desc": "Uma vez por descanso longo, gaste 1 Ponto de Esperança para fazer um teste de ataque. Omestre informa contra quais alvos no alcance da arma o teste teria sucesso. Escolha um desses alvos e force-o a marcar 5 PV."
    },
    {
      "id": "card_124",
      "name": "Guerra e Glória",
      "domain": "Lâmina",
      "level": 9,
      "type": "Talento",
      "recall": 2,
      "desc": "Em um sucesso crítico ao atacar com uma arma, receba 1 Ponto de Esperança adicional ou recupere 1 Ponto de Fadiga adicional. Além disso, ao causar dano suficiente para derrotar um inimigo, receba 1 Ponto de Esperança ou recupere 1 PF."
    },
    {
      "id": "card_125",
      "name": "Monstro de Batalha",
      "domain": "Lâmina",
      "level": 10,
      "type": "Talento",
      "recall": 0,
      "desc": "Ao acertar um ataque contra um adversário, em vez de rolar o dano, você pode marcar 4 Pontos de Fadiga para forçar o alvo a marcar um número de PV igual ao número de PV que você tem marcados no momento."
    },
    {
      "id": "card_126",
      "name": "Massacrar",
      "domain": "Lâmina",
      "level": 10,
      "type": "Talento",
      "recall": 3,
      "desc": "Ao acertar um ataque com sua arma, você nunca causa dano abaixo do limiar de dano maior do alvo (ele sempre marca no mínimo 2 Pontos de Vida). Além disso, quando uma criatura no alcance da sua arma causa dano a um aliado com um ataque que não tem você como alvo, você pode marcar 1 PF para forçá-la a fazer um teste de reação (15). Se falhar, o alvo deve marcar 1 Ponto de Vida."
    },
    {
      "id": "card_127",
      "name": "Chuva de Lâminas",
      "domain": "Meia-noite",
      "level": 1,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Gaste 1 Ponto de Esperança para fazer um teste de conjuração e arremessar lâminas mágicas contra todos os alvos Muito próximos. Alvos atingidos sofrem d8+2 de dano mágico com sua Proficiência. Se um alvo atingido estiver Vulnerável, ele sofre 1d8 de dano adicional."
    },
    {
      "id": "card_128",
      "name": "Delinquente",
      "domain": "Meia-noite",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Você tem vantagem em testes para arrombar fechaduras não mágicas, desarmar armadilhas não mágicas ou roubar itens de um alvo (seja por meio da furtividade ou da força)."
    },
    {
      "id": "card_129",
      "name": "Disfarce Inquietante",
      "domain": "Meia-noite",
      "level": 1,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Quando tem alguns minutos para se preparar, você pode marcar 1 Ponto de Fadiga para tomar a forma de qualquer humanoide que você possa ver com clareza em sua mente. Enquanto estiver disfarçado dessa forma, você tem vantagem em testes de Presença para evitar ser descoberto. Coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Quando fizer uma ação enquanto estiver disfarçado, gaste um marcador. Após a ação que consumiu o último marcador, o efeito termina."
    },
    {
      "id": "card_130",
      "name": "Espírito da Meia-noite",
      "domain": "Meia-noite",
      "level": 2,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Gaste 1 Ponto de Esperança para invocar um espírito de tamanho humanoide que pode se mover ou carregar coisas para você até seu próximo descanso. Você também pode mandá-lo atacar um adversário. Ao fazer isso, faça um teste de conjuração contra um alvo muito distante. Em um sucesso, o espírito se move até ficar corpo a corpo ao alvo. Role um número de d6 igual ao seu atributo de conjuração e cause o resultado deles como dano mágico ao alvo. Oespírito então se dissipa. Você pode ter apenas um espírito por vez."
    },
    {
      "id": "card_131",
      "name": "Sombra Traiçoeira",
      "domain": "Meia-noite",
      "level": 2,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Faça um teste de conjuração contra todos os adversários Muito próximos. Alvos atingidos ficam temporariamente Imobilizados pela própria sombra no lugar em que estão."
    },
    {
      "id": "card_132",
      "name": "Estrangulamento",
      "domain": "Meia-noite",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Quando se posiciona atrás de uma criatura de tamanho similar ao seu, você pode marcar 1 Ponto de Fadiga para estrangulá-la, deixando-a temporariamente Vulnerável. Quando uma criatura ataca um alvo Vulnerável dessa forma, ela causa 2d6 de dano adicional."
    },
    {
      "id": "card_133",
      "name": "Véu da Noite",
      "domain": "Meia-noite",
      "level": 3,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (13). Em um sucesso, crie uma cortina de escuridão entre dois pontos em alcance distante. Apenas você pode enxergar através dessa escuridão. Você é considerado Escondido para adversários no outro lado da cortina e tem vantagem em testes de ataque feitos através da escuridão. Acortina dura até você conjurar outro feitiço."
    },
    {
      "id": "card_134",
      "name": "Glifo do Ocaso",
      "domain": "Meia-noite",
      "level": 4,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo muito próximo. Em um sucesso, gaste 1 Ponto de Esperança para conjurar um glifo sombrio sobre ele. Oglifo expõe os pontos fracos do alvo, reduzindo temporariamente sua Dificuldade em um valor igual ao seu Conhecimento (mínimo de 1)."
    },
    {
      "id": "card_135",
      "name": "Mestre da Furtividade",
      "domain": "Meia-noite",
      "level": 4,
      "type": "Talento",
      "recall": 0,
      "desc": "Ao rolar com Medo enquanto tenta se mover por uma área perigosa sem ser percebido, você pode marcar 1 PF para rolar com Esperança em vez disso. Se um aliado próximo também estiver tentando se mover sem ser percebido e rolar com Medo, você pode marcar 1 PF para mudar o resultado e fazê-lo rolar com Esperança. 337Apêndice: Cartas de Domínio"
    },
    {
      "id": "card_136",
      "name": "Recuo Espectral",
      "domain": "Meia-noite",
      "level": 5,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Gaste 1 Ponto de Esperança para ativar Recuo Espectral no local onde você está. Gaste mais 1 Ponto de Esperança a qualquer momento antes de seu próximo descanso para desaparecer da sua localização atual e reaparecer no local onde estava quando ativou Recuo Espectral. Depois que você reaparecer, este feitiço termina."
    },
    {
      "id": "card_137",
      "name": "Silêncio",
      "domain": "Meia-noite",
      "level": 5,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo próximo. Em um sucesso, gaste 1 Ponto de Esperança para conjurar um efeito mágico supressor sobre o alvo. Esse efeito afeta tudo em alcance muito próximo do alvo e o acompanha quando ele se move. Oalvo, e tudo mais na área afetada, fica Silenciado. Enquanto estiver Silenciado, o alvo não pode fazer barulho ou conjurar feitiços. Essa condição dura até o mestre gastar 1 Ponto de Medo no turno dele para encerrá-la, até você conjurar Silêncio novamente ou até você sofrer dano maior."
    },
    {
      "id": "card_138",
      "name": "Disfarce em Massa",
      "domain": "Meia-noite",
      "level": 6,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Quando tem alguns minutos de silêncio para se concentrar, você pode marcar 1 Ponto de Fadiga para alterar a aparência de todas as criaturas Próximas voluntárias. As novas formas devem ter estrutura corporal e tamanho semelhantes e podem ser tanto algo ou alguém que você já tenha visto quanto criação sua. Uma criatura disfarçada dessa forma tem vantagem em testes de Presença para evitar ser descoberta. Ative uma contagem regressiva (8). Ela diminui em virtude de uma consequência escolhida pelo mestre. Quando a consequência da contagem regressiva é ativada, o disfarce termina."
    },
    {
      "id": "card_139",
      "name": "Sussurros Sombrios",
      "domain": "Meia-noite",
      "level": 6,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Você pode se comunicar mentalmente com qualquer pessoa com a qual tenha tido contato físico. Uma vez que tenha aberto um canal de comunicação com o alvo, ele pode se comunicar com você da mesma forma. Além disso, você pode marcar 1 Ponto de Fadiga para fazer um teste de conjuração contra ele. Em um sucesso, você pode fazer uma das seguintes perguntas, que deve ser respondida pelo mestre: • Onde a pessoa está? • Oque ela está fazendo? • Do que ela tem medo? • Com o que ela mais se preocupa?"
    },
    {
      "id": "card_140",
      "name": "Dom da Meia-noite",
      "domain": "Meia-noite",
      "level": 7,
      "type": "Talento",
      "recall": 2,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Meia-noite, receba os seguintes benefícios: • Uma vez por descanso, se você tiver 0 Ponto de Esperança e o mestre for receber Medo, em vez disso, você pode receber 1 Ponto de Esperança; • Ao acertar um ataque, você pode marcar 1 Ponto de Fadiga para somar o resultado de seu Dado de Medo à rolagem de dano."
    },
    {
      "id": "card_141",
      "name": "Esvanecer",
      "domain": "Meia-noite",
      "level": 7,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Quando um ataque que causaria dano físico a você falha, você pode gastar 1 Ponto de Esperança para ficar Escondido em um invólucro de sombras e se teleportar para um ponto próximo do atacante. Você permanece Escondido até o próximo teste que fizer."
    },
    {
      "id": "card_142",
      "name": "Caçador Sombrio",
      "domain": "Meia-noite",
      "level": 8,
      "type": "Talento",
      "recall": 2,
      "desc": "Suas capacidades são aprimoradas quando você age nas sombras. Enquanto estiver na penumbra ou na escuridão, você recebe um bônus de +1 na Evasão e tem vantagem em testes de ataque."
    },
    {
      "id": "card_143",
      "name": "Carga Mágica",
      "domain": "Meia-noite",
      "level": 8,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Ao sofrer dano mágico, coloque um número de marcadores nesta carta igual ao número de PV marcados. Você pode acumular um número de marcadores igual ao seu atributo de conjuração. Quando acertar um ataque contra um alvo, você pode gastar um número qualquer de marcadores e somar uma quantidade equivalente de d6 à rolagem de dano."
    },
    {
      "id": "card_144",
      "name": "Terror Noturno",
      "domain": "Meia-noite",
      "level": 9,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Uma vez por descanso longo, escolha quaisquer alvos Muito próximos. Eles passam a ver você como uma horrorosa visão de pesadelo. Os alvos devem ter sucesso em um teste de reação (16) ou ficam temporariamente Horrorizados. Enquanto estiverem Horrorizados, eles ficam Vulneráveis. Roube uma quantidade de Medo do mestre igual ao número de alvos Horrorizados (até o máximo de acúmulos de Medo do mestre). Role um número de d6 igual à quantidade de Medo roubado e cause o resultado deles como dano a cada alvo Horrorizado. Em seguida, descarte todo o Medo que roubou."
    },
    {
      "id": "card_145",
      "name": "Tributo do Anoitecer",
      "domain": "Meia-noite",
      "level": 9,
      "type": "Talento",
      "recall": 1,
      "desc": "Escolha um alvo distante. Quando você tem sucesso em um teste que não resulta em uma rolagem de dano contra ele, coloque um marcador nesta carta. Ao causar dano contra esse alvo, gaste qualquer quantidade de marcadores e some um número equivalente de d12 à rolagem de dano. Você pode manter o Tributo do Anoitecer apenas sobre uma criatura por vez. Ao escolher um novo alvo ou fazer um descanso, marcadores não utilizados são perdidos."
    },
    {
      "id": "card_146",
      "name": "Eclipse",
      "domain": "Meia-noite",
      "level": 10,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (16). Uma vez por descanso longo, em um sucesso, faça com que toda a área em alcance distante caia em completa escuridão, na qual apenas você e seus aliados podem enxergar. Os testes de ataque contra você ou seus aliados têm desvantagem dentro dessa escuridão. Além disso, quando você ou um aliado tem um sucesso com Esperança contra um adversário dentro dessa área, o alvo deve marcar 1 Ponto de Fadiga. Este feitiço dura até o mestre gastar 1 Ponto de Medo no turno dele para encerrar o efeito ou até você sofrer dano grave."
    },
    {
      "id": "card_147",
      "name": "Espectro das Trevas",
      "domain": "Meia-noite",
      "level": 10,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Marque 1 Ponto de Fadiga para tornar-se Incorpóreo. Essa condição dura até você fazer um teste tendo outra criatura como alvo. Enquanto estiver Incorpóreo, você é imune a dano físico e pode flutuar e atravessar objetos sólidos. Outras criaturas ainda podem vê-lo nessa forma."
    },
    {
      "id": "card_148",
      "name": "Rastreador Talentoso",
      "domain": "Sabedoria",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Ao rastrear uma criatura ou grupo de criaturas com base nos sinais da passagem delas, você pode gastar qualquer quantidade de Pontos de Esperança e fazer um número equivalente destas perguntas ao mestre: • Para que direção ele(s) foi(foram)? • Há quanto tempo a criatura ou grupo passou por aqui? • Oque a criatura ou grupo fazia neste lugar? • Quantas criaturas havia? Ao encontrar os alvos rastreados dessa forma, você recebe um bônus de +1 na Evasão contra elas."
    },
    {
      "id": "card_149",
      "name": "Vinha Voraz",
      "domain": "Sabedoria",
      "level": 1,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo distante. Em um sucesso, raízes e vinhas saem do chão, causando 1d8+1 de dano físico e Imobilizando o alvo temporariamente. Além disso, em um sucesso, você pode gastar 1 Ponto de Esperança para temporariamente Imobilizar um adversário muito próximo do primeiro."
    },
    {
      "id": "card_150",
      "name": "Voz da Natureza",
      "domain": "Sabedoria",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Você fala o idioma do mundo natural. Quando quiser falar com as plantas e animais ao seu redor, faça um teste de Instinto (12). Em um sucesso, essas plantas ou animais fornecem a informação que conhecem. Se rolar com Medo, o conhecimento fornecido pode ser limitado ou ter um custo. Além disso, antes de fazer um teste de conjuração em um ambiente natural, você pode gastar 1 Ponto de Esperança para receber um bônus de +2 na rolagem."
    },
    {
      "id": "card_151",
      "name": "Conjurar Enxame",
      "domain": "Sabedoria",
      "level": 2,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Besouros Blindados de Tekaira: marque 1 PF para conjurar um enxame de besouros ao seu redor. Na próxima vez que sofrer dano, reduza a gravidade em um limiar. Você pode gastar 1 Ponto de Esperança para manter os besouros conjurados após sofrer dano. Vaga-Lumes: faça um teste de conjuração contra todos os adversários próximos. Gaste 1 Ponto de Esperança para causar 2d8+3 de dano mágico aos alvos atingidos."
    },
    {
      "id": "card_152",
      "name": "Familiar da Natureza",
      "domain": "Sabedoria",
      "level": 2,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Gaste 1 Ponto de Esperança para invocar um pequeno espírito da natureza ou criatura da floresta. Esse familiar fica ao seu lado até seu próximo descanso, até você conjurar Familiar da Natureza novamente ou até que ele seja alvo de um ataque. Ao gastar 1 Ponto de Esperança adicional, você pode invocar um familiar voador. Você pode se comunicar com ele, fazer um teste de conjuração para mandá-lo executar tarefas simples e marcar 1 PF para enxergar pelos olhos dele. Ao causar dano a um adversário corpo a corpo ao seu familiar, some 1d6 à rolagem de dano. 339Apêndice: Cartas de Domínio"
    },
    {
      "id": "card_153",
      "name": "Projétil Corrosivo",
      "domain": "Sabedoria",
      "level": 3,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo distante. Em um sucesso, cause d6+4 de dano mágico usando sua Proficiência. Além disso, marque 2 ou mais Pontos de Fadiga para deixá-lo permanentemente Corroído. Um alvo Corroído sofre uma penalidade de –1 na Dificuldade para cada 2 Pontos de Fadiga que você gastou. Essa condição é cumulativa."
    },
    {
      "id": "card_154",
      "name": "Tronco Descomunal",
      "domain": "Sabedoria",
      "level": 3,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Uma vez por descanso, você pode conjurar um tronco espesso, retorcido e fácil de escalar em um ponto em alcance próximo. Aaltura dele pode ser equivalente ao alcance distante. Marque 1 Ponto de Fadiga para usar este feitiço como um ataque. Faça um teste de conjuração contra um adversário ou grupo de adversários próximo. Otronco irrompe, lançando os alvos no ar e derrubando-os, causando d8 de dano físico usando sua Proficiência."
    },
    {
      "id": "card_155",
      "name": "Campo Curativo",
      "domain": "Sabedoria",
      "level": 4,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Uma vez por descanso longo, você pode conjurar um campo de plantas curativas ao seu redor. Toda a área em alcance próximo irrompe em vida e natureza vibrante, permitindo que você e todos os aliados nessa área recuperem 1 Ponto de Vida. Gaste 2 Pontos de Esperança para curar 2 Pontos de Vida em vez de 1."
    },
    {
      "id": "card_156",
      "name": "Constrição Mortal",
      "domain": "Sabedoria",
      "level": 4,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração contra um alvo próximo e escolha uma das seguintes opções: • Você puxa o alvo para um ponto corpo a corpo ou puxa a si mesmo para um ponto corpo a corpo a ele; • Você constringe o alvo e o força a marcar 2 Pontos de Fadiga; • Todos os adversários entre você e o alvo devem ter sucesso em um teste de reação (13) ou são atingidos por vinhas e sofrem 3d6+2 de dano fís. Em um sucesso, vinhas saem de suas mãos, causando o efeito escolhido e Imobilizando o alvo temporariamente."
    },
    {
      "id": "card_157",
      "name": "Fortaleza Selvagem",
      "domain": "Sabedoria",
      "level": 5,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (13). Em um sucesso, gaste 2 Pontos de Esperança para fazer crescer uma barricada natural em formato de domo na qual você e um aliado podem buscar cobertura. Uma criatura dentro do domo não pode atacar nem ser alvo de ataques. Ataques feitos contra o domo acertam automaticamente. Odomo tem 3 PV (coloque marcadores nesta carta para representá-los) e tem 15/30 como seus limiares de dano."
    },
    {
      "id": "card_158",
      "name": "Pele de Espinhos",
      "domain": "Sabedoria",
      "level": 5,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Uma vez por descanso, gaste 1 Ponto de Esperança para fazer com que espinhos brotem de todo o seu corpo. Ao fazer isso, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Ao sofrer dano, você pode gastar qualquer quantidade de marcadores e rolar um número equivalente de d6. Reduza o dano sofrido em um número igual à soma dos resultados. Se estiver corpo a corpo ao atacante, cause a mesma quantidade de dano a ele. Após um descanso, marcadores não utilizados são perdidos."
    },
    {
      "id": "card_159",
      "name": "Coletor",
      "domain": "Sabedoria",
      "level": 6,
      "type": "Talento",
      "recall": 1,
      "desc": "Como um movimento de repouso adicional que você pode escolher, role 1d6 para descobrir o que você coleta. Colabore com o mestre para descrever esse item e adicione-o ao seu inventário como um consumível. Seu grupo pode carregar no máximo cinco consumíveis coletados por vez. 1. Um alimento único (recupera 2 Pontos de Fadiga); 2. Uma bela relíquia (receba 2 Pontos de Esperança); 3. Uma runa arcana (+2 em um teste de conjuração); 4. Um frasco curativo (recupera 2 PV); 5. Um talismã da sorte (role qualquer dado novamente); 6. Escolha uma das opções acima."
    },
    {
      "id": "card_160",
      "name": "Conjurar Montarias",
      "domain": "Sabedoria",
      "level": 6,
      "type": "Feitiço",
      "recall": 0,
      "desc": "Gaste qualquer quantidade de Pontos de Esperança para conjurar um número equivalente de montarias (como cavalos, camelos ou elefantes) que você e seus aliados podem usar até seu próximo descanso longo ou até que as montarias sofram dano. As montarias dobram sua velocidade de viagem por terra e, quando em perigo, permitem que você se mova para um ponto em alcance distante sem precisar de teste. Criaturas sobre as montarias sofrem uma penalidade de –2 em testes de ataque e ganham +2 de bônus nas rolagens de dano."
    },
    {
      "id": "card_161",
      "name": "Aspecto Selvagem",
      "domain": "Sabedoria",
      "level": 7,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Uma vez por descanso longo, marque 1 Ponto de Fadiga para canalizar a natureza ao seu redor e aprimorar a si mesmo. Descreva como sua aparência muda e, em seguida, coloque 1d6 nesta carta, com o 1 virado para cima. Enquanto o Dado de Aspecto Selvagem estiver ativo, você soma seu valor a todos seus testes. Após somar seu valor a um teste, aumente o valor do dado em 1. Se o valor do dado for ultrapassar 6, ou se você fizer um descanso, essa forma termina e você deve marcar 1 Ponto de Fadiga adicional."
    },
    {
      "id": "card_162",
      "name": "Dom da Sabedoria",
      "domain": "Sabedoria",
      "level": 7,
      "type": "Talento",
      "recall": 2,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Sabedoria, receba os seguintes benefícios: • Enquanto estiver em um ambiente natural, você ganha um bônus de +2 em testes de conjuração; • Uma vez por descanso, você pode dobrar sua Agilidade ou Instinto ao fazer um teste que use esse atributo. Você deve fazer isso antes de rolar os dados."
    },
    {
      "id": "card_163",
      "name": "Barreira Revigorante",
      "domain": "Sabedoria",
      "level": 8,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (15). Uma vez por descanso, em um sucesso, crie uma barreira temporária de energia protetora que fica Muito Próxima de você. Você e todos os aliados que estão dentro da barreira quando este feitiço é conjurado recuperam 1d4 PV. Enquanto a barreira estiver de pé, você e todos os aliados no interior dela têm resistência a dano físico oriundo do lado de fora. Quando você se move, a barreira se move com você."
    },
    {
      "id": "card_164",
      "name": "Espíritos da Floresta",
      "domain": "Sabedoria",
      "level": 8,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Faça um teste de conjuração (13). Em um sucesso, gaste qualquer quantidade de Pontos de Esperança para criar um número equivalente de espíritos da floresta. Todos surgem em pontos à sua escolha em alcance distante e fornecem os seguintes benefícios: • Seus aliados recebem um bônus de +3 em testes de ataque contra adversários CaC a um espírito; • Se um aliado marcar 1 Ponto de Armadura enquanto estiver CaC a um dos espíritos, ele pode marcar 1 Ponto de Armadura adicional. Após conceder um benefício ou sofrer qualquer dano, um espírito desaparece."
    },
    {
      "id": "card_165",
      "name": "Santuário Selvagem",
      "domain": "Sabedoria",
      "level": 9,
      "type": "Talento",
      "recall": 2,
      "desc": "Após um descanso longo, coloque uma quantidade de marcadores nesta carta igual ao número de cartas do domínio da Sabedoria na sua mão e reserva. Quando fizer um teste de conjuração, você pode gastar qualquer número de marcadores após o teste para receber um bônus de +1 por marcador. Ao ter sucesso crítico em um teste de conjuração para um feitiço do domínio da Sabedoria, receba um marcador. Após o próximo descanso longo, marcadores não utilizados são perdidos."
    },
    {
      "id": "card_166",
      "name": "Soberania Vegetal",
      "domain": "Sabedoria",
      "level": 9,
      "type": "Feitiço",
      "recall": 1,
      "desc": "Faça um teste de conjuração (18). Uma vez por descanso longo, em um sucesso, você remodela o mundo natural, alterando a flora em qualquer ponto em alcance distante. Por exemplo, você pode fazer árvores brotarem instantaneamente, criar um caminho através de vegetação densa ou erguer uma muralha de raízes."
    },
    {
      "id": "card_167",
      "name": "Força da Natureza",
      "domain": "Sabedoria",
      "level": 10,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Marque 1 Ponto de Fadiga para se transformar em um grande espírito da natureza, recebendo os seguintes benefícios: • Ao ter sucesso em um teste de ataque ou conjuração, receba +10 de bônus na rolagem de dano; • Ao causar dano suficiente para derrotar uma criatura Próxima, você a absorve e recupera 1 PA; • Você não pode ser Imobilizado. Antes de fazer um teste, você deve gastar 1 Ponto de Esperança. Se não puder fazer isso, volta à forma normal."
    },
    {
      "id": "card_168",
      "name": "Tempestade",
      "domain": "Sabedoria",
      "level": 10,
      "type": "Feitiço",
      "recall": 2,
      "desc": "Escolha um dos tipos de tempestade abaixo e faça um teste de conjuração contra todos os alvos distantes. Alvos atingidos sofrem os efeitos até o mestre gastar 1 Ponto de Medo no turno dele para encerrar este feitiço. • Nevasca: causa 2d20+8 de dano mágico e deixa os alvos temporariamente Vulneráveis. • Furacão: causa 3d10+10 de dano mágico. Escolha uma direção para a qual o vento sopra. Alvos não podem se mover contra o vento. • Tempestade de Areia: cause 5d6+9 de dano mágico. Ataques oriundos de um ponto além do alcance corpo a corpo têm desvantagem."
    },
    {
      "id": "card_169",
      "name": "Alor Armadura Corporal",
      "domain": "Valor",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Enquanto não equipar uma armadura, você tem Armadura base igual a 3 + sua Força e usa estes limiares de dano base: • 1º patamar: 9/19; • 2º patamar: 11/24; • 3º patamar: 13/31; • 4º patamar: 15/38."
    },
    {
      "id": "card_170",
      "name": "Imposição",
      "domain": "Valor",
      "level": 1,
      "type": "Talento",
      "recall": 0,
      "desc": "Ataque um alvo corpo a corpo com sua arma principal. Em um sucesso, você causa dano e o empurra para um ponto em alcance próximo. Em um sucesso com Esperança, acrescente 1d6 à rolagem de dano. Além disso, gaste 1 Ponto de Esperança para deixá-lo temporariamente Vulnerável."
    },
    {
      "id": "card_171",
      "name": "Sou Seu Escudo",
      "domain": "Valor",
      "level": 1,
      "type": "Talento",
      "recall": 1,
      "desc": "Quando um aliado muito próximo for sofrer dano, você pode marcar 1 Ponto de Fadiga para prostrar-se no caminho e virar o alvo do ataque no lugar dele. Ao sofrer dano desse ataque, você pode marcar um número qualquer de Pontos de Armadura."
    },
    {
      "id": "card_172",
      "name": "Força Esmagadora",
      "domain": "Valor",
      "level": 2,
      "type": "Talento",
      "recall": 1,
      "desc": "Você usa toda sua força física em um combate. Ao acertar um ataque usando uma arma com alcance corpo a corpo, receba um bônus igual à sua Força na rolagem de dano."
    },
    {
      "id": "card_173",
      "name": "Presença Corajosa",
      "domain": "Valor",
      "level": 2,
      "type": "Talento",
      "recall": 0,
      "desc": "Ao fazer um teste de Presença, você pode gastar 1 Ponto de Esperança para somar sua Força à rolagem. Além disso, uma vez por descanso, quando for sofrer uma condição, você pode descrever como sua Presença Corajosa ajuda na situação e impede que você sofra a condição."
    },
    {
      "id": "card_174",
      "name": "Inspiração Crítica",
      "domain": "Valor",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Uma vez por descanso, quando você obtém um sucesso crítico em um ataque, todos os aliados Muito próximos podem recuperar 1 PF ou receber 1 Ponto de Esperança."
    },
    {
      "id": "card_175",
      "name": "Palavras de Conforto",
      "domain": "Valor",
      "level": 3,
      "type": "Talento",
      "recall": 1,
      "desc": "Uma vez por descanso longo, quando você consola ou inspira um aliado que falhou em um teste, vocês dois podem recuperar 2 Pontos de Fadiga cada."
    },
    {
      "id": "card_176",
      "name": "Bastião",
      "domain": "Valor",
      "level": 4,
      "type": "Talento",
      "recall": 2,
      "desc": "Quando um aliado próximo falhar em um teste, você pode gastar 2 Pontos de Esperança para permitir que ele role novamente o Dado de Medo ou de Esperança."
    },
    {
      "id": "card_177",
      "name": "Incitar",
      "domain": "Valor",
      "level": 4,
      "type": "Talento",
      "recall": 1,
      "desc": "Descreva como você provoca um alvo próximo. Em seguida, faça um teste de Presença contra ele. Em um sucesso, o alvo deve marcar 1 PF e, na próxima vez que o mestre colocá-lo em foco, ele deve atacar você com desvantagem. 341Apêndice: Cartas de Domínio"
    },
    {
      "id": "card_178",
      "name": "Armeiro",
      "domain": "Valor",
      "level": 5,
      "type": "Talento",
      "recall": 1,
      "desc": "Você recebe um bônus de +1 na Armadura enquanto estiver usando armadura. Ao escolher Reparar Armadura como movimento de repouso durante um descanso, seus aliados também recuperam 1 Ponto de Armadura."
    },
    {
      "id": "card_179",
      "name": "Golpe Inspirador",
      "domain": "Valor",
      "level": 5,
      "type": "Talento",
      "recall": 1,
      "desc": "Uma vez por descanso, ao ter sucesso crítico em um ataque, você e todos os aliados que possam vê-lo ou ouvi-lo podem recuperar 1 Ponto de Vida ou 1d4 Pontos de Fadiga."
    },
    {
      "id": "card_180",
      "name": "Altivez",
      "domain": "Valor",
      "level": 6,
      "type": "Talento",
      "recall": 2,
      "desc": "Receba um bônus igual à sua Proficiência no seu limiar grave. Ao marcar 1 ou mais PV devido a um ataque, recupere 1 Ponto de Fadiga."
    },
    {
      "id": "card_181",
      "name": "Inevitável",
      "domain": "Valor",
      "level": 6,
      "type": "Talento",
      "recall": 1,
      "desc": "Ao falhar em um teste, seu próximo teste é feito com vantagem."
    },
    {
      "id": "card_182",
      "name": "Desprezar Fraqueza",
      "domain": "Valor",
      "level": 7,
      "type": "Talento",
      "recall": 1,
      "desc": "Quando sofrer dano, você pode marcar 1 Ponto de Fadiga para reduzir a gravidade do dano em um limiar. Ao fazer isso, role 1d6. Se tirar 3 ou menos, coloque esta carta na reserva."
    },
    {
      "id": "card_183",
      "name": "Dom do Valor",
      "domain": "Valor",
      "level": 7,
      "type": "Talento",
      "recall": 1,
      "desc": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Valor, receba os seguintes benefícios: • Bônus de +1 na Armadura; • Ao marcar 1 ou mais Pontos de Vida sem marcar Pontos de Armadura, recupere 1 PA."
    },
    {
      "id": "card_184",
      "name": "Abalo Sísmico",
      "domain": "Valor",
      "level": 8,
      "type": "Talento",
      "recall": 2,
      "desc": "Gaste 2 Pontos de Esperança para golpear o solo abaixo de você. Faça um teste de Força contra todos os alvos próximos. Alvos atingidos são empurrados para um ponto em alcance distante e devem fazer um teste de reação (17). Quem falhar, sofre 4d10+8 de dano. Quem passar sofre metade do dano."
    },
    {
      "id": "card_185",
      "name": "Testar os Limites",
      "domain": "Valor",
      "level": 8,
      "type": "Talento",
      "recall": 1,
      "desc": "Uma vez por descanso longo, marque 3 Pontos de Fadiga para testar os limites de seu corpo. Você recebe um bônus de +2 em todos os atributos até seu próximo descanso."
    },
    {
      "id": "card_186",
      "name": "Líder Exemplar",
      "domain": "Valor",
      "level": 9,
      "type": "Talento",
      "recall": 3,
      "desc": "Ao causar dano a um adversário, você pode marcar 1 PF e descrever como encoraja seus aliados. Opróximo personagem que atacar esse adversário pode recuperar 1 Ponto de Fadiga ou receber 1 Ponto de Esperança."
    },
    {
      "id": "card_187",
      "name": "Manter Posição",
      "domain": "Valor",
      "level": 9,
      "type": "Talento",
      "recall": 1,
      "desc": "Descreva a posição defensiva que você assume e gaste 1 Ponto de Esperança. Se um adversário se mover para alcance muito próximo, ele é puxado para o alcance corpo a corpo e fica Imobilizado. Esta condição dura até você se mover ou rolar uma falha com Medo, ou até o mestre gastar 2 Pontos de Medo no turno dele para encerrá-la."
    },
    {
      "id": "card_188",
      "name": "Defesa Irredutível",
      "domain": "Valor",
      "level": 10,
      "type": "Talento",
      "recall": 1,
      "desc": "Quando for marcar 1 Ponto de Armadura, role uma quantidade de d6 igual à sua Proficiência. Se algum tirar 6, reduza a gravidade em um limiar sem marcar 1 Ponto de Armadura."
    },
    {
      "id": "card_189",
      "name": "Invencível",
      "domain": "Valor",
      "level": 10,
      "type": "Talento",
      "recall": 4,
      "desc": "Ao marcar seu último Ponto de Vida, em vez de fazer um movimento de morte, você pode recuperar 1d6 Pontos de Vida. Em seguida, esta carta vai para sua reserva."
    }
  ],
  "beastforms": [
    {
      "tier": 1,
      "name": "Animal Doméstico",
      "attr": "Instinto +1",
      "evasion": "+2",
      "attack": "CaC (Instinto) d6 fís",
      "notes": "Cão, gato, raposa etc."
    },
    {
      "tier": 1,
      "name": "Aracnídeo Espreitador",
      "attr": "Acuidade +1",
      "evasion": "+2",
      "attack": "CaC (Acuidade) d6+1 fís",
      "notes": "Aranha, escorpião — veneno 1d10"
    },
    {
      "tier": 1,
      "name": "Explorador Ágil",
      "attr": "Agilidade +1",
      "evasion": "+2",
      "attack": "CaC (Agilidade) d4 fís",
      "notes": "Camundongo, esquilo, furão — ágil e furtivo"
    },
    {
      "tier": 1,
      "name": "Explorador Aquático",
      "attr": "Agilidade +1",
      "evasion": "+2",
      "attack": "CaC (Agilidade) d4 fís",
      "notes": "Enguia, peixe, polvo — respiração aquática"
    },
    {
      "tier": 1,
      "name": "Predador de Bando",
      "attr": "Força +2",
      "evasion": "+1",
      "attack": "CaC (Força) d8+2 fís",
      "notes": "Coiote, hiena, lobo — ataque em bando +1d8"
    },
    {
      "tier": 1,
      "name": "Ruminante Arisco",
      "attr": "Agilidade +1",
      "evasion": "+3",
      "attack": "CaC (Agilidade) d6 fís",
      "notes": "Antílope, cervo, gazela — +1d4 Evasão"
    },
    {
      "tier": 2,
      "name": "Carapaça Vigilante",
      "attr": "Força +1",
      "evasion": "+1",
      "attack": "CaC (Força) d8+2 fís",
      "notes": "Pangolim, tartaruga, tatu"
    },
    {
      "tier": 2,
      "name": "Fera Alada",
      "attr": "Acuidade +1",
      "evasion": "+3",
      "attack": "CaC (Acuidade) d4+2 fís",
      "notes": "Coruja, falcão, corvo — voo"
    },
    {
      "tier": 2,
      "name": "Fera Poderosa",
      "attr": "Força +3",
      "evasion": "+1",
      "attack": "CaC (Força) d10+4 fís",
      "notes": "Alce, javali, urso"
    },
    {
      "tier": 2,
      "name": "Predador Furtivo",
      "attr": "Instinto +1",
      "evasion": "+3",
      "attack": "CaC (Instinto) d8+6 fís",
      "notes": "Guepardo, leão, pantera"
    },
    {
      "tier": 2,
      "name": "Serpente Traiçoeira",
      "attr": "Acuidade +1",
      "evasion": "+2",
      "attack": "Muito próximo (Acuidade) d8+4 fís",
      "notes": "Víbora, cascavel — veneno 1d10"
    },
    {
      "tier": 2,
      "name": "Trotador Robusto",
      "attr": "Agilidade +1",
      "evasion": "+2",
      "attack": "CaC (Agilidade) d8+1 fís",
      "notes": "Cavalo, camelo, zebra — montaria rápida"
    },
    {
      "tier": 3,
      "name": "Grande Fera Alada",
      "attr": "Acuidade +2",
      "evasion": "+3",
      "attack": "CaC (Acuidade) d8+6 fís",
      "notes": "Águia gigante, condor — voo"
    },
    {
      "tier": 3,
      "name": "Grande Predador",
      "attr": "Força +2",
      "evasion": "+2",
      "attack": "CaC (Força) d12+8 fís",
      "notes": "Lobo-terrível, tigre dente-de-sabre"
    },
    {
      "tier": 3,
      "name": "Híbrido Lendário",
      "attr": "Força +2",
      "evasion": "+3",
      "attack": "CaC (Força) d10+8 fís",
      "notes": "Grifo, esfinge — combina 2 formas"
    },
    {
      "tier": 3,
      "name": "Lagarto Poderoso",
      "attr": "Instinto +2",
      "evasion": "+1",
      "attack": "CaC (Instinto) d10+7 fís",
      "notes": "Crocodilo, dragão-de-komodo"
    },
    {
      "tier": 3,
      "name": "Predador Aquático",
      "attr": "Agilidade +2",
      "evasion": "+4",
      "attack": "CaC (Agilidade) d10+6 fís",
      "notes": "Orca, tubarão — respiração aquática"
    },
    {
      "tier": 4,
      "name": "Caçador Aéreo Mítico",
      "attr": "Acuidade +3",
      "evasion": "+4",
      "attack": "CaC (Acuidade) d10+11 fís",
      "notes": "Dragão, roca, serpe — voo"
    },
    {
      "tier": 4,
      "name": "Fera Aquática Épica",
      "attr": "Agilidade +3",
      "evasion": "+3",
      "attack": "CaC (Agilidade) d10+10 fís",
      "notes": "Kraken, baleia colossal"
    },
    {
      "tier": 4,
      "name": "Fera Massiva",
      "attr": "Força +3",
      "evasion": "+1",
      "attack": "CaC (Força) d12+12 fís",
      "notes": "Elefante, mamute, rinoceronte"
    },
    {
      "tier": 4,
      "name": "Híbrido Mítico",
      "attr": "Força +3",
      "evasion": "+2",
      "attack": "CaC (Força) d12+10 fís",
      "notes": "Quimera, mantícora"
    },
    {
      "tier": 4,
      "name": "Lagarto Terrível",
      "attr": "Força +3",
      "evasion": "+2",
      "attack": "CaC (Força) d12+10 fís",
      "notes": "Tiranossauro, braquiossauro"
    }
  ],
  "restMoves": {
    "curto": [
      {
        "name": "Cuidar dos Ferimentos",
        "desc": "Recupere 1d4 + seu patamar de Pontos de Vida (em si mesmo ou em um aliado)."
      },
      {
        "name": "Desestressar",
        "desc": "Recupere 1d4 + seu patamar de Pontos de Fadiga."
      },
      {
        "name": "Reparar Armadura",
        "desc": "Recupere 1d4 + seu patamar de Pontos de Armadura (em si mesmo ou em um aliado)."
      },
      {
        "name": "Preparar-se",
        "desc": "Descreva como você se prepara para o próximo desafio e ganhe 1 Ponto de Esperança (ou 2 Esperança se fizer isso em conjunto com aliados)."
      }
    ],
    "longo": [
      {
        "name": "Cuidar de Todos os Ferimentos",
        "desc": "Recupere todos os seus Pontos de Vida (ou todos os PV de um aliado)."
      },
      {
        "name": "Desestressar Completamente",
        "desc": "Recupere todos os seus Pontos de Fadiga."
      },
      {
        "name": "Reparar Toda a Armadura",
        "desc": "Recupere todos os seus Pontos de Armadura (ou de um aliado)."
      },
      {
        "name": "Preparar-se",
        "desc": "Ganhe 1 Ponto de Esperança (ou 2 se preparar com um ou mais aliados)."
      },
      {
        "name": "Trabalhar em um Projeto",
        "desc": "Inicie ou avance uma contagem de projeto de longo prazo com o mestre."
      }
    ]
  },
  "deathMoves": [
    {
      "name": "Chama de Glória",
      "desc": "Abrace a morte e realize uma última ação heroica com sucesso crítico automático (com aprovação do mestre). Depois, seu personagem morre gloriosamente."
    },
    {
      "name": "Evitar a Morte",
      "desc": "Você cai inconsciente e evita a morte temporariamente. Role seu Dado de Esperança: se o resultado for igual ou menor que seu nível, você recebe uma Cicatriz (risque permanentemente 1 espaço de Esperança). Se todos os 6 espaços forem riscados, sua jornada chega ao fim."
    },
    {
      "name": "Arriscar Tudo",
      "desc": "Role os Dados de Dualidade. Com Esperança: você permanece de pé e recupera PV ou PF iguais ao valor do Dado de Esperança (em crítico, recupera todos os PV e PF). Com Medo: seu personagem morre."
    }
  ],
  "levelUpOptions": [
    {
      "id": "attr",
      "label": "+1 em dois Atributos ainda não marcados neste patamar",
      "maxPerTier": 3
    },
    {
      "id": "hp",
      "label": "+1 Espaço de Ponto de Vida permanente",
      "maxPerTier": 2
    },
    {
      "id": "stress",
      "label": "+1 Espaço de Ponto de Fadiga permanente",
      "maxPerTier": 2
    },
    {
      "id": "exp",
      "label": "+1 em duas Experiências existentes",
      "maxPerTier": 1
    },
    {
      "id": "card",
      "label": "Escolher uma Carta de Domínio adicional (até seu nível)",
      "maxPerTier": 1
    },
    {
      "id": "evasion",
      "label": "+1 permanente em Evasão",
      "maxPerTier": 1
    },
    {
      "id": "subclass",
      "label": "Aprimorar Subclasse (Especialização no 3º patamar / Maestria no 4º)",
      "maxPerTier": 1,
      "minTier": 3
    },
    {
      "id": "prof",
      "label": "+1 em Proficiência (consome 2 escolhas de avanço)",
      "maxPerTier": 1,
      "minTier": 3,
      "cost": 2
    },
    {
      "id": "multiclass",
      "label": "Multiclasse (consome 2 escolhas; a partir do nível 5)",
      "maxPerTier": 1,
      "minTier": 3,
      "cost": 2
    }
  ],
  "startingItems": [
    "Tocha, 15m de corda, suprimentos básicos e 1 punhado de ouro",
    "Poção de Vida Menor (recupere 1d4 PV) OU Poção de Fadiga Menor (recupere 1d4 PF)"
  ],
  "adversaries": [
    {
      "id": "adv_001",
      "name": "Comerciante",
      "tier": 1,
      "type": "Manipulador",
      "difficulty": 12,
      "thresholds": "4/8",
      "hp": 3,
      "stress": 3,
      "atkMod": "−4",
      "atkName": "Porrete: corpo a corpo",
      "atkDmg": "1d4+1 fís",
      "features": [
        "Enrolação (passiva)",
        "Tratamento Preferencial (passiva)"
      ]
    },
    {
      "id": "adv_002",
      "name": "Construto",
      "tier": 1,
      "type": "Solo",
      "difficulty": 13,
      "thresholds": "7/15",
      "hp": 9,
      "stress": 4,
      "atkMod": "+4",
      "atkName": "Punhos poderosos: corpo a corpo",
      "atkDmg": "1d20 fís",
      "features": [
        "Estrutura frágil (passiva)",
        "Inclemente (2) (passiva)",
        "Atropelar (ação)",
        "Sobrecarga (reação)"
      ]
    },
    {
      "id": "adv_003",
      "name": "Defensor Enraizado",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 10,
      "thresholds": "8/14",
      "hp": 7,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Vinhas: Próximo",
      "atkDmg": "1d8+3 fís",
      "features": [
        "Arrebatar (ação)",
        "Golpear o chão (ação)"
      ]
    },
    {
      "id": "adv_004",
      "name": "Demônio Menor",
      "tier": 1,
      "type": "Solo",
      "difficulty": 14,
      "thresholds": "8/15",
      "hp": 8,
      "stress": 4,
      "atkMod": "+3",
      "atkName": "Garras: corpo a corpo",
      "atkDmg": "1d8+6 fís",
      "features": [
        "Inclemente (2) (passiva)",
        "Tudo Deve Ruir (passiva)",
        "Fogo Infernal (ação)",
        "Ceifador (reação)"
      ]
    },
    {
      "id": "adv_005",
      "name": "Dríade Jovem",
      "tier": 1,
      "type": "Líder",
      "difficulty": 11,
      "thresholds": "6/11",
      "hp": 6,
      "stress": 2,
      "atkMod": "+0",
      "atkName": "Foice: corpo a corpo",
      "atkDmg": "1d8+5 fís",
      "features": [
        "Prisão de Espinhos (ação)",
        "Voz da Floresta (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_006",
      "name": "Elemental Menor do Caos",
      "tier": 1,
      "type": "Solo",
      "difficulty": 14,
      "thresholds": "7/14",
      "hp": 7,
      "stress": 3,
      "atkMod": "+3",
      "atkName": "Golpe distorcido: Próximo",
      "atkDmg": "1d12+6 mág",
      "features": [
        "Forma Arcana (passiva)",
        "Fluxo Pestilento (ação)",
        "Refazer Realidade (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_007",
      "name": "Elemental Menor do Fogo",
      "tier": 1,
      "type": "Solo",
      "difficulty": 13,
      "thresholds": "7/15",
      "hp": 9,
      "stress": 3,
      "atkMod": "+3",
      "atkName": "Golpe elemental: distante",
      "atkDmg": "1d10+4 mág",
      "features": [
        "Inclemente (2) (passiva)",
        "Explosão (ação)",
        "Queimada (ação)",
        "Consumir Chamas (reação)"
      ]
    },
    {
      "id": "adv_008",
      "name": "Escorpião Gigante",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 13,
      "thresholds": "7/13",
      "hp": 6,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Pinças: corpo a corpo",
      "atkDmg": "1d12+2 fís",
      "features": [
        "Ataque Duplo (ação)",
        "Ferrão Peçonhento (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_009",
      "name": "Esqueleto Arqueiro",
      "tier": 1,
      "type": "Atirador",
      "difficulty": 9,
      "thresholds": "4/7",
      "hp": 3,
      "stress": 2,
      "atkMod": "+2",
      "atkName": "Arco curto: distante",
      "atkDmg": "1d8+1 fís",
      "features": [
        "Oportunista (passiva)",
        "Tiro Mortal (ação)"
      ]
    },
    {
      "id": "adv_010",
      "name": "Esqueleto Ca V Aleiro",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 13,
      "thresholds": "7/13",
      "hp": 5,
      "stress": 2,
      "atkMod": "+2",
      "atkName": "Espada grande enferrujada: cac",
      "atkDmg": "1d10+2 fís",
      "features": [
        "Aterrorizante (passiva)",
        "Cortar Até o Osso (ação)",
        "Cova Dupla (reação)"
      ]
    },
    {
      "id": "adv_011",
      "name": "Esqueleto Guerreiro",
      "tier": 1,
      "type": "Comum",
      "difficulty": 10,
      "thresholds": "4/8",
      "hp": 3,
      "stress": 2,
      "atkMod": "+0",
      "atkName": "Espada: corpo a corpo",
      "atkDmg": "1d6+2 fís",
      "features": [
        "Puro Osso (passiva)",
        "Nunca Morre (reação)"
      ]
    },
    {
      "id": "adv_012",
      "name": "Guarda Armado",
      "tier": 1,
      "type": "Comum",
      "difficulty": 12,
      "thresholds": "5/9",
      "hp": 5,
      "stress": 2,
      "atkMod": "+1",
      "atkName": "Espada longa: corpo a corpo",
      "atkDmg": "1d6+1 fís",
      "features": [
        "Parede de Escudos (passiva)",
        "Deter (ação)"
      ]
    },
    {
      "id": "adv_013",
      "name": "Guarda Arqueiro",
      "tier": 1,
      "type": "Atirador",
      "difficulty": 10,
      "thresholds": "4/8",
      "hp": 3,
      "stress": 2,
      "atkMod": "+1",
      "atkName": "Arco longo: distante",
      "atkDmg": "1d8+3 fís",
      "features": [
        "Tiro Debilitante (ação)"
      ]
    },
    {
      "id": "adv_014",
      "name": "Guarda Chefe",
      "tier": 1,
      "type": "Líder",
      "difficulty": 15,
      "thresholds": "7/13",
      "hp": 7,
      "stress": 3,
      "atkMod": "+4",
      "atkName": "Maça: corpo a corpo",
      "atkDmg": "1d10+4 fís",
      "features": [
        "Reunir a Guarda (ação)",
        "Ao Meu Sinal (reação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_015",
      "name": "Guerreiro Arcano",
      "tier": 1,
      "type": "Líder",
      "difficulty": 14,
      "thresholds": "8/14",
      "hp": 6,
      "stress": 3,
      "atkMod": "+3",
      "atkName": "Espada longa mágica: cac",
      "atkDmg": "1d8+4 fís/mág",
      "features": [
        "Aço Arcano (passiva)",
        "Explosão Opressora (ação)",
        "Movimento de Unidade (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_016",
      "name": "Lobo Atroz",
      "tier": 1,
      "type": "Oportunista",
      "difficulty": 12,
      "thresholds": "5/9",
      "hp": 4,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Garras: corpo a corpo",
      "atkDmg": "1d6+2 fís",
      "features": [
        "Táticas de Bando (passiva)",
        "Golpe Debilitante (ação)"
      ]
    },
    {
      "id": "adv_017",
      "name": "Lodo Verde",
      "tier": 1,
      "type": "Oportunista",
      "difficulty": 8,
      "thresholds": "5/10",
      "hp": 5,
      "stress": 2,
      "atkMod": "+1",
      "atkName": "Tentáculo de lodo: corpo a corpo",
      "atkDmg": "1d6+1 mág",
      "features": [
        "Forma Ácida (passiva)",
        "Lentidão (passiva)",
        "Envolver (ação)",
        "Agora São Dois (reação)"
      ]
    },
    {
      "id": "adv_018",
      "name": "Lodo Verde Pequeno",
      "tier": 1,
      "type": "Oportunista",
      "difficulty": 14,
      "thresholds": "4/nenhum",
      "hp": 2,
      "stress": 1,
      "atkMod": "−1",
      "atkName": "Tentáculo de lodo: corpo a corpo",
      "atkDmg": "1d4+1 mág",
      "features": [
        "Forma Ácida (passiva)"
      ]
    },
    {
      "id": "adv_019",
      "name": "Lodo Vermelho",
      "tier": 1,
      "type": "Oportunista",
      "difficulty": 10,
      "thresholds": "6/11",
      "hp": 5,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Tentáculo de lodo: corpo a corpo",
      "atkDmg": "1d8+3 mág",
      "features": [
        "Fogo Crepitante (passiva)",
        "Incendiar (ação)",
        "Agora São Dois (reação)"
      ]
    },
    {
      "id": "adv_020",
      "name": "Lodo Vermelho Pequeno",
      "tier": 1,
      "type": "Oportunista",
      "difficulty": 11,
      "thresholds": "5/nenhum",
      "hp": 2,
      "stress": 1,
      "atkMod": "−1",
      "atkName": "Tentáculo de lodo: corpo a corpo",
      "atkDmg": "1d4+2 mág",
      "features": [
        "Incandescente (reação)"
      ]
    },
    {
      "id": "adv_021",
      "name": "Mercenário",
      "tier": 1,
      "type": "Lacaio",
      "difficulty": 10,
      "thresholds": "nenhum",
      "hp": 1,
      "stress": 1,
      "atkMod": "+3",
      "atkName": "Espada longa: corpo a corpo",
      "atkDmg": "3 fís",
      "features": [
        "Lacaio (4) (passiva)",
        "Ataque em Grupo (ação)"
      ]
    },
    {
      "id": "adv_022",
      "name": "Mestre de Armas",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 14,
      "thresholds": "8/15",
      "hp": 6,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Claymore: muito próximo",
      "atkDmg": "1d12+2 fís",
      "features": [
        "Ataque Provocante (ação)",
        "Explosão de Adrenalina (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_023",
      "name": "Mosquitos Gigantes",
      "tier": 1,
      "type": "Horda",
      "difficulty": 10,
      "thresholds": "5/9",
      "hp": 6,
      "stress": 3,
      "atkMod": "−2",
      "atkName": "Probóscida: corpo a corpo",
      "atkDmg": "1d8+3 fís",
      "features": [
        "Horda (1d4+1) (passiva)",
        "Voador (passiva)",
        "Hematófago (reação)"
      ]
    },
    {
      "id": "adv_024",
      "name": "Nobre Menor",
      "tier": 1,
      "type": "Manipulador",
      "difficulty": 14,
      "thresholds": "6/10",
      "hp": 3,
      "stress": 5,
      "atkMod": "−3",
      "atkName": "Rapieira: corpo a corpo",
      "atkDmg": "1d6+1 fís",
      "features": [
        "Minha Terra, Minhas Regras (passiva)",
        "Exilar (ação)",
        "Guardas! (ação)"
      ]
    },
    {
      "id": "adv_025",
      "name": "Pirata Capitão",
      "tier": 1,
      "type": "Líder",
      "difficulty": 14,
      "thresholds": "7/14",
      "hp": 7,
      "stress": 5,
      "atkMod": "+4",
      "atkName": "Sabre de abordagem: corpo a corpo",
      "atkDmg": "1d12+2 fís",
      "features": [
        "Espadachim (passiva)",
        "Reforços (ação)",
        "Sem prisioneiros (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_026",
      "name": "Piratas Saqueadores",
      "tier": 1,
      "type": "Horda",
      "difficulty": 12,
      "thresholds": "5/11",
      "hp": 4,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Sabre de abordagem: corpo a corpo",
      "atkDmg": "1d8+2 fís",
      "features": [
        "Espadachim (passiva)",
        "Horda (1d4+1) (passiva)"
      ]
    },
    {
      "id": "adv_027",
      "name": "Ogro das Ca Vernas",
      "tier": 1,
      "type": "Solo",
      "difficulty": 13,
      "thresholds": "8/15",
      "hp": 8,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Porrete: muito próximo",
      "atkDmg": "1d10+2 fís",
      "features": [
        "Aceleração (passiva)",
        "Arrebentar Ossos (passiva)",
        "Chuva de Pedregulhos (ação)",
        "Fúria Violenta (reação)"
      ]
    },
    {
      "id": "adv_028",
      "name": "Palaciano",
      "tier": 1,
      "type": "Manipulador",
      "difficulty": 12,
      "thresholds": "4/8",
      "hp": 3,
      "stress": 4,
      "atkMod": "−4",
      "atkName": "Adagas: corpo a corpo",
      "atkDmg": "1d4+2 fís",
      "features": [
        "Bode Expiatório (ação)",
        "Zombaria (ação)"
      ]
    },
    {
      "id": "adv_029",
      "name": "Pirata Bruto",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 13,
      "thresholds": "8/15",
      "hp": 5,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Punhos massivos: corpo a corpo",
      "atkDmg": "2d6 fís",
      "features": [
        "Espadachim (passiva)",
        "Limpar o Convés (ação)"
      ]
    },
    {
      "id": "adv_030",
      "name": "Punhal Escarpado, Bandido",
      "tier": 1,
      "type": "Comum",
      "difficulty": 12,
      "thresholds": "8/14",
      "hp": 5,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Adagas: corpo a corpo",
      "atkDmg": "1d8+1 fís",
      "features": [
        "Aqui em Cima (passiva)",
        "Escalador (passiva)"
      ]
    },
    {
      "id": "adv_031",
      "name": "Punhal Escarpado, Seteiro",
      "tier": 1,
      "type": "Atirador",
      "difficulty": 13,
      "thresholds": "4/7",
      "hp": 3,
      "stress": 2,
      "atkMod": "−1",
      "atkName": "Arco curto: distante",
      "atkDmg": "1d10+2 fís",
      "features": [
        "Tiro furtivo (passiva)"
      ]
    },
    {
      "id": "adv_032",
      "name": "Punhal Escarpado, Brigão",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 12,
      "thresholds": "7/14",
      "hp": 7,
      "stress": 4,
      "atkMod": "−3",
      "atkName": "Porrete: corpo a corpo",
      "atkDmg": "1d4+6 fís",
      "features": [
        "Peguei, Chefia (passiva)",
        "Segurar (ação)"
      ]
    },
    {
      "id": "adv_033",
      "name": "Punhal Escarpado, Bruxo",
      "tier": 1,
      "type": "Assistente",
      "difficulty": 13,
      "thresholds": "5/9",
      "hp": 4,
      "stress": 4,
      "atkMod": "+2",
      "atkName": "Cajado: distante",
      "atkDmg": "1d6+2 mág",
      "features": [
        "Amaldiçoar (ação)",
        "Fluxo caótico (ação)"
      ]
    },
    {
      "id": "adv_034",
      "name": "Punhal Escarpado, Ladrão",
      "tier": 1,
      "type": "Lacaio",
      "difficulty": 9,
      "thresholds": "Nenhum",
      "hp": 1,
      "stress": 1,
      "atkMod": "−2",
      "atkName": "Adagas: corpo a corpo",
      "atkDmg": "2 fís",
      "features": [
        "Lacaio (3) (passiva)",
        "Ataque em Grupo (ação)"
      ]
    },
    {
      "id": "adv_035",
      "name": "Punhal Escarpado, Chefe",
      "tier": 1,
      "type": "Líder",
      "difficulty": 13,
      "thresholds": "7/14",
      "hp": 6,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Dardo: próximo",
      "atkDmg": "1d8+3 fís",
      "features": [
        "Golpe de Misericórdia (ação)",
        "Táticas (ação)",
        "Tem Mais de Onde Veio (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_036",
      "name": "Punhal Escarpado, Sombra",
      "tier": 1,
      "type": "Oportunista",
      "difficulty": 12,
      "thresholds": "4/8",
      "hp": 3,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Adagas: corpo a corpo",
      "atkDmg": "1d4+4 fís",
      "features": [
        "Golpe Traiçoeiro (passiva)",
        "Ocultar (ação)"
      ]
    },
    {
      "id": "adv_037",
      "name": "Saqueador",
      "tier": 1,
      "type": "Comum",
      "difficulty": 12,
      "thresholds": "5/9",
      "hp": 3,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Dardo: Próximo",
      "atkDmg": "1d6+2 fís",
      "features": [
        "Distanciar (passiva)",
        "Recuar (reação)"
      ]
    },
    {
      "id": "adv_038",
      "name": "Soldado Sil Vestre",
      "tier": 1,
      "type": "Comum",
      "difficulty": 11,
      "thresholds": "6/11",
      "hp": 4,
      "stress": 2,
      "atkMod": "+0",
      "atkName": "Foice: corpo a corpo",
      "atkDmg": "1d8+1 fís",
      "features": [
        "Táticas de Bando (passiva)",
        "Controle Florestal (ação)",
        "Camuflar-se (reação)"
      ]
    },
    {
      "id": "adv_039",
      "name": "Rato Gigante",
      "tier": 1,
      "type": "Lacaio",
      "difficulty": 10,
      "thresholds": "Nenhum",
      "hp": 1,
      "stress": 1,
      "atkMod": "−4",
      "atkName": "Garras: corpo a corpo",
      "atkDmg": "1 fís",
      "features": [
        "Lacaio (3) (passiva)",
        "Ataque em Grupo (ação)"
      ]
    },
    {
      "id": "adv_040",
      "name": "Roedor Corrosivo",
      "tier": 1,
      "type": "Solo",
      "difficulty": 14,
      "thresholds": "8/15",
      "hp": 8,
      "stress": 3,
      "atkMod": "+3",
      "atkName": "Garras: muito próximo",
      "atkDmg": "1d12+2 fís",
      "features": [
        "Inclemente (3) (passiva)",
        "Cuspe Ácido (ação)",
        "Erupção de Terra (ação)",
        "Sangue ácido (reação)"
      ]
    },
    {
      "id": "adv_041",
      "name": "Urso",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 14,
      "thresholds": "9/17",
      "hp": 7,
      "stress": 2,
      "atkMod": "+1",
      "atkName": "Garras: corpo a corpo",
      "atkDmg": "1d8+3 fís",
      "features": [
        "Força Avassaladora (passiva)",
        "Mordida (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_042",
      "name": "Zumbi Corpulento",
      "tier": 1,
      "type": "Brutamonte",
      "difficulty": 10,
      "thresholds": "8/15",
      "hp": 7,
      "stress": 4,
      "atkMod": "+2",
      "atkName": "Pancada: muito próximo",
      "atkDmg": "1d12+3 fís",
      "features": [
        "Lentidão (passiva)",
        "Lanhar (ação)",
        "Dilacerar (reação)"
      ]
    },
    {
      "id": "adv_043",
      "name": "Zumbi Emendado",
      "tier": 1,
      "type": "Solo",
      "difficulty": 13,
      "thresholds": "8/15",
      "hp": 10,
      "stress": 3,
      "atkMod": "+4",
      "atkName": "Braços demais: muito próximo",
      "atkDmg": "1d20 fís",
      "features": [
        "Destrutível (passiva)",
        "Membros Demais (passiva)",
        "Berro Atormentado (ação)",
        "Outro para a Pilha (ação)"
      ]
    },
    {
      "id": "adv_044",
      "name": "Zumbi Putrefato",
      "tier": 1,
      "type": "Lacaio",
      "difficulty": 8,
      "thresholds": "Nenhum",
      "hp": 1,
      "stress": 1,
      "atkMod": "−3",
      "atkName": "Mordida: corpo a corpo",
      "atkDmg": "2 fís",
      "features": [
        "Lacaio (3) (passiva)",
        "Ataque em Grupo (ação)"
      ]
    },
    {
      "id": "adv_045",
      "name": "Zumbi Faminto",
      "tier": 1,
      "type": "Comum",
      "difficulty": 10,
      "thresholds": "4/6",
      "hp": 4,
      "stress": 1,
      "atkMod": "+0",
      "atkName": "Mordida: corpo a corpo",
      "atkDmg": "1d6+1 fís",
      "features": [
        "Eles são muitos (passiva)",
        "Horripilante (passiva)"
      ]
    },
    {
      "id": "adv_046",
      "name": "Horda de Zumbis",
      "tier": 1,
      "type": "Horda",
      "difficulty": 8,
      "thresholds": "6/12",
      "hp": 6,
      "stress": 3,
      "atkMod": "−1",
      "atkName": "Mordida: corpo a corpo",
      "atkDmg": "1d10+2 fís",
      "features": [
        "Horda (1d4+2) (passiva)",
        "Exceder (reação)"
      ]
    },
    {
      "id": "adv_047",
      "name": "Águia Gigante",
      "tier": 2,
      "type": "Oportunista",
      "difficulty": 14,
      "thresholds": "8/19",
      "hp": 4,
      "stress": 4,
      "atkMod": "+1",
      "atkName": "Garras e bico: muito próximo",
      "atkDmg": "2d6+3 fís",
      "features": [
        "Voo (passiva)",
        "Decolar (ação)",
        "Rasante Mortal (ação)",
        "Soltar à Morte (ação)"
      ]
    },
    {
      "id": "adv_048",
      "name": "Assassino Envenenador",
      "tier": 2,
      "type": "Oportunista",
      "difficulty": 14,
      "thresholds": "8/16",
      "hp": 4,
      "stress": 4,
      "atkMod": "+3",
      "atkName": "Adaga de arremesso envenenada: próximo",
      "atkDmg": "2d8+1 fís",
      "features": [
        "Do Nada (passiva)",
        "Veneno de Presâmia (passiva)",
        "Fumaça Vertiginosa (ação)"
      ]
    },
    {
      "id": "adv_049",
      "name": "Aparição de Pedra",
      "tier": 2,
      "type": "Oportunista",
      "difficulty": 13,
      "thresholds": "11/22",
      "hp": 6,
      "stress": 3,
      "atkMod": "+3",
      "atkName": "Mordida e garras: corpo a corpo",
      "atkDmg": "2d8+6 fís",
      "features": [
        "Passo de Pedra (passiva)",
        "Cilada Pedregosa (ação)",
        "Rugido de Avalanche (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_050",
      "name": "Assassino Mestre",
      "tier": 2,
      "type": "Líder",
      "difficulty": 15,
      "thresholds": "12/25",
      "hp": 7,
      "stress": 5,
      "atkMod": "+5",
      "atkName": "Adaga de serra: próximo",
      "atkDmg": "2d10+2 fís",
      "features": [
        "Tarde Demais (passiva)",
        "Ataque Coordenado (ação)",
        "Impulso (reação)",
        "Lâmina sutil (reação)"
      ]
    },
    {
      "id": "adv_051",
      "name": "Barão Mercante",
      "tier": 2,
      "type": "Manipulador",
      "difficulty": 15,
      "thresholds": "9/19",
      "hp": 5,
      "stress": 3,
      "atkMod": "−2",
      "atkName": "Rapieira: corpo a corpo",
      "atkDmg": "1d6+2 fís",
      "features": [
        "Os Melhores que o Dinheiro Pode Comprar (ação)",
        "Todos Têm um Preço (ação)"
      ]
    },
    {
      "id": "adv_052",
      "name": "Caixa de Batalha",
      "tier": 2,
      "type": "Solo",
      "difficulty": 15,
      "thresholds": "10/20",
      "hp": 8,
      "stress": 6,
      "atkMod": "+2",
      "atkName": "Pancada: corpo a corpo",
      "atkDmg": "2d6+3 fís",
      "features": [
        "Inclemente (2) (passiva)",
        "Táticas Aleatórias (ação)",
        "Sobrecarga (reação)",
        "Terremoto da Morte (reação)"
      ]
    },
    {
      "id": "adv_053",
      "name": "Ca V Aleiro do Reino",
      "tier": 2,
      "type": "Líder",
      "difficulty": 15,
      "thresholds": "13/26",
      "hp": 6,
      "stress": 4,
      "atkMod": "+4",
      "atkName": "Espada longa: corpo a corpo",
      "atkDmg": "2d10+4 fís",
      "features": [
        "Armadura Reforçada (passiva)",
        "Cavaleiro (passiva)",
        "Ataque Montado (ação)",
        "Pelo Reino! (ação)"
      ]
    },
    {
      "id": "adv_054",
      "name": "Conselheiro Real",
      "tier": 2,
      "type": "Manipulador",
      "difficulty": 14,
      "thresholds": "8/15",
      "hp": 3,
      "stress": 3,
      "atkMod": "−3",
      "atkName": "Varinha: distante",
      "atkDmg": "1d4+3 fís",
      "features": [
        "Objeção Devastadora (passiva)",
        "Bode Expiatório (ação)",
        "Sussurros Manipuladores (ação)"
      ]
    },
    {
      "id": "adv_055",
      "name": "Cortesão",
      "tier": 2,
      "type": "Manipulador",
      "difficulty": 13,
      "thresholds": "7/13",
      "hp": 3,
      "stress": 4,
      "atkMod": "−3",
      "atkName": "Adaga: corpo a corpo",
      "atkDmg": "1d4+3 fís",
      "features": [
        "Olhar Abrasador (reação)"
      ]
    },
    {
      "id": "adv_056",
      "name": "Crânio do Caos",
      "tier": 2,
      "type": "Atirador",
      "difficulty": 15,
      "thresholds": "8/16",
      "hp": 5,
      "stress": 4,
      "atkMod": "+2",
      "atkName": "Raio de energia: próximo",
      "atkDmg": "2d8+3 mág",
      "features": [
        "Levitação (passiva)",
        "Proteção (passiva)",
        "Explosão Mágica (ação)",
        "Sorver Magia (ação)"
      ]
    },
    {
      "id": "adv_057",
      "name": "Cul Tista Adepto",
      "tier": 2,
      "type": "Assistente",
      "difficulty": 14,
      "thresholds": "9/18",
      "hp": 4,
      "stress": 6,
      "atkMod": "+2",
      "atkName": "Cajado de runas: distante",
      "atkDmg": "2d4+3 mág",
      "features": [
        "Ataque Inquietante (ação)",
        "Grilhões de Sombra (ação)",
        "Manto dos Caídos (ação)",
        "Seu Medo É Meu Refúgio (reação)"
      ]
    },
    {
      "id": "adv_058",
      "name": "Cul Tista Sicário",
      "tier": 2,
      "type": "Oportunista",
      "difficulty": 15,
      "thresholds": "9/17",
      "hp": 4,
      "stress": 4,
      "atkMod": "+2",
      "atkName": "Faca longa: corpo a corpo",
      "atkDmg": "2d8+4 fís",
      "features": [
        "Abraço da Sombra (passiva)",
        "Não Fique Para Trás (ação)"
      ]
    },
    {
      "id": "adv_059",
      "name": "Enguias-elétricas",
      "tier": 2,
      "type": "Horda",
      "difficulty": 14,
      "thresholds": "10/20",
      "hp": 5,
      "stress": 3,
      "atkMod": "+0",
      "atkName": "Mordida chocante: corpo a corpo",
      "atkDmg": "2d6+4 fís",
      "features": [
        "Horda (2d4+1) (passiva)",
        "Choque Paralisante (ação)"
      ]
    },
    {
      "id": "adv_060",
      "name": "Espectro Arqueiro",
      "tier": 2,
      "type": "Atirador",
      "difficulty": 13,
      "thresholds": "6/14",
      "hp": 3,
      "stress": 3,
      "atkMod": "+3",
      "atkName": "Arco longo: distante",
      "atkDmg": "2d10+2 fís",
      "features": [
        "Fantasma (passiva)",
        "Escolher Alvo (ação)"
      ]
    },
    {
      "id": "adv_061",
      "name": "Esquadrão de Arqueiros",
      "tier": 2,
      "type": "Horda",
      "difficulty": 13,
      "thresholds": "8/16",
      "hp": 4,
      "stress": 3,
      "atkMod": "+0",
      "atkName": "Arco longo: distante",
      "atkDmg": "2d6+3 fís",
      "features": [
        "Horda (1d6+3) (passiva)",
        "Saraivada Concentrada (ação)",
        "Saraivada Focada (ação)"
      ]
    },
    {
      "id": "adv_062",
      "name": "Espectro Guardião",
      "tier": 2,
      "type": "Comum",
      "difficulty": 15,
      "thresholds": "7/15",
      "hp": 4,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Lança: muito próximo",
      "atkDmg": "2d8+1 fís",
      "features": [
        "Fantasma (passiva)",
        "Lâmina Túmular (ação)"
      ]
    },
    {
      "id": "adv_063",
      "name": "Espião",
      "tier": 2,
      "type": "Manipulador",
      "difficulty": 15,
      "thresholds": "8/17",
      "hp": 4,
      "stress": 3,
      "atkMod": "−2",
      "atkName": "Adaga: corpo a corpo",
      "atkDmg": "2d6+3 fís",
      "features": [
        "Descobrir Segredos (ação)",
        "Escondido à Vista (reação)"
      ]
    },
    {
      "id": "adv_064",
      "name": "Experimento Fracassado",
      "tier": 2,
      "type": "Comum",
      "difficulty": 13,
      "thresholds": "12/23",
      "hp": 3,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Mordida e garras: corpo a corpo",
      "atkDmg": "2d6+5 fís",
      "features": [
        "Resistência Distorcida (passiva)",
        "Investida Cambaleante (ação)",
        "Exceder (reação)"
      ]
    },
    {
      "id": "adv_065",
      "name": "Gigante Lutador",
      "tier": 2,
      "type": "Brutamonte",
      "difficulty": 15,
      "thresholds": "14/28",
      "hp": 7,
      "stress": 4,
      "atkMod": "+2",
      "atkName": "Martelo de guerra: muito próximo",
      "atkDmg": "2d12+3 fís",
      "features": [
        "Aríete (ação)",
        "Contra-ataque Sanguinário (reação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_066",
      "name": "Gigante Mestre das Feras",
      "tier": 2,
      "type": "Líder",
      "difficulty": 16,
      "thresholds": "12/24",
      "hp": 6,
      "stress": 5,
      "atkMod": "+2",
      "atkName": "Arco longo: distante",
      "atkDmg": "2d8+4 fís",
      "features": [
        "Dois por Um (passiva)",
        "Companhia Mortal (ação)",
        "Pregar no Chão (ação)"
      ]
    },
    {
      "id": "adv_067",
      "name": "Górgona",
      "tier": 2,
      "type": "Solo",
      "difficulty": 15,
      "thresholds": "13/25",
      "hp": 9,
      "stress": 3,
      "atkMod": "+4",
      "atkName": "Arco curto fúlgido: distante",
      "atkDmg": "2d20+3 mág",
      "features": [
        "Flechas Fúlgidas (passiva)",
        "Inclemente (2) (passiva)",
        "Coroa de Serpentes (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_068",
      "name": "Mago de Batalha",
      "tier": 2,
      "type": "Atirador",
      "difficulty": 16,
      "thresholds": "11/23",
      "hp": 5,
      "stress": 6,
      "atkMod": "+4",
      "atkName": "Cajado: distante",
      "atkDmg": "2d10+4 mág",
      "features": [
        "Teleporte de Batalha (passiva)",
        "Artilharia Arcana (ação)",
        "Erupção (ação)",
        "Recuperar Esfera de Proteção (ação)"
      ]
    },
    {
      "id": "adv_069",
      "name": "Patife Mascarado",
      "tier": 2,
      "type": "Oportunista",
      "difficulty": 14,
      "thresholds": "8/17",
      "hp": 4,
      "stress": 5,
      "atkMod": "+3",
      "atkName": "Sabre: corpo a corpo",
      "atkDmg": "2d8+3 fís",
      "features": [
        "Mãos Ágeis (ação)",
        "Plano de Fuga (ação)"
      ]
    },
    {
      "id": "adv_070",
      "name": "Matilha Demoníaca",
      "tier": 2,
      "type": "Horda",
      "difficulty": 15,
      "thresholds": "11/23",
      "hp": 6,
      "stress": 3,
      "atkMod": "+0",
      "atkName": "Garras e presas: corpo a corpo",
      "atkDmg": "2d8+2 fís",
      "features": [
        "Horda (2d4+1) (passiva)",
        "Uivo Apavorante (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_071",
      "name": "Minotauro Arrasador",
      "tier": 2,
      "type": "Brutamonte",
      "difficulty": 16,
      "thresholds": "14/27",
      "hp": 7,
      "stress": 5,
      "atkMod": "+2",
      "atkName": "Machado de batalha: muito próximo",
      "atkDmg": "2d8+5 fís",
      "features": [
        "Vocês Vão Se Ver Comigo (passiva)",
        "Estouro (ação)",
        "Sanguinolência (ação)"
      ]
    },
    {
      "id": "adv_072",
      "name": "Oscilume Jovem",
      "tier": 2,
      "type": "Solo",
      "difficulty": 14,
      "thresholds": "13/26",
      "hp": 10,
      "stress": 5,
      "atkMod": "+3",
      "atkName": "Asas afiadas: muito próximo",
      "atkDmg": "2d10+4 fís",
      "features": [
        "Inclemente (3) (passiva)",
        "Acuidade Inigualável (passiva)",
        "Dança Mental (ação)",
        "Sopro Alucinógeno (reação)"
      ]
    },
    {
      "id": "adv_073",
      "name": "Portador dos Segredos",
      "tier": 2,
      "type": "Líder",
      "difficulty": 16,
      "thresholds": "13/26",
      "hp": 7,
      "stress": 4,
      "atkMod": "+3",
      "atkName": "Cajado místico: distante",
      "atkDmg": "2d12 mág",
      "features": [
        "Aproveitar o Momento (ação)",
        "Matilha Demoníaca (reação)",
        "Ritual de Invocação (reação)",
        "Vontade do Mestre (reação)"
      ]
    },
    {
      "id": "adv_074",
      "name": "Predador Mortal",
      "tier": 2,
      "type": "Líder",
      "difficulty": 16,
      "thresholds": "15/27",
      "hp": 6,
      "stress": 4,
      "atkMod": "+5",
      "atkName": "Dilacerar: muito próximo",
      "atkDmg": "2d12+1 fís",
      "features": [
        "Aterrorizante (passiva)",
        "Marcado para Morrer (ação)",
        "Morte Inevitável (ação)",
        "Ataque Violento (reação)"
      ]
    },
    {
      "id": "adv_075",
      "name": "Sereia",
      "tier": 2,
      "type": "Oportunista",
      "difficulty": 14,
      "thresholds": "9/18",
      "hp": 5,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Maxilar distendido: corpo a corpo",
      "atkDmg": "2d6+3 fís",
      "features": [
        "Público em Transe (passiva)",
        "Canção Fascinante (ação)"
      ]
    },
    {
      "id": "adv_076",
      "name": "Soldado de Elite",
      "tier": 2,
      "type": "Comum",
      "difficulty": 15,
      "thresholds": "9/18",
      "hp": 4,
      "stress": 3,
      "atkMod": "+1",
      "atkName": "Lança: muito próximo",
      "atkDmg": "2d8+4 fís",
      "features": [
        "Reforçar (ação)",
        "Lealdade do Vassalo (reação)"
      ]
    },
    {
      "id": "adv_077",
      "name": "Tubarão",
      "tier": 2,
      "type": "Brutamonte",
      "difficulty": 14,
      "thresholds": "14/28",
      "hp": 7,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Mandíbula dentuça: muito próximo",
      "atkDmg": "2d12+1 fís",
      "features": [
        "Aterrorizante (passiva)",
        "Mordida Lacerante (passiva)",
        "Sangue na água (reação)"
      ]
    },
    {
      "id": "adv_078",
      "name": "Autômato Sentinela",
      "tier": 3,
      "type": "Brutamonte",
      "difficulty": 17,
      "thresholds": "21/40",
      "hp": 6,
      "stress": 3,
      "atkMod": "+3",
      "atkName": "Maça potente: muito próximo",
      "atkDmg": "2d12+1 fís",
      "features": [
        "Pancada Cinética (passiva)",
        "Encaixotar (ação)",
        "Tiro de Mana (ação)",
        "Impulso (reação)"
      ]
    },
    {
      "id": "adv_079",
      "name": "Autômato Torreta",
      "tier": 3,
      "type": "Atirador",
      "difficulty": 16,
      "thresholds": "20/32",
      "hp": 5,
      "stress": 4,
      "atkMod": "+3",
      "atkName": "Canhão mecanomágico: distante",
      "atkDmg": "3d10+3 mág",
      "features": [
        "Fogo Lento (passiva)",
        "Marcar Alvo (ação)",
        "Concentrar Fogo (reação)",
        "Detonação (reação)"
      ]
    },
    {
      "id": "adv_080",
      "name": "Autômato Carcereiro",
      "tier": 3,
      "type": "Assistente",
      "difficulty": 16,
      "thresholds": "19/33",
      "hp": 5,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Corpo Esmagador: muito próximo",
      "atkDmg": "3d6+2 fís",
      "features": [
        "Escudo Defensivo (passiva)",
        "Prender (ação)"
      ]
    },
    {
      "id": "adv_081",
      "name": "Ca V Aleiro Cervo",
      "tier": 3,
      "type": "Comum",
      "difficulty": 17,
      "thresholds": "19/36",
      "hp": 7,
      "stress": 5,
      "atkMod": "+3",
      "atkName": "Espada de vinhas: corpo a corpo",
      "atkDmg": "3d8+3 fis",
      "features": [
        "Aqui em Cima (passiva)",
        "Lâmina da Floresta (ação)",
        "Armadura de Espinhos (reação)"
      ]
    },
    {
      "id": "adv_082",
      "name": "Demônio da a V Areza",
      "tier": 3,
      "type": "Assistente",
      "difficulty": 17,
      "thresholds": "15/29",
      "hp": 6,
      "stress": 5,
      "atkMod": "+2",
      "atkName": "Mandíbula faminta: corpo a corpo",
      "atkDmg": "3d6+5 mág",
      "features": [
        "Números Vão Subir (passiva)",
        "Tudo Tem um Preço (passiva)",
        "Tempo é Dinheiro (ação)"
      ]
    },
    {
      "id": "adv_083",
      "name": "Demônio do Desespero",
      "tier": 3,
      "type": "Oportunista",
      "difficulty": 17,
      "thresholds": "18/35",
      "hp": 6,
      "stress": 5,
      "atkMod": "+3",
      "atkName": "Raio miasmático: distante",
      "atkDmg": "3d6+1 mág",
      "features": [
        "Profundezas do Desespero (passiva)",
        "Esforço é Inútil (ação)",
        "Impulso (reação)",
        "Amigos São uma Decepção (reação)"
      ]
    },
    {
      "id": "adv_084",
      "name": "Demônio da Inveja",
      "tier": 3,
      "type": "Atirador",
      "difficulty": 17,
      "thresholds": "17/30",
      "hp": 6,
      "stress": 6,
      "atkMod": "+4",
      "atkName": "Ataque psíquico: distante",
      "atkDmg": "3d8+3 mág",
      "features": [
        "Mente Desprotegida (passiva)",
        "Minha Vez (reação)",
        "Agora É Meu! (reação)",
        "Rivalidade (reação)"
      ]
    },
    {
      "id": "adv_085",
      "name": "Demônio da Soberba",
      "tier": 3,
      "type": "Líder",
      "difficulty": 18,
      "thresholds": "18/36",
      "hp": 7,
      "stress": 5,
      "atkMod": "+4",
      "atkName": "Lança perfeita: muito próximo",
      "atkDmg": "3d10 fís",
      "features": [
        "Aterrorizante (passiva)",
        "Dobro ou Nada (passiva)",
        "Perícia Inigualável (ação)",
        "Raiz da Perversidade (ação)"
      ]
    },
    {
      "id": "adv_086",
      "name": "Demônio da Ira",
      "tier": 3,
      "type": "Brutamonte",
      "difficulty": 17,
      "thresholds": "22/40",
      "hp": 7,
      "stress": 5,
      "atkMod": "+3",
      "atkName": "Punhos: muito próximo",
      "atkDmg": "3d8+1 mág",
      "features": [
        "Ira Implacável (passiva)",
        "Calor da Batalha (ação)",
        "Retaliação (reação)",
        "Sangue e almas (reação)"
      ]
    },
    {
      "id": "adv_087",
      "name": "Dragão do Gelo Jovem",
      "tier": 3,
      "type": "Solo",
      "difficulty": 18,
      "thresholds": "21/41",
      "hp": 10,
      "stress": 6,
      "atkMod": "+7",
      "atkName": "Mordida e garras: próximo",
      "atkDmg": "4d10 fís",
      "features": [
        "Desespero (passiva)",
        "Inclemente (3) (passiva)",
        "Romper e Esmagar (passiva)",
        "Avalanche (ação)"
      ]
    },
    {
      "id": "adv_088",
      "name": "Dríade",
      "tier": 3,
      "type": "Líder",
      "difficulty": 16,
      "thresholds": "24/38",
      "hp": 8,
      "stress": 5,
      "atkMod": "+4",
      "atkName": "Arco curto outonal: distante",
      "atkDmg": "3d10+1 fís",
      "features": [
        "Área de Espinhos (ação)",
        "Cultivar Mudas (ação)",
        "Todos Um (reação)"
      ]
    },
    {
      "id": "adv_089",
      "name": "Ente Carv Alho",
      "tier": 3,
      "type": "Brutamonte",
      "difficulty": 17,
      "thresholds": "22/40",
      "hp": 7,
      "stress": 4,
      "atkMod": "+2",
      "atkName": "Galho: muito próximo",
      "atkDmg": "3d8+2 fís",
      "features": [
        "Só Uma Árvore (passiva)",
        "Barragem de Sementes (ação)",
        "Enraizar (ação)"
      ]
    },
    {
      "id": "adv_090",
      "name": "Grande Elemental da Água",
      "tier": 3,
      "type": "Assistente",
      "difficulty": 17,
      "thresholds": "17/34",
      "hp": 5,
      "stress": 5,
      "atkMod": "+3",
      "atkName": "Onda devastadora: muito próximo",
      "atkDmg": "3d4+1 mág",
      "features": [
        "Afogar (ação)",
        "Jato D’água (ação)",
        "Maré Alta (reação)"
      ]
    },
    {
      "id": "adv_091",
      "name": "Grande Elemental da Terra",
      "tier": 3,
      "type": "Brutamonte",
      "difficulty": 17,
      "thresholds": "22/40",
      "hp": 10,
      "stress": 4,
      "atkMod": "+7",
      "atkName": "Punho de pedra: muito próximo",
      "atkDmg": "3d10+1 fís",
      "features": [
        "Lentidão (passiva)",
        "Objeto Fixo (passiva)",
        "Soterrar (passiva)",
        "Deslizamento (ação)"
      ]
    },
    {
      "id": "adv_092",
      "name": "Lodo Verde Gigante",
      "tier": 3,
      "type": "Oportunista",
      "difficulty": 15,
      "thresholds": "15/30",
      "hp": 7,
      "stress": 4,
      "atkMod": "+3",
      "atkName": "Tentáculo de lodo: corpo a corpo",
      "atkDmg": "3d8+1 mág",
      "features": [
        "Forma Ácida (passiva)",
        "Lentidão (passiva)",
        "Envolver (ação)",
        "Agora São Dois (reação)"
      ]
    },
    {
      "id": "adv_093",
      "name": "Monarca",
      "tier": 3,
      "type": "Manipulador",
      "difficulty": 16,
      "thresholds": "16/32",
      "hp": 6,
      "stress": 5,
      "atkMod": "+0",
      "atkName": "Martelo de guerra: corpo a corpo",
      "atkDmg": "3d6+3 fís",
      "features": [
        "Execute Eles! (ação)",
        "Guarda da Coroa (ação)",
        "Casus Belli (reação)"
      ]
    },
    {
      "id": "adv_094",
      "name": "Morcego Atroz",
      "tier": 3,
      "type": "Oportunista",
      "difficulty": 14,
      "thresholds": "16/30",
      "hp": 5,
      "stress": 3,
      "atkMod": "+2",
      "atkName": "Garras e presas: corpo a corpo",
      "atkDmg": "2d6+7 fís",
      "features": [
        "Voador (passiva)",
        "Guincho (ação)",
        "Guardião (reação)"
      ]
    },
    {
      "id": "adv_095",
      "name": "Hidra",
      "tier": 3,
      "type": "Solo",
      "difficulty": 18,
      "thresholds": "19/35",
      "hp": 10,
      "stress": 5,
      "atkMod": "+3",
      "atkName": "Mordida: próximo",
      "atkDmg": "2d12+2 fís",
      "features": [
        "Bicho de Várias Cabeças (passiva)",
        "Inclemente (X) (passiva)",
        "Berro Aterrorizante (ação)",
        "Regeneração (ação)"
      ]
    },
    {
      "id": "adv_096",
      "name": "V Ampiro",
      "tier": 3,
      "type": "Comum",
      "difficulty": 16,
      "thresholds": "18/35",
      "hp": 5,
      "stress": 4,
      "atkMod": "+3",
      "atkName": "Rapieira: corpo a corpo",
      "atkDmg": "3d8 fís",
      "features": [
        "Mordida Vampírica (ação)",
        "Forma de Névoa (reação)"
      ]
    },
    {
      "id": "adv_097",
      "name": "Oscilume Adul To",
      "tier": 3,
      "type": "Solo",
      "difficulty": 17,
      "thresholds": "20/35",
      "hp": 12,
      "stress": 6,
      "atkMod": "+3",
      "atkName": "Asas afiadas: muito próximo",
      "atkDmg": "3d20 fís",
      "features": [
        "Inclemente (4) (passiva)",
        "Nunca Erra (passiva)",
        "Voo Mortal (passiva)",
        "Dança Mental (ação)"
      ]
    },
    {
      "id": "adv_098",
      "name": "V Ampiro Mestre",
      "tier": 3,
      "type": "Líder",
      "difficulty": 17,
      "thresholds": "22/42",
      "hp": 6,
      "stress": 6,
      "atkMod": "+5",
      "atkName": "Rapieira: corpo a corpo",
      "atkDmg": "2d20+4 fís",
      "features": [
        "Aterrorizante (passiva)",
        "Olhe nos Meus Olhos (passiva)",
        "Começou a Caçada (ação)",
        "Consumir Seguidores (ação)"
      ]
    },
    {
      "id": "adv_099",
      "name": "Arquinecromante",
      "tier": 4,
      "type": "Líder",
      "difficulty": 21,
      "thresholds": "33/66",
      "hp": 9,
      "stress": 8,
      "atkMod": "+6",
      "atkName": "Raio necrótico: distante",
      "atkDmg": "4d12+8 mág",
      "features": [
        "Dança da Morte (ação)",
        "Feixe Decadente (ação)",
        "Portões da Morte (ação)",
        "Hoje Não, Meus Caros (reação)"
      ]
    },
    {
      "id": "adv_100",
      "name": "Caído, Feiticeiro",
      "tier": 4,
      "type": "Assistente",
      "difficulty": 19,
      "thresholds": "26/42",
      "hp": 6,
      "stress": 5,
      "atkMod": "+4",
      "atkName": "Cajado Corrupto: distante",
      "atkDmg": "4d6+10 mág",
      "features": [
        "Conflagração (ação)",
        "Prisão de Pesadelos (ação)",
        "Escorregadio (reação)",
        "Grilhões da Culpa (reação)"
      ]
    },
    {
      "id": "adv_101",
      "name": "Caído, General Arrasa-reinos",
      "tier": 4,
      "type": "Solo",
      "difficulty": 20,
      "thresholds": "36/66",
      "hp": 8,
      "stress": 5,
      "atkMod": "+7",
      "atkName": "Chicote de farpas: próximo",
      "atkDmg": "4d8+7 fís",
      "features": [
        "Armadura de Brasas (passiva)",
        "Inclemente (2) (passiva)",
        "Chicote Atormentador (ação)",
        "Arauto da Ruína (reação)"
      ]
    },
    {
      "id": "adv_102",
      "name": "Caído, General Campeão Invicto",
      "tier": 4,
      "type": "Solo",
      "difficulty": 18,
      "thresholds": "35/58",
      "hp": 11,
      "stress": 5,
      "atkMod": "+8",
      "atkName": "Espada quebra-corações: muito próximo",
      "atkDmg": "4d12+13 fís",
      "features": [
        "Armadura Inconstante (passiva)",
        "Inclemente (3) (passiva)",
        "Golpe Destruidor (ação)",
        "Infindáveis Legiões (ação)"
      ]
    },
    {
      "id": "adv_103",
      "name": "Dragão Vulcânico, Flagelo de Magma",
      "tier": 4,
      "type": "Solo",
      "difficulty": 20,
      "thresholds": "30/58",
      "hp": 7,
      "stress": 5,
      "atkMod": "+9",
      "atkName": "Garras cobertas de lava: próximo",
      "atkDmg": "4d12+4 fís",
      "features": [
        "Inclemente (3) (passiva)",
        "Escamas Rachadas (passiva)",
        "Erupção (ação)",
        "Poder Pulverizante (ação)"
      ]
    },
    {
      "id": "adv_104",
      "name": "Dragão Vulcânico, Predador de Obsidiana",
      "tier": 4,
      "type": "Solo",
      "difficulty": 19,
      "thresholds": "33/65",
      "hp": 6,
      "stress": 5,
      "atkMod": "+8",
      "atkName": "Garras de obsidiana: próximo",
      "atkDmg": "4d10+4 fis",
      "features": [
        "Escamas de Obsidiana (passiva)",
        "Inclemente (2) (passiva)",
        "Voador (passiva)",
        "Bomba Rasante (ação)"
      ]
    },
    {
      "id": "adv_105",
      "name": "Dragão Vulcânico, Tirano das Cinzas",
      "tier": 4,
      "type": "Solo",
      "difficulty": 18,
      "thresholds": "29/55",
      "hp": 8,
      "stress": 5,
      "atkMod": "+10",
      "atkName": "Garras e dentes: próximo",
      "atkDmg": "4d12+15 fís",
      "features": [
        "Acuado (passiva)",
        "Asas Feridas (passiva)",
        "Inclemente (4) (passiva)",
        "Reduzir a Cinzas (passiva)"
      ]
    },
    {
      "id": "adv_106",
      "name": "Exal Tado, Arqueiro",
      "tier": 4,
      "type": "Atirador",
      "difficulty": 19,
      "thresholds": "25/45",
      "hp": 3,
      "stress": 2,
      "atkMod": "+4",
      "atkName": "Arco longo santo: distante",
      "atkDmg": "4d8+8 fís",
      "features": [
        "Punição dos Culpados (passiva)",
        "Saraivada Divina (ação)"
      ]
    },
    {
      "id": "adv_107",
      "name": "Kraken",
      "tier": 4,
      "type": "Solo",
      "difficulty": 20,
      "thresholds": "35/70",
      "hp": 11,
      "stress": 8,
      "atkMod": "+7",
      "atkName": "Tentáculos: próximo",
      "atkDmg": "4d12+10 fís",
      "features": [
        "Inclemente (3) (passiva)",
        "Múltiplos Tentáculos (passiva)",
        "Agarrar e Afogar (ação)",
        "Jato Fervente (ação)"
      ]
    },
    {
      "id": "adv_108",
      "name": "Oráculo da Perdição",
      "tier": 4,
      "type": "Solo",
      "difficulty": 20,
      "thresholds": "38/68",
      "hp": 11,
      "stress": 10,
      "atkMod": "+8",
      "atkName": "Ataque psíquico: distante",
      "atkDmg": "4d8+9 mág",
      "features": [
        "Aterrorizante (passiva)",
        "Fechar Paredes (passiva)",
        "Invocar Atormentadores (ação)",
        "Prever Destino (ação)"
      ]
    },
    {
      "id": "adv_109",
      "name": "Reinos Exteriores, Abominação",
      "tier": 4,
      "type": "Brutamonte",
      "difficulty": 19,
      "thresholds": "35/71",
      "hp": 7,
      "stress": 5,
      "atkMod": "+2d4",
      "atkName": "Pseudópode gigante: muito próximo",
      "atkDmg": "4d6+13 mág",
      "features": [
        "Forma Caótica (passiva)",
        "Presença Desconcertante (passiva)",
        "Abalar Realidade (ação)",
        "Forma Irreal (reação)"
      ]
    },
    {
      "id": "adv_110",
      "name": "Serafim Supremo",
      "tier": 4,
      "type": "Líder",
      "difficulty": 20,
      "thresholds": "37/70",
      "hp": 7,
      "stress": 5,
      "atkMod": "+8",
      "atkName": "Espada sagrada: muito próximo",
      "atkDmg": "4d10+10 fís",
      "features": [
        "Inclemente (3) (passiva)",
        "Voo Divino (passiva)",
        "Julgamento (ação)",
        "Raios Divinos (ação)"
      ]
    },
    {
      "id": "adv_111",
      "name": "Zumbi Aperfeiçoado",
      "tier": 4,
      "type": "Brutamonte",
      "difficulty": 20,
      "thresholds": "40/70",
      "hp": 9,
      "stress": 4,
      "atkMod": "+4",
      "atkName": "Machado grande: muito próximo",
      "atkDmg": "4d12+15 fís",
      "features": [
        "Aterrorizante (passiva)",
        "Presença Aterradora (passiva)",
        "Golpe Perfeito (ação)",
        "Oportunista (reação)"
      ]
    }
  ],
  "environments": [
    {
      "id": "env_01",
      "name": "Bosque Esquecido",
      "tier": 1,
      "type": "Exploração",
      "difficulty": "11",
      "impulses": "atrair os curiosos, ecoar o passado",
      "desc": "Um antigo bosque druídico abandonado e retomado pela natureza."
    },
    {
      "id": "env_02",
      "name": "Ascenção Íngreme",
      "tier": 1,
      "type": "Travessia",
      "difficulty": "12",
      "impulses": "atirar despreparados às rochas, atrair pessoas com",
      "desc": "Um penhasco rochoso e íngreme, alto o suficiente para oferecer perigo."
    },
    {
      "id": "env_03",
      "name": "Emboscada",
      "tier": 1,
      "type": "Evento",
      "difficulty": "especial",
      "impulses": "agrupar-se, escapar, proteger os mais vulneráveis",
      "desc": "Uma emboscada feita pelo grupo a fim de surpreender um adversário."
    },
    {
      "id": "env_04",
      "name": "Emboscados",
      "tier": 1,
      "type": "Evento",
      "difficulty": "especial",
      "impulses": "dividir, cercar, subjugar",
      "desc": "Uma emboscada feita para pegar o grupo desprevenido."
    },
    {
      "id": "env_05",
      "name": "Localidade Estratégica",
      "tier": 1,
      "type": "Social",
      "difficulty": "12",
      "impulses": "levar os desesperados à ruína, lucrar com esperanças vãs",
      "desc": "Uma pequena cidade na fronteira de uma nação ou região, próxima"
    },
    {
      "id": "env_06",
      "name": "Manancial Raivoso",
      "tier": 1,
      "type": "Travessia",
      "difficulty": "10",
      "impulses": "arrastar despreparados, cruzar bancos de areia,",
      "desc": "Um rio de águas velozes, sem ponte para travessia, e profundo"
    },
    {
      "id": "env_07",
      "name": "Ta Verna Local",
      "tier": 1,
      "type": "Social",
      "difficulty": "10",
      "impulses": "dar oportunidades aos aventureiros, juntar a comunidade",
      "desc": "Uma taverna muito animada que serve de local de encontro na cidade."
    },
    {
      "id": "env_08",
      "name": "Mercado Movimentado",
      "tier": 1,
      "type": "Social",
      "difficulty": "10",
      "impulses": "comprar barato e vender caro, instigar e atrair com",
      "desc": "Ocoração econômico de um assentamento, com artesãos locais,"
    },
    {
      "id": "env_09",
      "name": "Cidade Assombrada",
      "tier": 2,
      "type": "Exploração",
      "difficulty": "14",
      "impulses": "desorientar e confundir, replicar calamidades",
      "desc": "Uma cidade abandonada e assombrada por espíritos de eras passadas."
    },
    {
      "id": "env_10",
      "name": "Passagem Montanhosa",
      "tier": 2,
      "type": "Travessia",
      "difficulty": "15",
      "impulses": "cobrar um preço alto em energia e suprimentos, revelar",
      "desc": "Picos rochosos que atravessam as nuvens com caminhos e"
    },
    {
      "id": "env_11",
      "name": "Ritual de Cul Tistas",
      "tier": 2,
      "type": "Evento",
      "difficulty": "14",
      "impulses": "profanar a terra, unir o Plano Mortal aos Círculos Inferiores",
      "desc": "Um culto dos Deuses Caídos que se reúne ao redor do símbolo de"
    },
    {
      "id": "env_12",
      "name": "Templo Exal Tado",
      "tier": 2,
      "type": "Social",
      "difficulty": "13",
      "impulses": "ajudar e socorrer os fiéis, conectar o Plano Mortal",
      "desc": "Um templo movimentado e bem-cuidado, que oferece curas e"
    },
    {
      "id": "env_13",
      "name": "Cerco Ao Castelo",
      "tier": 3,
      "type": "Evento",
      "difficulty": "17",
      "impulses": "criar tensão, eliminar a vontade de lutar, quebrar a muralha",
      "desc": "Um cerco ativo com atacantes tentando entrar num castelo fortificado."
    },
    {
      "id": "env_14",
      "name": "Batalha Campal",
      "tier": 3,
      "type": "Evento",
      "difficulty": "17",
      "impulses": "derramar sangue por ganância e glória, tomar pessoas,",
      "desc": "Um combate massivo entre dois grupos de combatentes armados."
    },
    {
      "id": "env_15",
      "name": "Coração Ardente da Floresta",
      "tier": 3,
      "type": "Exploração",
      "difficulty": "16",
      "impulses": "corromper as matas, criar um ritmo estranho a ser",
      "desc": "Cinzas azuladas preenchem o ar ao redor de uma imensa árvore"
    },
    {
      "id": "env_16",
      "name": "Corte Imperial",
      "tier": 4,
      "type": "Social",
      "difficulty": "20",
      "impulses": "justificar e perpetuar o poder do império, seduzir rivais",
      "desc": "Omajestoso domínio de um império poderoso, ricamente decorado"
    },
    {
      "id": "env_17",
      "name": "Ossuário do Necromante",
      "tier": 4,
      "type": "Exploração",
      "difficulty": "19",
      "impulses": "confundir intrusos, liberar uma onda de mortos-vivos,",
      "desc": "Uma cripta empoeirada com uma biblioteca, corredores confusos e"
    },
    {
      "id": "env_18",
      "name": "Usurpação Divina",
      "tier": 4,
      "type": "Evento",
      "difficulty": "20",
      "impulses": "coletar poder, inspirar temor, silenciar dissidentes",
      "desc": "Um ritual massivo projetado para derrubar os portões da Graça"
    },
    {
      "id": "env_19",
      "name": "Reino do Caos",
      "tier": 4,
      "type": "Travessia",
      "difficulty": "20",
      "impulses": "aniquilar certezas, consumir poder, desafiar a lógica",
      "desc": "Espaço sobrenatural, onde leis da realidade são instáveis e perigosas."
    }
  ],
  "treasures": [
    {
      "id": "tr_i_01",
      "roll": 1,
      "kind": "Item",
      "name": "Saco de Dormir de Qualidade",
      "desc": "Durante o repouso, você automaticamente recupera 1 Ponto de Fadiga."
    },
    {
      "id": "tr_i_02",
      "roll": 2,
      "kind": "Item",
      "name": "Apito-flauta",
      "desc": "Este apito artesanal tem um som bastante marcante. Quando assoprado, seu timbre estridente pode ser ouvido em um raio de 1 km e meio."
    },
    {
      "id": "tr_i_03",
      "roll": 3,
      "kind": "Item",
      "name": "Aljava de Carga",
      "desc": "Quando acertar um ataque feito com uma flecha que estava nesta aljava, você recebe um bônus na rolagem de dano igual ao seu patamar."
    },
    {
      "id": "tr_i_04",
      "roll": 4,
      "kind": "Item",
      "name": "Tocha de Alistair",
      "desc": "Você pode acender esta tocha mágica sempre que desejar. Aluz das chamas preenche um espaço muito maior do que deveria, o suficiente para iluminar uma caverna como se fosse dia dentro dela."
    },
    {
      "id": "tr_i_05",
      "roll": 5,
      "kind": "Item",
      "name": "Orbes da",
      "desc": "Comunicação Criaturas segurando esse par de orbes podem se comunicar independentemente da distância que estejam uma da outra."
    },
    {
      "id": "tr_i_06",
      "roll": 6,
      "kind": "Item",
      "name": "Algemas",
      "desc": "Um par de algemas com uma chave."
    },
    {
      "id": "tr_i_07",
      "roll": 7,
      "kind": "Item",
      "name": "Capa Arcana",
      "desc": "Se tiver um atributo de conjuração, a criatura usando esta capa pode ajustar sua cor, textura e tamanho."
    },
    {
      "id": "tr_i_08",
      "roll": 8,
      "kind": "Item",
      "name": "Rede Trançada",
      "desc": "Você pode fazer um teste de Acuidade usando esta rede para prender uma criatura pequena. Um alvo preso pode escapar passando em um teste de ataque (16)."
    },
    {
      "id": "tr_i_09",
      "roll": 9,
      "kind": "Item",
      "name": "Jarro de",
      "desc": "Fogo Derramar o líquido estranho deste jarro produz fogo imediatamente. Ele recarrega a cada descanso longo."
    },
    {
      "id": "tr_i_10",
      "roll": 10,
      "kind": "Item",
      "name": "Cajado Suspenso",
      "desc": "Este cajado achatado está entalhado com runas. Quando ativado, ele fica imediatamente suspenso no ar. Até que seja desativado, ele não faz o menor movimento, não respeita as regras da realidade e não sai do lugar."
    },
    {
      "id": "tr_i_11",
      "roll": 11,
      "kind": "Item",
      "name": "Pedra do Glamour",
      "desc": "Use esta pedra pequena para gravar a aparência de uma pessoa que você pode ver. Gaste 1 Ponto de Esperança para, como uma ilusão, recriar esta aparência magicamente em seu corpo."
    },
    {
      "id": "tr_i_12",
      "roll": 12,
      "kind": "Item",
      "name": "Baú Vazio",
      "desc": "Este baú mágico aparenta estar vazio. Após dizer uma palavra ou ação específica para abrir o baú, você consegue ver os objetos que estão armazenados nele."
    },
    {
      "id": "tr_i_13",
      "roll": 13,
      "kind": "Item",
      "name": "Caixinha do Companheiro",
      "desc": "Esta caixinha pode abrigar um companheiro animal pequeno. Enquanto o companheiro estiver lá dentro, tanto ele quanto a caixinha são imunes a todos os tipos de dano e a quaisquer efeitos prejudiciais."
    },
    {
      "id": "tr_i_14",
      "roll": 14,
      "kind": "Item",
      "name": "Flechas Perfurantes",
      "desc": "3 vezes por descanso, ao acertar um ataque com uma destas flechas, você pode somar sua Proficiência à rolagem de dano."
    },
    {
      "id": "tr_i_15",
      "roll": 15,
      "kind": "Item",
      "name": "Pedra da",
      "desc": "Resiliência Incruste esta pedra em uma armadura que ainda não tenha uma habilidade; ela recebe a habilidade abaixo. Resiliente: antes de marcar seu último Ponto de Armadura, role 1d6. Em um resultado 6, reduza a gravidade do dano em 1 limiar sem marcar 1 PA."
    },
    {
      "id": "tr_i_16",
      "roll": 16,
      "kind": "Item",
      "name": "Chave Mestra",
      "desc": "Ao usar esta chave para abrir uma porta trancada, você faz o teste de Acuidade com vantagem."
    },
    {
      "id": "tr_i_17",
      "roll": 17,
      "kind": "Item",
      "name": "Prisma Arcano",
      "desc": "Ative este prisma em um local à sua escolha. Aliados próximos dele recebem um bônus de +1 em seus testes de conjuração. Enquanto estiver ativo, o prisma não pode ser movido. Uma vez desativado, você não pode ativar o prisma novamente até o próximo descanso lon"
    },
    {
      "id": "tr_i_18",
      "roll": 18,
      "kind": "Item",
      "name": "Receita de",
      "desc": "Poção de Vigor Menor Como um movimento de repouso, você pode usar o osso de uma criatura para criar uma Poção de Vigor Menor."
    },
    {
      "id": "tr_i_19",
      "roll": 19,
      "kind": "Item",
      "name": "Receita de",
      "desc": "Poção de Vida Menor Como um movimento de repouso, você pode usar um frasco de sangue para criar uma Poção de Vida Menor. 129Capítulo 2: Tesouro"
    },
    {
      "id": "tr_i_20",
      "roll": 20,
      "kind": "Item",
      "name": "Bússolas Harmônicas",
      "desc": "Duas bússolas que sempre apontam uma na direção da outra, não importa a distância entre elas."
    },
    {
      "id": "tr_i_21",
      "roll": 21,
      "kind": "Item",
      "name": "Espírito Sussurrante",
      "desc": "Este espírito menor se acomoda na curva do seu canal auditivo, sussurrando conselhos úteis durante o combate. Uma vez por descanso curto, você pode fazer um teste de ataque com vantagem."
    },
    {
      "id": "tr_i_22",
      "roll": 22,
      "kind": "Item",
      "name": "Luvas-lagartixa",
      "desc": "Você pode escalar superfícies verticais e andar no teto."
    },
    {
      "id": "tr_i_23",
      "roll": 23,
      "kind": "Item",
      "name": "Arquivo Infausto",
      "desc": "Anote o nome, descrição e detalhes de até três criaturas hostis dentro deste livro. Você recebe um bônus de +1 em seus testes contra essas criaturas."
    },
    {
      "id": "tr_i_24",
      "roll": 24,
      "kind": "Item",
      "name": "Receita de",
      "desc": "Frasco de Fumaça Negra Como movimento de repouso, você pode marcar 1 Ponto de Fadiga para criar um Frasco de Fumaça Negra."
    },
    {
      "id": "tr_i_25",
      "roll": 25,
      "kind": "Item",
      "name": "Pedra da",
      "desc": "Brutalidade Incruste esta pedra em uma arma que ainda não tem uma habilidade; ela recebe a habilidade abaixo. Brutal: quando rolar o valor máximo em um dado de dano, role +1 dado de dano."
    },
    {
      "id": "tr_i_26",
      "roll": 26,
      "kind": "Item",
      "name": "Pedra do",
      "desc": "Poder Incruste esta pedra em uma arma que ainda não tem uma habilidade; ela recebe a habilidade abaixo. Poderosa: ao acertar um ataque, role +1 dado de dano e descarte o de resultado mais baixo."
    },
    {
      "id": "tr_i_27",
      "roll": 27,
      "kind": "Item",
      "name": "Paraquedas",
      "desc": "Quando estiver caindo, marque 1 Ponto de Fadiga para usar este item e planar em segurança até o chão."
    },
    {
      "id": "tr_i_28",
      "roll": 28,
      "kind": "Item",
      "name": "Anel do Silêncio",
      "desc": "Gaste 1 Ponto de Esperança para ativar este anel. Seus passos não emitem sons até seu próximo descanso."
    },
    {
      "id": "tr_i_29",
      "roll": 29,
      "kind": "Item",
      "name": "Pingente Tranquilizante",
      "desc": "Quando estiver prestes a marcar seu último PF, role 1d6. Se rolar 5 ou mais, você não precisa marcá-lo."
    },
    {
      "id": "tr_i_30",
      "roll": 30,
      "kind": "Item",
      "name": "Frasco Duplo",
      "desc": "Este frasco pode conter dois líquidos diferentes. Alterne entre eles ativando um pequeno interruptor lateral."
    },
    {
      "id": "tr_i_31",
      "roll": 31,
      "kind": "Item",
      "name": "Bolsa de",
      "desc": "Areia Errática Com um sucesso em um teste de Presença (10), você convence esta pequena bolsa a ser muito mais pesada ou leve. Além disso, se passar em um teste de Acuidade (10), você pode soprar um pouco de areia no rosto de um alvo para deixá-lo temporariamen"
    },
    {
      "id": "tr_i_32",
      "roll": 32,
      "kind": "Item",
      "name": "Anel da Resistência",
      "desc": "Uma vez por descanso longo, ative este anel após ser atingido por um ataque para reduzir o dano à metade."
    },
    {
      "id": "tr_i_33",
      "roll": 33,
      "kind": "Item",
      "name": "Pena de Fênix",
      "desc": "Se tiver pelo menos uma Pena de Fênix consigo quando ficar inconsciente, você recebe um bônus de +1 no teste que determina se vai ou não ficar com uma cicatriz."
    },
    {
      "id": "tr_i_34",
      "roll": 34,
      "kind": "Item",
      "name": "Caixa das Muitas Posses",
      "desc": "Uma vez por descanso longo, você pode abrir essa pequena caixa e rolar 1d12. Se rolar de 1 a 6, ela está vazia. Se rolar de 7 a 10, ela tem um consumível comum aleatório. Se rolar de 11 a 12, ela tem dois consumíveis comuns aleatórios."
    },
    {
      "id": "tr_i_35",
      "roll": 35,
      "kind": "Item",
      "name": "Amuleto do Alcance",
      "desc": "Você pode engastar este amuleto a uma arma de alcance corpo a corpo. 3 vezes por descanso, você pode ativar este amuleto para atacar um alvo próximo."
    },
    {
      "id": "tr_i_36",
      "roll": 36,
      "kind": "Item",
      "name": "Semente de",
      "desc": "Portal Plante esta semente no chão para que um portal surja no local em 24h. Você pode usá-lo para viajar até qualquer outro lugar onde tenha plantado uma Semente de Portal. Um portal é destruído se sofrer dano mágico."
    },
    {
      "id": "tr_i_37",
      "roll": 37,
      "kind": "Item",
      "name": "Corrente dos",
      "desc": "Princípios Como um movimento de repouso, você pode meditar sobre um ideal ou princípio que lhe é importante, focando sua força de vontade nesta corrente. Uma vez por descanso longo, você pode gastar 1 Ponto de Esperança para rolar 1d20 como seu Dado de Esperan"
    },
    {
      "id": "tr_i_38",
      "roll": 38,
      "kind": "Item",
      "name": "Amuleto do Desaparecimento",
      "desc": "Uma vez por descanso longo, ative este amuleto para ficar Escondido até se mover. Enquanto estiver Escondido desta forma, você continua invisível mesmo que o adversário vá para onde normalmente poderia vê-lo."
    },
    {
      "id": "tr_i_39",
      "roll": 39,
      "kind": "Item",
      "name": "Medalhão da",
      "desc": "Esperança Em um descanso longo, se você tiver 6 Pontos de Esperança, você pode gastar 1 Ponto de Esperança para impregnar este medalhão com sua determinação. Quando sua Esperança chegar a 0, você pode usar o medalhão para receber imediatamente 1 Ponto de Esper"
    },
    {
      "id": "tr_i_40",
      "roll": 40,
      "kind": "Item",
      "name": "Bolsa Infinita",
      "desc": "Ao armazenar objetos nesta bolsa, eles ficam em uma dimensão de bolso cujo espaço nunca acaba. Você pode pegar um item de lá sempre que desejar."
    },
    {
      "id": "tr_i_41",
      "roll": 41,
      "kind": "Item",
      "name": "Relíquia da",
      "desc": "Velocidade Sua Agilidade aumenta em +1. Você só pode usar uma relíquia."
    },
    {
      "id": "tr_i_42",
      "roll": 42,
      "kind": "Item",
      "name": "Relíquia do",
      "desc": "Impulso Sua Força aumenta em +1. Você só pode usar uma relíquia."
    },
    {
      "id": "tr_i_43",
      "roll": 43,
      "kind": "Item",
      "name": "Relíquia do",
      "desc": "Controle Sua Acuidade aumenta em +1. Você só pode usar uma relíquia."
    },
    {
      "id": "tr_i_44",
      "roll": 44,
      "kind": "Item",
      "name": "Relíquia da",
      "desc": "Sintonia Seu Instinto aumenta em +1. Você só pode usar uma relíquia."
    },
    {
      "id": "tr_i_45",
      "roll": 45,
      "kind": "Item",
      "name": "Relíquia do",
      "desc": "Charme Sua Presença aumenta em +1. Você só pode usar uma relíquia."
    },
    {
      "id": "tr_i_46",
      "roll": 46,
      "kind": "Item",
      "name": "Relíquia da",
      "desc": "Iluminação Seu Conhecimento aumenta em +1. Você só pode usar uma relíquia."
    },
    {
      "id": "tr_i_47",
      "roll": 47,
      "kind": "Item",
      "name": "Relíquia do Aperfeiçoamento",
      "desc": "Você recebe um bônus de +1 em uma Experiência à sua escolha. Você só pode usar uma relíquia."
    },
    {
      "id": "tr_i_48",
      "roll": 48,
      "kind": "Item",
      "name": "Pingente do Oscilume",
      "desc": "Enquanto estiver com este pingente, suas armas de alcance corpo a corpo que causam dano físico são cobertas por filamentos brilhantes, permitindo-as atacar alvos Muito próximos."
    },
    {
      "id": "tr_i_49",
      "roll": 49,
      "kind": "Item",
      "name": "Botas do Passo D'água",
      "desc": "Você consegue caminhar sobre a superfície da água como se estivesse em terreno macio."
    },
    {
      "id": "tr_i_50",
      "roll": 50,
      "kind": "Item",
      "name": "Companheiro de Argila",
      "desc": "Quando esculpir esta bola de argila no formato de um companheiro animal, ela se comporta como aquele animal. Por exemplo, uma aranha de argila pode soltar teias feitas de argila, enquanto um pássaro de argila consegue voar. Ocompanheiro de argila retém suas me"
    },
    {
      "id": "tr_i_51",
      "roll": 51,
      "kind": "Item",
      "name": "Receita de",
      "desc": "Pó Mítico Como um movimento de repouso você pode usar um punhado de ouro em pó para criar Pó Mítico."
    },
    {
      "id": "tr_i_52",
      "roll": 52,
      "kind": "Item",
      "name": "Fragmento de Memória",
      "desc": "Uma vez por descanso longo você pode gastar 2 Pontos de Esperança para trocar uma carta de domínio da sua mão por uma da sua reserva sem pagar seu custo de troca."
    },
    {
      "id": "tr_i_53",
      "roll": 53,
      "kind": "Item",
      "name": "Gema da",
      "desc": "Velocidade Incruste esta gema em uma arma. Ao fazer isso, você pode usar Agilidade para fazer testes de ataque com ela."
    },
    {
      "id": "tr_i_54",
      "roll": 54,
      "kind": "Item",
      "name": "Gema do",
      "desc": "Impulso Incruste esta gema em uma arma. Ao fazer isso, você pode usar Força para fazer testes de ataque com ela."
    },
    {
      "id": "tr_i_55",
      "roll": 55,
      "kind": "Item",
      "name": "Gema do",
      "desc": "Controle Incruste esta gema em uma arma. Ao fazer isso, você pode usar Acuidade para fazer testes de ataque com ela."
    },
    {
      "id": "tr_i_56",
      "roll": 56,
      "kind": "Item",
      "name": "Gema da",
      "desc": "Sintonia Incruste esta gema em uma arma. Ao fazer isso, você pode usar Instinto para fazer testes de ataque com ela."
    },
    {
      "id": "tr_i_57",
      "roll": 57,
      "kind": "Item",
      "name": "Gema do",
      "desc": "Charme Incruste esta gema em uma arma. Ao fazer isso, você pode usar Presença para fazer testes de ataque com ela."
    },
    {
      "id": "tr_i_58",
      "roll": 58,
      "kind": "Item",
      "name": "Gema da",
      "desc": "Iluminação Incruste esta gema em uma arma. Ao fazer isso, você pode usar Conhecimento para fazer testes de ataque com ela."
    },
    {
      "id": "tr_i_59",
      "roll": 59,
      "kind": "Item",
      "name": "Anel da Vontade de Ferro",
      "desc": "Uma vez por sessão, quando o mestre gastar Pontos de Medo, você pode gastar 4 Pontos de Esperança para cancelar os efeitos gerados por este gasto de Medo."
    },
    {
      "id": "tr_i_60",
      "roll": 60,
      "kind": "Item",
      "name": "Cinturão da Unidade",
      "desc": "Uma vez por sessão, você pode gastar 5 Pontos de Esperança para iniciar um teste em dupla com três personagens em vez de dois. BOLSA DE AREIA ERRÁTICA SACO DE DORMIR DE ALTA QUALIDADE BÚSSOLAS HARMÔNICAS TOCHA DE ALISTAIR FLECHAS PERFURANTES GEMA DO CONTROLE G"
    },
    {
      "id": "tr_c_01",
      "roll": 1,
      "kind": "Consumível",
      "name": "Poção da Velocidade",
      "desc": "Você recebe um bônus de +1 em seu próximo teste de Agilidade."
    },
    {
      "id": "tr_c_02",
      "roll": 2,
      "kind": "Consumível",
      "name": "Poção do Impulso",
      "desc": "Você recebe um bônus de +1 em seu próximo teste de Força."
    },
    {
      "id": "tr_c_03",
      "roll": 3,
      "kind": "Consumível",
      "name": "Poção do Controle",
      "desc": "Você recebe um bônus de +1 em seu próximo teste de Acuidade."
    },
    {
      "id": "tr_c_04",
      "roll": 4,
      "kind": "Consumível",
      "name": "Poção da Sintonia",
      "desc": "Você recebe um bônus de +1 em seu próximo teste de Instinto."
    },
    {
      "id": "tr_c_05",
      "roll": 5,
      "kind": "Consumível",
      "name": "Poção do Charme",
      "desc": "Você recebe um bônus de +1 em seu próximo teste de Presença."
    },
    {
      "id": "tr_c_06",
      "roll": 6,
      "kind": "Consumível",
      "name": "Poção da Iluminação",
      "desc": "Você recebe um bônus de +1 em seu próximo teste de Conhecimento."
    },
    {
      "id": "tr_c_07",
      "roll": 7,
      "kind": "Consumível",
      "name": "Poção de Vida Menor",
      "desc": "Recupere 1d4 Pontos de Vida."
    },
    {
      "id": "tr_c_08",
      "roll": 8,
      "kind": "Consumível",
      "name": "Poção de Vigor Menor",
      "desc": "Recupere 1d4 Pontos de Fadiga."
    },
    {
      "id": "tr_c_09",
      "roll": 9,
      "kind": "Consumível",
      "name": "Veneno de Presâmia",
      "desc": "Você pode aplicar este veneno a uma arma que causa dano físico para somar 1d6 em sua próxima rolagem de dano com ela."
    },
    {
      "id": "tr_c_10",
      "roll": 10,
      "kind": "Consumível",
      "name": "Folhas de Varik",
      "desc": "Você pode comer as folhas para receber 2 Pontos de Esperança."
    },
    {
      "id": "tr_c_11",
      "roll": 11,
      "kind": "Consumível",
      "name": "Frasco de Gota Lunar",
      "desc": "Quando beber o conteúdo deste frasco, você consegue enxergar na escuridão até seu próximo descanso."
    },
    {
      "id": "tr_c_12",
      "roll": 12,
      "kind": "Consumível",
      "name": "Fragmento Arcano Instável",
      "desc": "Você pode fazer um teste de Acuidade para lançar este fragmento em um grupo distante de adversários. Alvos atingidos sofrem 1d20 de dano mág."
    },
    {
      "id": "tr_c_13",
      "roll": 13,
      "kind": "Consumível",
      "name": "Poção da Estabilidade",
      "desc": "Você pode fazer um movimento de repouso adicional. 14 Veneno de Presâmia Aprimorado Você pode aplicar este veneno a uma arma que causa dano físico para somar 1d8 em sua próxima rolagem de dano com ela."
    },
    {
      "id": "tr_c_15",
      "roll": 15,
      "kind": "Consumível",
      "name": "Pó do Estalo",
      "desc": "Marque 1 Ponto de Fadiga para recuperar 1 Ponto de Vida."
    },
    {
      "id": "tr_c_16",
      "roll": 16,
      "kind": "Consumível",
      "name": "Frasco de Fumaça Negra",
      "desc": "Ao ser alvo de um ataque, use este frasco e role um número de d6 igual à sua Agilidade. Some o valor mais alto à sua Evasão contra este ataque."
    },
    {
      "id": "tr_c_17",
      "roll": 17,
      "kind": "Consumível",
      "name": "Raiz da Cambalhota",
      "desc": "Coma esta raiz para saltar para um ponto em alcance distante uma vez sem precisar fazer teste."
    },
    {
      "id": "tr_c_18",
      "roll": 18,
      "kind": "Consumível",
      "name": "Molde de Argila",
      "desc": "Você pode gastar 1 Ponto de Esperança para usar esta argila, deixando seu rosto irreconhecível até seu próximo descanso."
    },
    {
      "id": "tr_c_19",
      "roll": 19,
      "kind": "Consumível",
      "name": "Poção de Vida",
      "desc": "Recupere 1d4+1 Pontos de Vida."
    },
    {
      "id": "tr_c_20",
      "roll": 20,
      "kind": "Consumível",
      "name": "Poção de Vigor",
      "desc": "Recupere 1d4+1 Pontos de Fadiga."
    },
    {
      "id": "tr_c_21",
      "roll": 21,
      "kind": "Consumível",
      "name": "Remendo de Armadura",
      "desc": "Ao usar este item, gaste um número qualquer de Pontos de Esperança e recuperar o mesmo número de PA."
    },
    {
      "id": "tr_c_22",
      "roll": 22,
      "kind": "Consumível",
      "name": "Unguento de Guelras",
      "desc": "Você pode aplicar este unguento em seu pescoço para respirar sob a água por um número de minutos igual ao seu nível."
    },
    {
      "id": "tr_c_23",
      "roll": 23,
      "kind": "Consumível",
      "name": "Pergaminho da Cópia",
      "desc": "Ao tocar outro pergaminho com este, você copia perfeitamente os conteúdos do segundo pergaminho. Após ser usado, este pergaminho se torna um pedaço de papel mundano. 24 Fragmento Arcano Aprimorado Você pode fazer um teste de Acuidade para lançar este fragmento"
    },
    {
      "id": "tr_c_26",
      "roll": 26,
      "kind": "Consumível",
      "name": "Poção do Impulso Maior",
      "desc": "Você recebe um bônus de +1 em Força até seu próximo descanso."
    },
    {
      "id": "tr_c_27",
      "roll": 27,
      "kind": "Consumível",
      "name": "Poção do Controle Maior",
      "desc": "Você recebe um bônus de +1 em Acuidade até seu próximo descanso."
    },
    {
      "id": "tr_c_28",
      "roll": 28,
      "kind": "Consumível",
      "name": "Poção da Sintonia Maior",
      "desc": "Você recebe um bônus de +1 em Instinto até seu próximo descanso."
    },
    {
      "id": "tr_c_29",
      "roll": 29,
      "kind": "Consumível",
      "name": "Poção do Charme Maior",
      "desc": "Você recebe um bônus de +1 em Presença até seu próximo descanso. 30 Poção da Iluminação Maior Você recebe um bônus de +1 em Conhecimento até seu próximo descanso."
    },
    {
      "id": "tr_c_31",
      "roll": 31,
      "kind": "Consumível",
      "name": "Sangue dos Yorgi",
      "desc": "Você pode beber este sangue para desaparecer do local em que está e imediatamente aparecer em um ponto em alcance muito distante que você consiga ver."
    },
    {
      "id": "tr_c_32",
      "roll": 32,
      "kind": "Consumível",
      "name": "Poção Secreta de Homet",
      "desc": "Após beber esta poção, seu próximo sucesso em um teste de ataque deve ser considerado um sucesso crítico. 33 Saliva de Espinho- -vermelho Você pode aplicar esta saliva a uma arma que cause dano físico para acrescentar 1d12 à sua próxima rolagem de dano feita c"
    },
    {
      "id": "tr_c_34",
      "roll": 34,
      "kind": "Consumível",
      "name": "Pedra Canalizadora",
      "desc": "Você pode usar esta pedra para pegar uma magia ou grimório da sua reserva, usá-lo uma vez e então devolvê-lo à reserva."
    },
    {
      "id": "tr_c_35",
      "roll": 35,
      "kind": "Consumível",
      "name": "Pó Mítico",
      "desc": "Você pode aplicar este pó em uma arma que causa dano mágico para acrescentar 1d12 à sua próxima rolagem de dano feita com ela."
    },
    {
      "id": "tr_c_36",
      "roll": 36,
      "kind": "Consumível",
      "name": "Pasta Ácida",
      "desc": "Esta pasta corrói paredes e outras superfícies em meio a clarões de luz."
    },
    {
      "id": "tr_c_37",
      "roll": 37,
      "kind": "Consumível",
      "name": "Fogareiro da Esperança",
      "desc": "Quando você usa este fogareiro, aliados próximos rolam 1d6 ao gastar"
    },
    {
      "id": "tr_c_38",
      "roll": 38,
      "kind": "Consumível",
      "name": "Fragmento Arcano Maior",
      "desc": "Você pode fazer um teste de Acuidade para lançar este fragmento em um grupo distante de adversários. Alvos atingidos sofrem 4d20 de dano mág."
    },
    {
      "id": "tr_c_39",
      "roll": 39,
      "kind": "Consumível",
      "name": "Osso-pena",
      "desc": "Use este osso para controlar sua velocidade de queda por um número de minutos equivalente ao seu nível."
    },
    {
      "id": "tr_c_40",
      "roll": 40,
      "kind": "Consumível",
      "name": "Círculo do Vazio",
      "desc": "Marque 1 Ponto de Fadiga para criar um espaço anti-magia que se estende até o alcance distante. Nenhuma magia pode ser conjurada nesta área e criaturas dentro dela são imunes a dano mágico."
    },
    {
      "id": "tr_c_41",
      "roll": 41,
      "kind": "Consumível",
      "name": "Seiva da Árvore do Sol",
      "desc": "Consuma esta seiva e role 1d6. Se tirar"
    },
    {
      "id": "tr_c_43",
      "roll": 43,
      "kind": "Consumível",
      "name": "Poção de Vida Maior",
      "desc": "Recupere 1d4+2 Pontos de Vida."
    },
    {
      "id": "tr_c_44",
      "roll": 44,
      "kind": "Consumível",
      "name": "Poção de Vigor Maior",
      "desc": "Recupere 1d4+2 Pontos de Fadiga."
    },
    {
      "id": "tr_c_45",
      "roll": 45,
      "kind": "Consumível",
      "name": "Almíscar do Ogro",
      "desc": "Você pode usar este almíscar para evitar ser rastreado de forma mundana ou mágica até seu próximo descanso."
    },
    {
      "id": "tr_c_46",
      "roll": 46,
      "kind": "Consumível",
      "name": "Asas Mágicas",
      "desc": "Você recebe asas que o permitem voar por uma quantidade de minutos equivalente ao seu nível. 47 Jarra de Vozes Perdidas Você pode abrir esta jarra para libertar um eco ensurdecedor de vozes por uma quantidade de minutos igual ao seu Instinto. Criaturas distant"
    },
    {
      "id": "tr_c_48",
      "roll": 48,
      "kind": "Consumível",
      "name": "Chá de Erva-dragão",
      "desc": "Você pode beber este chá para lançar um único sopro de fogo. Faça um teste de Instinto contra todos os adversários próximos na sua frente. Alvos atingidos sofrem d20 de dano físico com sua Proficiência."
    },
    {
      "id": "tr_c_49",
      "roll": 49,
      "kind": "Consumível",
      "name": "Semente da",
      "desc": "Ponte Vinhas grossas crescem do local onde você está até um ponto à sua escolha em alcance distante, permitindo que você atrevesse; elas se dissipam no seu próximo descanso curto."
    },
    {
      "id": "tr_c_50",
      "roll": 50,
      "kind": "Consumível",
      "name": "Seiva do Sono",
      "desc": "Você pode beber esta poção para ter uma noite inteira de Descanso. Você recupera todos seus PF ao acordar."
    },
    {
      "id": "tr_c_51",
      "roll": 51,
      "kind": "Consumível",
      "name": "Ceia de Xúria",
      "desc": "Você pode comer esta refeição para recuperar todos os seus PV e seus PF, além de receber 1d4 Pontos de Esperança."
    },
    {
      "id": "tr_c_52",
      "roll": 52,
      "kind": "Consumível",
      "name": "Mel da União",
      "desc": "Este mel pode ser usado para colar objetos permanentemente em outros."
    },
    {
      "id": "tr_c_53",
      "roll": 53,
      "kind": "Consumível",
      "name": "Musgo Doce",
      "desc": "Você pode consumir este musgo durante um descanso para recuperar 1d10 PV ou 1d10 PF."
    },
    {
      "id": "tr_c_54",
      "roll": 54,
      "kind": "Consumível",
      "name": "Poção do Encolhimento",
      "desc": "Beba esta poção para reduzir seu tamanho à metade até decidir voltar ao normal ou até seu próximo descanso. Enquanto estiver menor, você recebe um bônus de +2 em Agilidade e –1 em sua Proficiência."
    },
    {
      "id": "tr_c_55",
      "roll": 55,
      "kind": "Consumível",
      "name": "Poção do Crescimento",
      "desc": "Beba esta poção para duplicar seu tamanho até decidir voltar ao normal ou até seu próximo descanso. Enquanto estiver maior, você recebe um bônus de +2 em Força e +1 em sua Proficiência."
    },
    {
      "id": "tr_c_56",
      "roll": 56,
      "kind": "Consumível",
      "name": "Pedra do Conhecimento",
      "desc": "Se você morrer com esta pedra nas mãos, um aliado pode escolher uma das cartas em sua mão e colocá-la na própria mão ou reserva. Após isso, a pedra se esfarela."
    },
    {
      "id": "tr_c_57",
      "roll": 57,
      "kind": "Consumível",
      "name": "Orbe Cegante",
      "desc": "Você pode ativar este orbe para criar um clarão de luz brilhante. Todos os alvos próximos ficam Vulneráveis até marcarem PV."
    },
    {
      "id": "tr_c_58",
      "roll": 58,
      "kind": "Consumível",
      "name": "Chá da Morte",
      "desc": "Após beber este chá, seu próximo sucesso crítico em um ataque mata o alvo instantaneamente. Se não tiver nenhum sucesso crítico até seu próximo descanso longo, você morre."
    },
    {
      "id": "tr_c_59",
      "roll": 59,
      "kind": "Consumível",
      "name": "Espelho-Maravilha",
      "desc": "Quando sofre dano, você pode gastar"
    },
    {
      "id": "tr_c_60",
      "roll": 60,
      "kind": "Consumível",
      "name": "Gota Estelar",
      "desc": "Você pode usar esta gota estelar para invocar uma tempestade de cometas, que causam 8d20 de dano físico a todos os alvos em alcance muito distante. "
    }
  ]
};
