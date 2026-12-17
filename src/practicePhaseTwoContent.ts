import type { Question } from './content'
import type { CefrLevel } from './placementContent'

type Seed = [Question['skill'], string, string[], number, string]
const q = ([skill, prompt, options, answerIndex, explanation]: Seed): Question => ({ skill, prompt, options, answer: options[answerIndex], explanation })
const make = (rows: Seed[]) => rows.map(q)

// Original lesson bank: five distinct items per language and CEFR level. Kept separate from placement.
export const practicePhaseTwoBank: Record<string, Record<CefrLevel, Question[]>> = {
  en: {
    A1: make([
      ['Grammar','Complete: “They ___ from Brazil.”',['am','is','are','be'],2,'“They” combina com “are”.'],
      ['Vocabulary','At a café: “Could I have a glass of ___, please?”',['water','window','ticket','street'],0,'“A glass of water” é um pedido natural em um café.'],
      ['Reading','“Mia works on Monday and Tuesday. She is free on Wednesday.” Quando Mia está livre?',['Monday','Tuesday','Wednesday','Thursday'],2,'A informação diz que ela está livre na quarta-feira.'],
      ['Grammar','Choose the correct question.',['Where you live?','Where do you live?','Where does you live?','Where are live you?'],1,'No presente simples, usamos “do” com “you”.'],
      ['Vocabulary','“The bus is late.” O que isso significa?',['O ônibus está atrasado','O ônibus está vazio','O ônibus é novo','O ônibus está barato'],0,'“Late” significa atrasado.'],
    ]),
    A2: make([
      ['Grammar','Complete: “We ___ to the museum last Saturday.”',['go','went','have go','are going'],1,'“Last Saturday” situa a ação no passado simples.'],
      ['Vocabulary','“Could you look after my bag for a minute?” O que a pessoa pede?',['Que procure outra bolsa','Que cuide da bolsa','Que compre uma bolsa','Que carregue a bolsa para casa'],1,'“Look after” significa cuidar de alguém ou algo.'],
      ['Reading','“The pool closes at 7 p.m. on weekdays, but at 5 p.m. on Sundays.” No domingo, até que horas abre?',['5 p.m.','7 p.m.','8 p.m.','Não abre'],0,'O aviso especifica o horário de domingo: 5 p.m.'],
      ['Grammar','Complete: “There isn’t ___ sugar left.”',['many','some','much','a few'],2,'“Sugar” é incontável; em negativa usamos “much”.'],
      ['Vocabulary','“The shop is across from the post office.” A loja fica…',['dentro dos correios','em frente aos correios','atrás dos correios','longe da cidade'],1,'“Across from” indica do outro lado/em frente.'],
    ]),
    B1: make([
      ['Grammar','Complete: “If I ___ more time, I would join the course.”',['have','had','will have','am having'],1,'A condição hipotética usa passado simples na oração com “if”.'],
      ['Vocabulary','“The meeting was put off until Friday.” O que aconteceu?',['Foi cancelada para sempre','Foi adiada para sexta-feira','Começou na sexta','Foi encurtada'],1,'“Put off” significa adiar.'],
      ['Reading','“Nora took the earlier train to avoid rush hour, but it arrived only ten minutes before the later one.” Qual foi a vantagem real?',['Chegou muito mais cedo','Evitou a hora de pico, embora chegasse só um pouco antes','Pagou menos','Não precisou trocar de trem'],1,'O texto aponta a hora de pico como vantagem e uma diferença pequena no horário de chegada.'],
      ['Grammar','Choose the correct sentence.',['He suggested to take a taxi.','He suggested taking a taxi.','He suggested take a taxi.','He suggested that taking a taxi.'],1,'“Suggest” é seguido naturalmente por gerúndio nesse padrão.'],
      ['Vocabulary','“I can’t make up my mind about the offer.” A pessoa…',['já aceitou a oferta','não consegue decidir','quer mudar a oferta','esqueceu a oferta'],1,'“Make up one’s mind” significa decidir-se.'],
    ]),
    B2: make([
      ['Grammar','Complete: “The proposal was rejected, ___ several members had supported it.”',['despite','whereas','even though','therefore'],2,'“Even though” introduz uma oração concessiva completa.'],
      ['Vocabulary','“The findings are consistent with earlier research.” Os resultados…',['contradizem as pesquisas anteriores','estão de acordo com pesquisas anteriores','foram publicados antes','não podem ser comparados'],1,'“Consistent with” indica compatibilidade ou concordância.'],
      ['Reading','“The pilot reduced waiting times at two clinics, though staffing costs rose and no rural sites were included.” Qual conclusão é mais cautelosa?',['A medida funciona em qualquer região','Houve ganhos de tempo, mas custos e cobertura limitam a avaliação','Os custos caíram','O estudo avaliou todas as clínicas'],1,'O texto registra benefício localizado e duas limitações.'],
      ['Grammar','Complete: “The more carefully the data are checked, ___ errors are likely to remain.”',['the fewer','fewer the','the less','lesser'],0,'A estrutura correlativa usa “the + comparative” em ambas as partes.'],
      ['Vocabulary','“The report stops short of recommending a ban.” O relatório…',['recomenda uma proibição total','não chega a recomendar uma proibição','retira uma proibição','prova que a proibição funciona'],1,'“Stop short of” indica que não se chega a fazer ou afirmar algo.'],
    ]),
    C1: make([
      ['Grammar','Complete: “Rarely ___ such a comprehensive review of the evidence.”',['we see','do we see','we have saw','see we'],1,'“Rarely” no início pede inversão com auxiliar.'],
      ['Vocabulary','“The explanation is tenable, though not especially elegant.” Ela é…',['impossível de defender','defensável, mas não particularmente elegante','elegante e irrefutável','irrelevante'],1,'“Tenable” quer dizer sustentável ou defensável.'],
      ['Reading','“The study controls for age and income, but participants volunteered for the trial.” Que ressalva metodológica permanece?',['A amostra pode ter viés de autosseleção','Idade e renda não foram registradas','O estudo não teve participantes','O resultado é necessariamente falso'],0,'Voluntários podem diferir de quem não se voluntariou.'],
      ['Grammar','Choose the most idiomatic completion: “The policy is likely to ___ unintended consequences.”',['give rise to','rise up','make rise','give rising'],0,'A colocação formal é “give rise to consequences”.'],
      ['Vocabulary','“Her objection was premised on a distinction the report had overlooked.” A objeção…',['baseava-se numa distinção ignorada pelo relatório','repetia a conclusão do relatório','foi feita antes da leitura','não tinha fundamento declarado'],0,'“Premised on” significa baseado em uma premissa.'],
    ]),
    C2: make([
      ['Grammar','Complete: “However compelling the account, it ___ the archival record.”',['does not supersede','is not superseding to','has not superseded by','does not superseding'],0,'A concessiva “however + adjective” é seguida de oração finita normal.'],
      ['Vocabulary','“The concession is tacit rather than explicit.” A concessão é…',['implícita, não declarada diretamente','formal e detalhada','negada pelo autor','temporária'],0,'“Tacit” significa implícito ou não verbalizado.'],
      ['Reading','“The review accepts the figures at face value, while questioning whether the chosen metric captures distributional effects.” O que está em debate?',['A veracidade dos números','A adequação da métrica para revelar como os efeitos se distribuem','A autoria da revisão','A existência de efeitos'],1,'Os números são aceitos; a crítica mira o que a métrica consegue mostrar.'],
      ['Grammar','Choose the sentence with the closest meaning to “The evidence is anything but conclusive.”',['The evidence is far from conclusive.','The evidence concludes anything.','The evidence is somewhat conclusive.','Nothing is evidence.'],0,'“Anything but” equivale a “longe de ser”.'],
      ['Vocabulary','“The claim rests on a category error.” A afirmação…',['depende de uma confusão entre categorias distintas','foi confirmada por categorias','não apresenta classificação','é apenas um erro tipográfico'],0,'“Category error” é tratar como equivalentes coisas de tipos diferentes.'],
    ]),
  },
  de: {
    A1: make([
      ['Grammar','Ergänze: “Wir ___ heute zu Hause.”',['bin','bist','sind','ist'],2,'“Wir” exige a forma “sind”.'],
      ['Vocabulary','“Gute Nacht” sagt man normalerweise…',['am Morgen','vor dem Schlafen','beim Mittagessen','am Bahnhof'],1,'“Gute Nacht” é uma despedida antes de dormir.'],
      ['Reading','“Der Zug nach Bonn fährt um neun Uhr.” Wohin fährt der Zug?',['nach Berlin','nach Bonn','nach Wien','nach Hause'],1,'O destino indicado é Bonn.'],
      ['Grammar','Wähle den richtigen Artikel: “___ Mutter ist Ärztin.”',['Der','Das','Die','Ein'],2,'“Mutter” é feminino: “die Mutter”.'],
      ['Vocabulary','Was bedeutet “langsam”?',['rápido','devagar','caro','perto'],1,'“Langsam” significa devagar/lento.'],
    ]),
    A2: make([
      ['Grammar','Ergänze: “Gestern ___ wir lange auf den Bus.”',['warten','warteten','gewartet','wartet'],1,'“Gestern” pede passado; “warteten” concorda com “wir”.'],
      ['Vocabulary','“Kannst du die Heizung ausschalten?” O que deve ser feito?',['Ligar o aquecimento','Desligar o aquecimento','Consertar a janela','Abrir a porta'],1,'“Ausschalten” significa desligar.'],
      ['Reading','“Wegen Bauarbeiten hält der Bus diese Woche nicht am Rathaus.” Onde o ônibus não para?',['Na prefeitura','Na estação central','No aeroporto','Na escola'],0,'O aviso diz que não para na prefeitura esta semana.'],
      ['Grammar','Ergänze: “Ich freue mich ___ deinen Besuch.”',['auf','über','an','mit'],0,'“Sich auf etwas freuen” expressa expectativa por algo futuro.'],
      ['Vocabulary','“Die Wohnung liegt im Erdgeschoss.” Onde fica?',['No sótão','No térreo','No porão','No segundo andar'],1,'“Erdgeschoss” é o andar térreo.'],
    ]),
    B1: make([
      ['Grammar','Ergänze: “Wenn ich früher ___, hätte ich den Zug erreicht.”',['losfahre','losgefahren wäre','losfahren werde','losfuhr'],1,'A condição irreal passada usa Konjunktiv II no passado.'],
      ['Vocabulary','“Sie hat die Einladung ausgeschlagen.” O que ela fez?',['Aceitou o convite','Recusou o convite','Esqueceu o convite','Adiou o convite'],1,'“Ausschlagen” significa recusar uma oferta ou convite.'],
      ['Reading','“Der neue Fahrplan spart morgens Zeit, doch abends müssen viele Fahrgäste einmal mehr umsteigen.” Qual efeito é descrito?',['A viagem melhorou em todos os horários','Há economia de manhã, mas uma baldeação extra à noite','O serviço noturno foi cancelado','Os passageiros não precisam mais trocar'],1,'A vantagem matinal vem acompanhada de um inconveniente noturno.'],
      ['Grammar','Wähle die korrekte Form: “Sie bat mich, leiser ___.”',['sprechen','zu sprechen','gesprochen','sprach'],1,'Após “bitten” + objeto, o infinitivo usa “zu”.'],
      ['Vocabulary','“Der Vorschlag kommt kaum infrage.” O que isso indica?',['É a melhor opção','Quase não é uma possibilidade','Já foi aprovado','Precisa ser traduzido'],1,'“Kaum infrage kommen” significa dificilmente ser considerado.'],
    ]),
    B2: make([
      ['Grammar','Ergänze: “___ die Frist verlängert wurde, reichten einige Teams ihre Anträge zu spät ein.”',['Obwohl','Wegen','Damit','Sobald'],0,'“Obwohl” introduz uma oração concessiva com verbo no fim.'],
      ['Vocabulary','“Die Maßnahme erwies sich als kontraproduktiv.” A medida…',['teve efeito contrário ao desejado','foi barata','não foi aplicada','resolveu tudo'],0,'“Kontraproduktiv” descreve algo que prejudica o próprio objetivo.'],
      ['Reading','“Die Befragten begrüßten den Ausbau, sofern die Mieten im Viertel bezahlbar blieben.” O apoio dependia de…',['redução das linhas de ônibus','manutenção de aluguéis acessíveis','mudança de bairro','aumento de impostos'],1,'“Sofern” apresenta a condição do apoio.'],
      ['Grammar','Ergänze: “Je genauer die Vorgaben, ___ Spielraum bleibt.”',['desto weniger','umso wenige','desto minder','so wenig'],0,'A correlação “je…, desto…” pede comparativo: “weniger”.'],
      ['Vocabulary','“Der Bericht lässt außer Acht, wer die Mehrkosten trägt.” O relatório…',['ignora quem arca com os custos adicionais','calcula todos os custos','reduz os custos','recomenda uma taxa'],0,'“Außer Acht lassen” significa deixar de considerar.'],
    ]),
    C1: make([
      ['Grammar','Ergänze: “Erst nach genauer Prüfung ___ sich der Widerspruch auf.”',['klärte','klärte sich','sich klärte','hat geklärt sich'],1,'Com expressão restritiva inicial, o verbo finito vem antes do sujeito; o verbo é reflexivo.'],
      ['Vocabulary','“Die Schlussfolgerung ist nachvollziehbar, aber nicht zwingend.” Ela é…',['compreensível, mas não inevitável','ininteligível e obrigatória','comprovada sem ressalvas','irrelevante'],0,'“Nachvollziehbar” é compreensível; “nicht zwingend” não é necessária/inevitável.'],
      ['Reading','“Die Daten stammen aus drei Großstädten; ländliche Regionen wurden nicht untersucht.” Qual limite se aplica?',['Não se pode transferir automaticamente os resultados ao meio rural','Nenhuma cidade foi pesquisada','Os dados não têm data','A pesquisa estudou somente vilas'],0,'A amostra urbana limita a generalização para áreas rurais.'],
      ['Grammar','Wähle die idiomatische Ergänzung: “Der Hinweis läuft darauf ___, die Frist neu zu bewerten.”',['hinaus','heraus','daran','entlang'],0,'A construção fixa é “auf etwas hinauslaufen”.'],
      ['Vocabulary','“Sie begegnete dem Einwand mit gebotener Zurückhaltung.” Ela respondeu…',['com a cautela apropriada','com entusiasmo irrestrito','sem ouvir a objeção','de forma agressiva'],0,'“Gebotene Zurückhaltung” é a contenção considerada adequada.'],
    ]),
    C2: make([
      ['Grammar','Ergänze: “Wie plausibel die Deutung auch sein mag, ___ sie den Befund nicht.”',['ersetzt','sie ersetzt','ersetzen','ersetzte sie'],0,'A concessiva “wie … auch” é seguida pela oração principal na ordem normal.'],
      ['Vocabulary','“Die Zustimmung erfolgte unter Vorbehalt.” A aprovação foi…',['condicional, com ressalva','unânime e irrestrita','retirada','impossível'],0,'“Unter Vorbehalt” significa sob condição ou ressalva.'],
      ['Reading','“Die Analyse bestreitet den Effekt nicht, hält aber seine Dauerhaftigkeit für ungeklärt.” O que permanece incerto?',['Se o efeito será duradouro','Se o efeito existiu','Quem escreveu a análise','O método de tradução'],0,'A existência do efeito não é negada; sua duração não foi estabelecida.'],
      ['Grammar','Welche Aussage entspricht “Die Zahlen sind keineswegs selbsterklärend”?',['Die Zahlen bedürfen der Einordnung.','Die Zahlen erklären sich von selbst.','Die Zahlen sind unwichtig.','Es gibt keine Zahlen.'],0,'“Keineswegs” nega enfaticamente; é preciso contextualizar os números.'],
      ['Vocabulary','“Der Einwand beruht auf einer verkürzten Lesart.” A objeção…',['baseia-se numa interpretação simplificada demais','foi lida em voz alta','é uma leitura completa','não tem relação com texto'],0,'“Verkürzt” indica uma leitura reduzida ou simplificadora.'],
    ]),
  },
  ru: {
    A1: make([
      ['Grammar','Выберите: “Мы ___ дома.”',['есть','на','живём','живёт'],2,'“Мы” combina com “живём”: nós moramos.'],
      ['Vocabulary','Что значит “вода”?',['água','comida','rua','amigo'],0,'“Вода” significa água.'],
      ['Reading','“Оля работает в банке.” Где работает Оля?',['В школе','В банке','Дома','В кафе'],1,'A frase diz que Olга trabalha num banco.'],
      ['Grammar','Выберите правильную форму: “Это ___ книга.”',['мой','моя','моё','мои'],1,'“Книга” é feminino, por isso usamos “моя”.'],
      ['Vocabulary','“Большой” значит…',['pequeno','grande','novo','rápido'],1,'“Большой” significa grande.'],
    ]),
    A2: make([
      ['Grammar','Дополните: “Вчера мы ___ новый музей.”',['посещаем','посетили','посетить','посещать'],1,'“Вчера” situa a ação concluída no passado.'],
      ['Vocabulary','“Выключите свет, пожалуйста.” O que a pessoa pede?',['Acender a luz','Apagar a luz','Trocar a lâmpada','Fechar a janela'],1,'“Выключить свет” é apagar/desligar a luz.'],
      ['Reading','“По субботам библиотека открывается в десять, а в будни — в девять.” No sábado abre que horas?',['Às oito','Às nove','Às dez','Ao meio-dia'],2,'A frase especifica dez horas aos sábados.'],
      ['Grammar','Дополните: “У меня нет ___.”',['свободное время','свободного времени','свободным временем','свободному времени'],1,'“Нет” exige genitivo; “время” torna-se “времени”.'],
      ['Vocabulary','“Она живёт недалеко от станции.” Ela mora…',['longe da estação','perto da estação','dentro da estação','atrás da escola'],1,'“Недалеко от” significa não muito longe de.'],
    ]),
    B1: make([
      ['Grammar','Дополните: “Если бы я знал об изменении, я ___ раньше.”',['пришёл бы','прихожу','приду','приходил'],0,'Hipótese irreal: passado condicional com “бы”.'],
      ['Vocabulary','“Он взял себя в руки перед собеседованием.” Ele…',['se acalmou e se recompôs','foi embora','cancelou a entrevista','pediu ajuda'],0,'A expressão significa controlar-se/recompor-se.'],
      ['Reading','“Ирина выбрала поезд без пересадки, хотя он прибывал на двадцать минут позже.” O que pesou na escolha?',['Chegar mais cedo','Viajar sem trocar de trem, apesar da chegada mais tardia','Pagar menos','Evitar a estação'],1,'Ela aceitou chegar mais tarde para evitar a baldeação.'],
      ['Grammar','Выберите правильный вариант: “Он предложил ___ встречу на завтра.”',['перенести','переносить бы','перенёс','перенося'],0,'Após “предложить” usa-se o infinitivo para propor uma ação.'],
      ['Vocabulary','“Пока решение не принято.” Isso significa que…',['a decisão já foi tomada','a decisão ainda não foi tomada','a decisão foi anulada','ninguém discutiu o assunto'],1,'“Пока не” indica que ainda não ocorreu.'],
    ]),
    B2: make([
      ['Grammar','Дополните: “___ бюджет был ограничен, проект завершили в срок.”',['Несмотря на то что','Из-за','Чтобы','После'],0,'“Несмотря на то что” introduz concessão com oração.'],
      ['Vocabulary','“Результаты ставят под сомнение прежнюю оценку.” Os resultados…',['questionam a avaliação anterior','confirmam todos os cálculos','ignoram a avaliação','adiam o estudo'],0,'“Ставить под сомнение” significa pôr em dúvida.'],
      ['Reading','“Большинство поддержало реформу при условии, что переходный период продлится год.” O apoio depende de…',['um período de transição de um ano','uma redução de salários','cancelar a reforma','votar novamente amanhã'],0,'“При условии” introduz a condição: transição de um ano.'],
      ['Grammar','Дополните: “Чем тщательнее проверка, тем ___ вероятность ошибки.”',['ниже','низкая','самая низкая','низко'],0,'A correlação “чем…, тем…” pede adjetivo comparativo: “ниже”.'],
      ['Vocabulary','“Доклад обходит стороной вопрос ответственности.” O relatório…',['evita abordar a questão da responsabilidade','define responsáveis','assume a responsabilidade','resume as leis'],0,'“Обходить стороной” é evitar tocar num assunto.'],
    ]),
    C1: make([
      ['Grammar','Дополните: “Лишь после проверки ___, что две таблицы использовали разные критерии.”',['выяснилось','выяснились','выяснять','выяснено бы'],0,'“Выяснилось” concorda com a oração impessoal introduzida por “что”.'],
      ['Vocabulary','“Вывод правдоподобен, но не бесспорен.” Ele é…',['plausível, mas discutível','impossível e definitivo','irrelevante','incontestável'],0,'“Правдоподобен” é plausível; “не бесспорен” não é indiscutível.'],
      ['Reading','“Авторы учли возраст участников, однако все они были набраны через один университет.” Qual ressalva persiste?',['A seleção por uma única universidade pode limitar a representatividade','A idade não foi registrada','Não houve participantes','O estudo foi feito em várias universidades'],0,'A origem única da amostra pode limitar a generalização.'],
      ['Grammar','Выберите естественное сочетание: “___ к выводу на основе этих данных”',['прийти','войти','сделать к','пойти до'],0,'A colocação padrão é “прийти к выводу”.'],
      ['Vocabulary','“Его замечание было отнюдь не случайным.” A observação…',['certamente não foi casual','foi feita por acaso','não foi percebida','foi irrelevante'],0,'“Отнюдь не” nega enfaticamente a ideia de acaso.'],
    ]),
    C2: make([
      ['Grammar','Дополните: “Как бы убедительно ни звучала версия, ___ она пробелы в документах.”',['не устраняет','не устранит бы','не устраняла ли','устраняет не'],0,'A estrutura concessiva exige oração finita; a versão não elimina as lacunas.'],
      ['Vocabulary','“Согласие было дано с оговорками.” A concordância foi…',['com ressalvas','sem qualquer condição','retirada antes da discussão','unânime'],0,'“С оговорками” indica reservas ou condições.'],
      ['Reading','“Рецензент принимает точность подсчётов, но считает спорным выбор показателя.” O que ele contesta?',['A escolha do indicador, não a exatidão dos cálculos','A existência dos cálculos','A autoria текста','A precisão da contagem'],0,'O texto separa a exatidão numérica da escolha metodológica.'],
      ['Grammar','Выберите близкое по смыслу: “Данные отнюдь не однозначны.”',['Данные допускают несколько толкований.','Данные совершенно ясны.','Данных нет.','Все согласны с данными.'],0,'“Отнюдь не однозначны” significa que não são nada unívocos.'],
      ['Vocabulary','“Аргумент основан на ложной эквивалентности.” O argumento…',['trata como iguais coisas que não são equivalentes','prova uma igualdade matemática','não contém comparação','é uma citação'],0,'Falsa equivalência confunde duas coisas distintas como se fossem iguais.'],
    ]),
  },
  ja: {
    A1: make([
      ['Grammar','「わたし ___ 学生です。」',['は','を','で','がを'],0,'“は” marca o tópico: quanto a mim, sou estudante.'],
      ['Vocabulary','「みず」 é…',['água','fogo','livro','ônibus'],0,'“みず” significa água.'],
      ['Reading','「ゆきさんは大阪に住んでいます。」Onde Yuki mora?',['Tóquio','Osaka','Kyoto','Nara'],1,'A frase informa que mora em Osaka.'],
      ['Grammar','Complete: 「毎朝、パン ___ 食べます。」',['を','に','で','へ'],0,'“を” marca o objeto direto de “comer”.'],
      ['Vocabulary','「大きい」 significa…',['pequeno','grande','velho','quente'],1,'“大きい” significa grande.'],
    ]),
    A2: make([
      ['Grammar','Complete: 「きのう、友だちと映画を ___。」',['見ます','見ました','見るでしょう','見ながら'],1,'“きのう” pede passado; “見ました” é forma polida passada.'],
      ['Vocabulary','「電気を消してください。」 O que se pede?',['Acenda a luz','Apague a luz','Abra a janela','Feche a porta'],1,'“消す” significa apagar/desligar.'],
      ['Reading','「図書館は平日は九時に開きますが、日曜日は十時です。」No domingo abre que horas?',['Às oito','Às nove','Às dez','Ao meio-dia'],2,'A informação de domingo é dez horas.'],
      ['Grammar','Complete: 「駅 ___ 歩いて十分です。」',['まで','から','より','しか'],0,'“駅まで” marca o destino/distância até a estação.'],
      ['Vocabulary','「この店は駅の近くにあります。」A loja fica…',['perto da estação','dentro da estação','longe da cidade','atrás da escola'],0,'“近く” significa perto.'],
    ]),
    B1: make([
      ['Grammar','Complete: 「時間が ___、最後まで参加できたのに。」',['あれば','あるので','あったから','あると'],0,'“〜ば…のに” expressa condição contrária ao fato.'],
      ['Vocabulary','「彼は計画を見直すことにした。」Ele decidiu…',['rever o plano','cancelar a reunião','seguir sem mudanças','pedir outro plano'],0,'“見直す” significa rever/reexaminar.'],
      ['Reading','「美咲は早い便を選んだ。乗り換えは必要だったが、会議の前に余裕を持って着けた。」Por que escolheu esse voo?',['Para evitar qualquer conexão','Para chegar com folga antes da reunião, apesar da conexão','Porque era mais barato','Porque a reunião foi cancelada'],1,'A conexão era um custo aceito para chegar com margem.'],
      ['Grammar','Choose: 「先生は学生にレポートを ___。」',['書くように言った','書いてと言うだった','書きながら言った','書いたようだった'],0,'“〜ように言う” transmite uma instrução ou pedido.'],
      ['Vocabulary','「この説明だけでは判断しかねる。」Isso indica que…',['é difícil decidir apenas com essa explicação','a decisão já está clara','a explicação está completa','ninguém precisa decidir'],0,'“判断しかねる” expressa dificuldade ou impossibilidade de julgar.'],
    ]),
    B2: make([
      ['Grammar','Complete: 「予算が限られていた ___、予定どおり調査を終えた。」',['にもかかわらず','に応じて','に先立って','に限って'],0,'“にもかかわらず” significa apesar de.'],
      ['Vocabulary','「その説明には一理ある。」A explicação…',['tem algum mérito','é totalmente falsa','não tem relação','foi retirada'],0,'“一理ある” reconhece que há alguma razão no argumento.'],
      ['Reading','「利用者は機能の便利さを評価した一方、初期設定が複雑だという意見も多かった。」Qual conclusão?',['A função foi rejeitada por todos','A utilidade foi reconhecida, mas a configuração foi criticada','A configuração foi elogiada','Ninguém usou a função'],1,'Há avaliação positiva da função e crítica à configuração inicial.'],
      ['Grammar','Complete: 「考えれば考える ___、疑問が増えていく。」',['ほど','だけ','まで','さえ'],0,'“〜ば〜ほど” indica proporcionalidade.'],
      ['Vocabulary','「その発言は議論の前提を問い直すものだ。」A fala…',['questiona as premissas do debate','encerra o debate sem justificativa','repete a conclusão','evita qualquer discussão'],0,'“前提を問い直す” significa reexaminar/questionar as premissas.'],
    ]),
    C1: make([
      ['Grammar','Complete: 「過去の事例 ___、新しい対応策を検討した。」',['を踏まえて','に比べてから','を限って','に対しても'],0,'“〜を踏まえて” significa levando em conta ou com base em algo.'],
      ['Vocabulary','「その批判は的外れとは言い切れない。」A crítica…',['não pode ser descartada como totalmente equivocada','está comprovadamente errada','não foi feita','é impossível de entender'],0,'A dupla negação atenua: não se pode afirmar que seja fora do alvo.'],
      ['Reading','「筆者は制度の理念を評価する一方、費用を誰が負担するのかが不明確だと指摘している。」O que o autor considera?',['A ideia é boa, mas a divisão dos custos não está clara','Rejeita a ideia e os custos','Os custos já foram pagos','Não há questão prática'],0,'O texto combina aprovação da ideia com ressalva sobre os custos.'],
      ['Grammar','Choose: 「彼女は質問に答える ___、関連資料を配布した。」',['に際して','を通じて','に限っても','に対してから'],0,'“〜に際して” marca a ocasião de uma ação formal.'],
      ['Vocabulary','「議論は核心に迫らないまま終わった。」A discussão terminou…',['sem se aproximar da questão central','depois de resolver o ponto central','com consenso total','antes de começar'],0,'“核心に迫らない” é não se aproximar do cerne.'],
    ]),
    C2: make([
      ['Grammar','Complete: 「十分な検証を重ねた ___、予測の幅はなお残る。」',['ものの','ばかりに','からには','どころか'],0,'“〜ものの” apresenta um contraste: apesar da verificação, ainda há incerteza.'],
      ['Vocabulary','「一見もっともらしいが、前提には無理がある。」A explicação…',['parece plausível, mas se apoia numa premissa problemática','é falsa em todos os detalhes','não possui premissa alguma','foi confirmada sem ressalvas'],0,'“一見” indica aparência; a oração seguinte limita essa impressão.'],
      ['Reading','「報告書は成果を否定しない。むしろ、評価指標が短期的な変化に偏っていると指摘する。」Qual é a crítica?',['Os indicadores privilegiam mudanças de curto prazo','Não houve resultados','O relatório não avaliou nada','Os resultados são permanentes'],0,'O relatório critica o viés temporal dos indicadores, não nega os resultados.'],
      ['Grammar','Complete: 「説明が十分でない ___、誤解が生じても不思議ではない。」',['以上','だけに','ことには','ところを'],0,'“〜以上” apresenta uma condição que torna a consequência compreensível.'],
      ['Vocabulary','「賛同は全面的というより、条件付きだった。」O apoio foi…',['condicional, não irrestrito','total e unânime','inexistente','impossível de identificar'],0,'“というより” corrige a caracterização: condicional, não pleno.'],
    ]),
  },
}
