import type { Question } from './content'
import type { CefrLevel } from './placementContent'

type Seed = [Question['skill'], string, string[], number, string]
const q = ([skill, prompt, options, answerIndex, explanation]: Seed): Question => ({ skill, prompt, options, answer: options[answerIndex], explanation })

// Separate from the placement bank so practicing a lesson does not reveal its assessment items.
export const practiceQuestionBank: Record<string, Partial<Record<CefrLevel, Question[]>>> = {
  en: {
    A2: [
      q(['Grammar','Complete: “I ___ dinner when the phone rang.”',['cooked','was cooking','have cooked','am cooking'],1,'Uma ação em andamento interrompida por outra usa past continuous.']),
      q(['Vocabulary','“We ran out of milk, so I went to the store.” O que aconteceu?',['O leite acabou','A loja fechou','O leite estragou','A pessoa voltou da loja'],0,'“Run out of” significa ficar sem algo.']),
      q(['Reading','“The library is open until six today. Return borrowed books through the slot after closing.” Até que horas a biblioteca abre?',['Até as cinco','Até as seis','Até as sete','Não abre hoje'],1,'O aviso informa que fecha às seis.']),
      q(['Grammar','Choose the natural completion: “You ___ wear a helmet when riding this bike; it is required.”',['must','might','would','could'],0,'“Must” expressa obrigação.']),
      q(['Vocabulary','“The hotel is within walking distance of the station.” O hotel fica…',['longe demais para ir a pé','perto o bastante para ir caminhando','dentro da estação','aberto durante a caminhada'],1,'“Within walking distance” indica distância caminhável.']),
    ],
    B1: [
      q(['Grammar','Complete: “By the time we arrived, the film ___.”',['already started','had already started','has already started','was already start'],1,'Past perfect marca a ação que ocorreu antes de outra ação passada.']),
      q(['Vocabulary','“The manager asked us to come up with a practical solution.” O que ela pediu?',['Encontrar uma solução prática','Adiar a decisão','Apresentar o gerente','Reduzir o orçamento'],0,'“Come up with” significa criar/encontrar uma ideia ou solução.']),
      q(['Reading','“After the council added a protected cycle lane, more commuters began cycling. However, traffic counts on nearby roads barely changed.” O que os dados sugerem?',['O ciclismo aumentou, sem grande alteração no tráfego das vias próximas','Todos os motoristas trocaram o carro pela bicicleta','A ciclovia reduziu o trânsito em toda a cidade','O conselho retirou a ciclovia'],0,'O texto relata mais ciclistas, mas pouca mudança nas vias próximas.']),
      q(['Grammar','Choose the correct sentence.',['Despite it was raining, they continued.','Although it was raining, they continued.','Although the rain, they continued.','Despite of the rain, they continued.'],1,'“Although” é seguido por oração com sujeito e verbo.']),
      q(['Vocabulary','“I’m looking forward to hearing from you.” A pessoa…',['espera com interesse uma resposta','está preocupada com uma ligação','não quer receber notícias','já respondeu à mensagem'],0,'“Look forward to” expressa expectativa positiva.']),
    ],
    B2: [
      q(['Grammar','Complete: “The plan is ___ ambitious that it requires additional funding.”',['so','such','too','enough'],0,'A estrutura “so + adjective + that” expressa intensidade e consequência.']),
      q(['Vocabulary','“The evidence lends weight to the claim.” A evidência…',['enfraquece a afirmação','dá mais credibilidade à afirmação','não tem relação com a afirmação','prova que a afirmação é falsa'],1,'“Lend weight to” significa dar suporte/peso a uma afirmação.']),
      q(['Reading','“The company’s profits rose, largely because it sold assets rather than because its core business improved.” O crescimento veio principalmente de…',['melhora duradoura da atividade principal','venda de ativos','queda dos preços','aumento de funcionários'],1,'O texto distingue venda de ativos de melhora operacional.']),
      q(['Grammar','Choose the correct form: “I’d rather you ___ the figures before sending the report.”',['check','checked','will check','have checked'],1,'“Would rather + sujeito” normalmente usa passado para preferência presente.']),
      q(['Vocabulary','“The witness’s account was at odds with the video footage.” O relato…',['coincidia com as imagens','contradizia as imagens','não foi gravado','foi confirmado pela polícia'],1,'“At odds with” significa em desacordo com.']),
    ],
    C1: [
      q(['Grammar','Complete: “Only after the review ___ that the original estimate was flawed.”',['we realised','did we realise','we did realised','realised we'],1,'“Only after” no início exige inversão auxiliar-sujeito.']),
      q(['Vocabulary','“The chair sought to forestall further objections.” Ela tentou…',['provocar novas objeções','impedir que novas objeções surgissem','ignorar a reunião','retirar a proposta'],1,'“Forestall” é antecipar-se para evitar algo.']),
      q(['Reading','“The author’s argument is compelling in its account of short-term effects, but it is less persuasive when extrapolated to a decade.” Qual limite é apontado?',['A análise de curto prazo é fraca','A extrapolação para dez anos convence menos','O autor não apresenta efeitos','O argumento não trata do curto prazo'],1,'A ressalva recai sobre extrapolar os resultados para dez anos.']),
      q(['Grammar','Choose the most idiomatic completion: “The data are too incomplete to ___ a firm conclusion.”',['draw','pull','make up','take'],0,'A colocação natural é “draw a conclusion”.']),
      q(['Vocabulary','“His answer was deliberately circumspect.” Ele respondeu de modo…',['cuidadoso e pouco categórico','agressivo e direto','distraído','irrelevante'],0,'“Circumspect” significa cauteloso, ponderado.']),
    ],
    C2: [
      q(['Grammar','Complete: “Were the assumption to prove false, the entire analysis ___.”',['would need revisiting','will need revisiting yesterday','needed revisited','would be revisited to'],0,'Inversão condicional formal: “Were … to”, seguida de “would”.']),
      q(['Vocabulary','“Her endorsement was qualified rather than unequivocal.” O apoio dela foi…',['incondicional','acompanhado de ressalvas','retirado por completo','impossível de interpretar'],1,'“Qualified” indica que o apoio veio com condições/ressalvas.']),
      q(['Reading','“The review does not so much vindicate the policy as expose how selectively its successes were measured.” O que a revisão faz?',['Comprova que a política foi correta','Mostra que os sucessos foram medidos seletivamente','Demonstra que não houve sucesso algum','Evita avaliar a política'],1,'A estrutura “not so much X as Y” destaca a segunda leitura.']),
      q(['Grammar','Choose the sentence with the closest meaning: “Far from being incidental, the omission shaped the debate.”',['The omission was minor and had no effect.','The omission was central to how the debate developed.','The debate caused the omission.','The omission happened after the debate.'],1,'“Far from incidental” enfatiza que a omissão teve papel central.']),
      q(['Vocabulary','“The distinction is subtle but consequential.” A distinção é…',['pequena, porém com consequências importantes','óbvia e irrelevante','difícil de provar e sem efeito','temporária e acidental'],0,'“Consequential” significa que produz consequências relevantes.']),
    ],
  },
  de: {
    A2: [
      q(['Grammar','Complete: “Als ich nach Hause kam, ___ meine Kinder schon.”',['schliefen','schlafen','geschlafen','schläft'],0,'No passado narrativo, “schliefen” concorda com “meine Kinder”.']),
      q(['Vocabulary','“Der Akku ist leer.” O que aconteceu com a bateria?',['Está carregada','Está sem carga','Está nova','Está quebrada ao meio'],1,'“Leer” significa vazia/sem carga neste contexto.']),
      q(['Reading','“Wegen einer Baustelle fährt die Straßenbahn heute nicht bis zum Hauptbahnhof.” Por que o bonde não vai até a estação central?',['Por causa de uma obra','Por causa da neve','Por causa de um acidente','Por ser feriado'],0,'“Wegen einer Baustelle” indica o motivo: obra.']),
      q(['Grammar','Choose: “Du ___ hier nicht parken; das ist verboten.”',['darfst','musst','kannst','sollst'],0,'“Dürfen” expressa permissão; na negativa, proibição.']),
      q(['Vocabulary','“Kannst du die Unterlagen bis morgen erledigen?” A pessoa pede para…',['concluir os documentos até amanhã','entregar documentos antigos','ler os documentos em voz alta','cancelar o prazo'],0,'“Unterlagen erledigen” é tratar/concluir a papelada.']),
    ],
    B1: [
      q(['Grammar','Complete: “Nachdem sie den Vertrag ___ hatte, zog sie um.”',['unterschrieben','unterschreibt','unterschreiben','unterschreibend'],0,'Particípio II de “unterschreiben” é “unterschrieben”.']),
      q(['Vocabulary','“Er hat die Verantwortung übernommen.” Ele…',['assumiu a responsabilidade','evitou a responsabilidade','transferiu a responsabilidade','contestou a decisão'],0,'“Verantwortung übernehmen” significa assumir responsabilidade.']),
      q(['Reading','“Mara nahm an der Fortbildung teil, obwohl sie dafür einen Urlaubstag opfern musste. Danach konnte sie die neue Software selbstständig bedienen.” Qual foi o benefício?',['Ela recebeu férias extras','Ela aprendeu a usar o novo programa sozinha','A empresa cancelou o treinamento','Ela deixou de usar software'],1,'A formação permitiu que ela operasse o programa de forma independente.']),
      q(['Grammar','Choose the correct connector: “Er blieb zu Hause, ___ er sich nicht gut fühlte.”',['weil','obwohl','damit','während'],0,'“Weil” introduz a causa e o verbo fica no final.']),
      q(['Vocabulary','“Die Entscheidung wurde auf nächste Woche vertagt.” A decisão…',['foi antecipada','foi adiada para a próxima semana','foi anulada','foi publicada na semana passada'],1,'“Vertagen” significa adiar.']),
    ],
    B2: [
      q(['Grammar','Complete: “Je länger die Verhandlungen dauerten, ___ wurden die Positionen.”',['desto verhärteter','desto verhärteten','umso verhärtet','als verhärteter'],0,'Construção “je…, desto…”; adjetivo comparativo “verhärteter”.']),
      q(['Vocabulary','“Der Bericht lässt entscheidende Fragen offen.” O relatório…',['responde a todas as perguntas','deixa questões decisivas sem resposta','foi publicado sem revisão','não contém perguntas'],1,'“Fragen offen lassen” significa deixar questões em aberto.']),
      q(['Reading','“Die Befragung zeigt eine wachsende Zustimmung, allerdings nur unter denjenigen, die die Änderungen bereits kennen.” O apoio cresce…',['em todos os grupos','entre quem já conhece as mudanças','somente entre os autores','apesar de ninguém conhecer as mudanças'],1,'A ressalva restringe o achado aos que conhecem as mudanças.']),
      q(['Grammar','Choose the correct relative clause: “Die Ergebnisse, ___ wir gestern gesprochen haben, sind vertraulich.”',['über die','mit denen','an die','deren'],0,'“Über etwas sprechen” rege “über” + acusativo; plural: über die.']),
      q(['Vocabulary','“Sie räumte ein, einen Fehler gemacht zu haben.” Ela…',['negou ter cometido um erro','admitiu ter cometido um erro','pediu que o erro fosse repetido','não percebeu o erro'],1,'“Einräumen” significa admitir/conceder.']),
    ],
    C1: [
      q(['Grammar','Complete: “Der Antrag wurde abgelehnt, ___ er formal vollständig war.”',['obgleich','damit','sobald','indem'],0,'“Obgleich” é conjunção concessiva: embora.']),
      q(['Vocabulary','“Die Kritik ist nicht von der Hand zu weisen.” A crítica…',['não pode ser simplesmente descartada','foi escrita à mão','não tem fundamento','foi retirada'],0,'A expressão significa que a crítica é válida/considerável.']),
      q(['Reading','“Der Verfasser bestreitet nicht, dass die Reform Kosten senkt; er bezweifelt jedoch, dass die Einsparungen dauerhaft sind.” O autor…',['nega a redução de custos','aceita a redução, mas duvida que dure','considera a reforma sem custos','defende que as economias aumentarão'],1,'A concessão aceita o efeito imediato e questiona sua duração.']),
      q(['Grammar','Choose the idiomatic collocation: “eine Entscheidung ___”',['fällen','machen','geben','legen'],0,'A colocação padrão é “eine Entscheidung fällen”.']),
      q(['Vocabulary','“Die Aussage ist mit Vorsicht zu genießen.” A afirmação deve ser…',['aceita sem questionar','interpretada com cautela','repetida literalmente','tratada como certeza'],1,'A expressão adverte que não se deve confiar plenamente nela.']),
    ],
    C2: [
      q(['Grammar','Complete: “So überzeugend ___ die Begründung, dass kaum jemand widersprach.”',['war','ist','wäre gewesen','hat'],0,'Inversão enfática: “So überzeugend war die Begründung, dass…”.']),
      q(['Vocabulary','“Die Sitzung wurde kurzfristig vertagt.” A reunião…',['foi adiada de última hora','foi encerrada definitivamente','começou antes do previsto','foi transferida para outra cidade'],0,'“Kurzfristig vertagt” indica que a reunião foi adiada com pouco aviso.']),
      q(['Reading','“Der Leitartikel gibt sich ausgewogen, indem er beide Seiten erwähnt, gewichtet ihre Belege jedoch auffällig ungleich.” Qual é a crítica implícita?',['O texto omite um dos lados','A aparência de equilíbrio esconde tratamento desigual das evidências','As evidências têm o mesmo peso','O editorial não apresenta argumentos'],1,'Mencionar os dois lados não garante equilíbrio se os pesos são desiguais.']),
      q(['Grammar','Choose the correct completion: “Hätte man die Folgen bedacht, ___ die Maßnahme kaum beschlossen worden.”',['wäre','wird','sei','hatte'],0,'Irreal passado na passiva: “wäre … beschlossen worden”.']),
      q(['Vocabulary','“Die Wortwahl ist keineswegs neutral.” A escolha das palavras…',['é claramente neutra','de modo algum é neutra','foi feita sem intenção','não pode ser analisada'],1,'“Keineswegs” reforça a negação: de modo algum.']),
    ],
  },
  ru: {
    A2: [
      q(['Grammar','Complete: “Когда я ___ домой, мама готовила ужин.”',['пришёл','приходить','приду','приходит'],0,'Uma chegada pontual no passado usa “пришёл” (falante masculino).']),
      q(['Vocabulary','“У меня закончился хлеб.” O que aconteceu?',['O pão acabou','O pão está assando','A pessoa comprou pão','O pão está quente'],0,'“Закончился” indica que algo terminou/acabou.']),
      q(['Reading','“Из-за ремонта автобус временно останавливается на соседней улице.” Onde o ônibus para temporariamente?',['Na rua ao lado','Na estação central','Na praça','Não está parando'],0,'“На соседней улице” significa na rua vizinha.']),
      q(['Grammar','Complete: “Здесь ___ курить.”',['нельзя','можно','нужно','хочется'],0,'“Нельзя” indica que algo é proibido.']),
      q(['Vocabulary','“Она ищет работу с гибким графиком.” Ela procura um emprego…',['com horário flexível','perto de casa','temporário','sem salário'],0,'“Гибкий график” significa horário flexível.']),
    ],
    B1: [
      q(['Grammar','Complete: “Когда гости пришли, мы уже ___ стол.”',['накрыли','накрываем','накрыть','накрывали бы'],0,'A ação concluída antes da chegada usa passado perfectivo: накрыли.']),
      q(['Vocabulary','“Он взял на себя обязательство закончить проект.” Ele…',['assumiu o compromisso de terminar o projeto','recusou o projeto','pediu para começar outro projeto','delegou todas as tarefas'],0,'“Взять на себя обязательство” é assumir um compromisso.']),
      q(['Reading','“Сначала Олег хотел ехать на машине, но после прогноза снегопада решил воспользоваться поездом.” Por que Oleg mudou de ideia?',['O carro quebrou','Havia previsão de neve','O trem estava mais barato','Ele perdeu a carteira'],1,'O aviso de nevasca motivou a mudança para o trem.']),
      q(['Grammar','Choose the correct completion: “Она спросила, ___ ли я письмо.”',['получил','получу','получать','получив'],0,'“Получил ли я письмо” é uma pergunta indireta completa, sem repetir o verbo.']),
      q(['Vocabulary','“Решение отложили до следующего месяца.” A decisão…',['foi adiada até o próximo mês','foi tomada no mês passado','foi anulada','foi antecipada'],0,'“Отложить” significa adiar.']),
    ],
    B2: [
      q(['Grammar','___ возражения, он продолжил выступление.',['Несмотря на','Хотя','Поскольку','Если'],0,'“Несмотря на” + substantivo significa apesar das objeções.']),
      q(['Vocabulary','“Доклад проливает свет на причины кризиса.” O relatório…',['esclarece as causas da crise','provoca uma nova crise','oculta as causas','resume as consequências'],0,'“Пролить свет на” significa esclarecer.']),
      q(['Reading','“Большинство участников поддержало реформу, но только после того, как были внесены гарантии защиты малых предприятий.” O apoio veio…',['antes de qualquer mudança','depois de incluírem garantias para pequenas empresas','apenas de pequenas empresas','sem conhecer as garantias'],1,'O apoio foi condicionado à inclusão das garantias.']),
      q(['Grammar','Choose the correct case: “Она интересуется ___.”',['современной архитектурой','современная архитектура','современную архитектуру','современной архитектуры'],0,'“Интересоваться” rege instrumental: архитектурой.']),
      q(['Vocabulary','“Он признал, что поспешил с выводами.” Ele…',['admitiu que tirou conclusões precipitadas','confirmou todos os cálculos','recusou-se a concluir','adiou a decisão'],0,'“Поспешить с выводами” é precipitar-se nas conclusões.']),
    ],
    C1: [
      q(['Grammar','Complete: “___ ни были убедительны аргументы, вопрос остался открытым.”',['Как','Если','Чтобы','Пока'],0,'“Как ни + verbo/adjetivo” expressa concessão: por mais convincentes que fossem.']),
      q(['Vocabulary','“Это замечание нельзя назвать беспочвенным.” A observação…',['tem algum fundamento','foi inventada','não tem relação com o tema','foi retirada'],0,'“Беспочвенный” significa sem fundamento; a frase nega isso.']),
      q(['Reading','“Автор не ставит под сомнение точность измерений, однако считает, что выбранный показатель не отражает долгосрочных последствий.” O que o autor questiona?',['A precisão das medições','A capacidade do indicador de refletir efeitos de longo prazo','A existência do estudo','A formação dos pesquisadores'],1,'A ressalva recai sobre o que o indicador mede, não sobre sua precisão.']),
      q(['Grammar','Choose the natural collocation: “___ вывод”',['сделать','принять','нести','поставить'],0,'A colocação usual é “сделать вывод” (tirar uma conclusão).']),
      q(['Vocabulary','“Его формулировка оставляет простор для толкования.” A formulação…',['permite interpretações variadas','elimina qualquer ambiguidade','é juridicamente inválida','não pode ser traduzida'],0,'“Оставлять простор для толкования” deixa margem para interpretação.']),
    ],
    C2: [
      q(['Grammar','Complete: “Не будь этих документов, установить последовательность событий ___ бы невозможно.”',['было','будет','есть','быть'],0,'“Не будь” é condição contrafactual; “было бы невозможно”.']),
      q(['Vocabulary','“Поддержка оказалась весьма условной.” O apoio…',['foi amplo e incondicional','mostrou-se bastante condicionado','foi retirado sem explicação','não chegou a ser discutido'],1,'“Условный” nesse contexto indica apoio dependente de condições.']),
      q(['Reading','“Рецензия не столько защищает автора, сколько показывает, что его критики применяют к нему более строгие критерии, чем к собственным сторонникам.” O argumento sugere que…',['o autor está sempre correto','os críticos podem estar usando padrões desiguais','os críticos apoiam o autor','a resenha ignora os critérios'],1,'A comparação aponta possível aplicação desigual dos critérios.']),
      q(['Grammar','Choose the correct completion: “Как ни ___ его объяснение, сомнения не исчезли.”',['убедительно было','убедительным было бы','убедительно есть','убедительное было'],0,'“Убедительно” é a forma curta neutra do adjetivo predicativo, concordando com “объяснение”; a estrutura expressa concessão.']),
      q(['Vocabulary','“Вывод был сформулирован с оговоркой.” A conclusão foi apresentada…',['sem qualquer condição','com uma ressalva explícita','como certeza absoluta','sem justificativa'],1,'“С оговоркой” significa com ressalva/condição.']),
    ],
  },
  ja: {
    A2: [
      q(['Grammar','Complete: “宿題を ___あとで、テレビを見ました。”',['した','する','して','しながら'],0,'“〜たあとで” expressa que a ação seguinte veio depois de terminar a lição.']),
      q(['Vocabulary','“電池が切れてしまいました。” O que aconteceu?',['A bateria acabou','A bateria foi carregada','O aparelho é novo','A bateria está barata'],0,'“電池が切れる” significa a bateria acabar.']),
      q(['Reading','“工事のため、入口は建物の裏側に変更されました。” Onde fica agora a entrada?',['Na frente do prédio','Nos fundos do prédio','No segundo andar','Na estação'],1,'“裏側” significa parte de trás/fundos.']),
      q(['Grammar','Complete: “ここで靴を ___ください。”',['脱いで','脱ぐ','脱ぎ','脱いだ'],0,'Pedido educado: forma て + ください.']),
      q(['Vocabulary','“この薬は食後に飲んでください。” Quando se deve tomar o remédio?',['Antes de dormir','Depois das refeições','Antes de comer','Somente de manhã'],1,'“食後” significa depois de comer.']),
    ],
    B1: [
      q(['Grammar','Complete: “説明を聞いて、やっと理由が ___。”',['分かりました','分かりますか','分かるそうです','分かっておきます'],0,'“やっと” combina com a descoberta concluída: finalmente entendi.']),
      q(['Vocabulary','“彼は約束を守らなかった。” Ele…',['cumpriu a promessa','não cumpriu a promessa','esqueceu de fazer uma promessa','fez uma promessa nova'],1,'“約束を守る” é cumprir uma promessa.']),
      q(['Reading','“健太は最初、海外で働くことに不安を感じていた。しかし、現地の同僚に相談するうちに、自分の考えを伝える自信がついた。” O que ajudou Kenta?',['Evitar os colegas','Conversar com colegas locais','Voltar imediatamente ao Japão','Estudar outro idioma'],1,'Ao consultar os colegas locais, ganhou confiança para se expressar.']),
      q(['Grammar','Complete: “雨が降る ___、試合は予定どおり行われます。”',['としても','おかげで','せいで','ばかりに'],0,'“〜としても” expressa concessão hipotética: mesmo que chova.']),
      q(['Vocabulary','“念を押しておきますが、締め切りは金曜日です。” A pessoa…',['reforça/recorda explicitamente o prazo','pede para adiar o prazo','não sabe o prazo','cancelou a entrega'],0,'“念を押す” é enfatizar para evitar mal-entendido.']),
    ],
    B2: [
      q(['Grammar','Complete: “彼は事情を知っていた ___、あえて説明しなかった。”',['にもかかわらず','に応じて','に限って','に基づいて'],0,'“にもかかわらず” significa apesar de.']),
      q(['Vocabulary','“その提案は一理ある。” A proposta…',['tem algum mérito','é totalmente falsa','não tem relação com o tema','foi rejeitada oficialmente'],0,'“一理ある” significa haver razão/algum mérito.']),
      q(['Reading','“利用者は新しい機能を便利だと評価した一方、設定方法が分かりにくいという声も多かった。” Qual é o quadro geral?',['A função foi rejeitada por todos','Foi considerada útil, mas a configuração confundiu muitos','Ninguém testou a função','A configuração foi elogiada'],1,'Há avaliação positiva da utilidade e crítica à configuração.']),
      q(['Grammar','Choose: “説明を聞けば聞く ___、疑問が増えてきた。”',['ほど','だけ','まで','さえ'],0,'“〜ば〜ほど” indica proporcionalidade: quanto mais ouvia, mais dúvidas surgiam.']),
      q(['Vocabulary','“彼の発言は誤解を招きやすい。” A fala dele…',['tende a causar mal-entendidos','é sempre compreendida','não foi ouvida','foi retirada'],0,'“誤解を招く” significa provocar mal-entendido.']),
    ],
    C1: [
      q(['Grammar','Complete: “この問題を解決する ___、関係者全員の協力が欠かせない。”',['にあたって','に比べて','に限らず','にもまして'],0,'“〜にあたって” significa ao empreender uma ação.']),
      q(['Vocabulary','“その指摘は的外れとは言えない。” A observação…',['não pode ser chamada de irrelevante','está claramente errada','não foi feita','é impossível de verificar'],0,'“的外れ” significa fora do alvo; a frase nega que seja irrelevante.']),
      q(['Reading','“筆者は制度の理念に賛同しつつも、実施段階で誰が負担を負うのかが曖昧なままだと指摘する。” O que o autor ressalta?',['Rejeita a ideia do sistema','Apoia a ideia, mas considera indefinida a distribuição dos encargos','Afirma que o sistema já foi implementado com sucesso','Não identifica nenhum problema'],1,'A concessão apoia a ideia, mas critica a indefinição prática.']),
      q(['Grammar','Choose the natural completion: “彼女は質問に答える ___、資料を示した。”',['に際して','を通じて','に先立ってから','に対しても'],0,'“〜に際して” introduz a ocasião em que algo ocorre.']),
      q(['Vocabulary','“議論は核心に触れないまま終わった。” A discussão terminou…',['sem tocar no ponto central','depois de resolver a questão principal','com um acordo detalhado','antes de começar'],0,'“核心に触れない” significa não abordar o cerne.']),
    ],
    C2: [
      q(['Grammar','Complete: “いくら条件を整えた ___、本人の合意なしに進めるべきではない。”',['ところで','からには','にしては','ばかりか'],0,'“いくら〜たところで” indica que, mesmo fazendo muito, isso não muda a ressalva.']),
      q(['Vocabulary','“その説明は一見もっともらしいが、前提に無理がある。” A explicação…',['parece plausível à primeira vista, mas parte de uma premissa frágil','é obviamente falsa em todos os pontos','não apresenta nenhuma premissa','foi confirmada sem ressalvas'],0,'“一見” marca aparência; a oração seguinte revela o problema da premissa.']),
      q(['Reading','“報告書は成果を否定してはいない。むしろ、成果を測る指標が短期的な変化に偏っている点を問題にしている。” Qual é a crítica?',['Não houve resultado algum','Os indicadores privilegiam mudanças de curto prazo','O relatório não mede nada','Os resultados são necessariamente permanentes'],1,'A crítica é ao viés temporal dos indicadores usados.']),
      q(['Grammar','Choose the most natural completion: “説明が十分でない ___、誤解が生じるのも無理はない。”',['以上','だけに','ことには','ところを'],0,'“〜以上” apresenta uma condição que torna a consequência compreensível.']),
      q(['Vocabulary','“彼の賛同は、全面的というより条件付きだった。” O apoio dele foi…',['total e irrestrito','condicional, não pleno','inexistente','impossível de perceber'],1,'“というより” reformula: mais condicional do que total.']),
    ],
  },
}
