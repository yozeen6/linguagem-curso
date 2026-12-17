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
      ['Grammar','Complete: “My parents ___ in Recife.”',['live','lives','are live','living'],0,'“My parents” está no plural e, no presente simples, usa o verbo sem “-s”: “live”.'],
      ['Vocabulary','“The bus is late.” O que isso significa?',['O ônibus está atrasado','O ônibus está vazio','O ônibus é novo','O ônibus está barato'],0,'“Late” significa atrasado.'],
    ]),
    A2: make([
      ['Grammar','Complete: “There were ___ visitors at the gallery this year than last year.”',['fewer','less','fewest','little'],0,'“Visitors” é contável; a comparação de quantidade usa “fewer”.'],
      ['Vocabulary','“The café is packed at lunchtime.” Isso quer dizer que o café…',['fica muito cheio no horário do almoço','fecha durante o almoço','serve apenas refeições embaladas','tem mesas reservadas para grupos'],0,'“Packed” descreve um lugar cheio de pessoas.'],
      ['Reading','“The pool closes at 7 p.m. on weekdays, but at 5 p.m. on Sundays.” No domingo, até que horas abre?',['5 p.m.','7 p.m.','8 p.m.','Não abre'],0,'O aviso especifica o horário de domingo: 5 p.m.'],
      ['Grammar','Complete: “There isn’t ___ sugar left.”',['many','some','much','a few'],2,'“Sugar” é incontável; em negativa usamos “much”.'],
      ['Vocabulary','“The shop is across from the post office.” A loja fica…',['dentro dos correios','em frente aos correios','atrás dos correios','longe da cidade'],1,'“Across from” indica do outro lado/em frente.'],
    ]),
    B1: make([
      ['Grammar','Choose the correct completion: “I wish the supplier ___ us about the delay before we left.”',['warns','had warned','would have warned','has warned'],1,'O arrependimento sobre uma omissão anterior usa “wish + past perfect”.'],
      ['Vocabulary','“The meeting was put off until Friday.” O que aconteceu?',['Foi cancelada para sempre','Foi adiada para sexta-feira','Começou na sexta','Foi encurtada'],1,'“Put off” significa adiar.'],
      ['Reading','“Nora took the earlier train to avoid rush hour, but it arrived only ten minutes before the later one.” Qual foi a vantagem real?',['Chegou muito mais cedo','Evitou a hora de pico, embora chegasse só um pouco antes','Pagou menos','Não precisou trocar de trem'],1,'O texto aponta a hora de pico como vantagem e uma diferença pequena no horário de chegada.'],
      ['Grammar','Which sentence uses “suggest” with the correct verb form?',['He suggested to take a taxi.','He suggested taking a taxi.','He suggested take a taxi.','He suggested that taking a taxi.'],1,'Nesse uso, “suggest” é seguido pelo gerúndio “taking”; as outras opções não formam a construção padrão.'],
      ['Vocabulary','“I can’t make up my mind about the offer.” A pessoa…',['já aceitou a oferta','não consegue decidir','quer mudar a oferta','esqueceu a oferta'],1,'“Make up one’s mind” significa decidir-se.'],
    ]),
    B2: make([
      ['Grammar','Complete: “The proposal was rejected, ___ several members had supported it.”',['despite','whereas','even though','therefore'],2,'“Even though” introduz uma oração concessiva completa.'],
      ['Vocabulary','“The findings are consistent with earlier research.” Os resultados…',['contradizem as pesquisas anteriores','estão de acordo com pesquisas anteriores','foram publicados antes','não podem ser comparados'],1,'“Consistent with” indica compatibilidade ou concordância.'],
      ['Reading','“The pilot reduced waiting times at two clinics, though staffing costs rose and no rural sites were included.” Qual conclusão é mais cautelosa?',['A medida funciona em qualquer região','Houve ganhos de tempo, mas custos e cobertura limitam a avaliação','Os custos caíram','O estudo avaliou todas as clínicas'],1,'O texto registra benefício localizado e duas limitações.'],
      ['Grammar','Complete: “The more carefully the data are checked, ___ errors are likely to remain.”',['the fewer','fewer the','the less','lesser'],0,'A estrutura correlativa usa “the + comparative” em ambas as partes.'],
      ['Reading','“The committee endorsed the trial period but declined to extend the policy nationwide until the regional data are reviewed.” O que o comitê decidiu?',['Ampliar a política imediatamente para todo o país','Manter a política em teste e aguardar a análise regional antes de ampliá-la','Encerrar o teste e descartar os dados regionais','Aplicar a política apenas nas regiões já avaliadas'],1,'O comitê apoiou o período de teste, mas condicionou a expansão nacional à revisão dos dados regionais.'],
    ]),
    C1: make([
      ['Grammar','Complete: “Rarely to date ___ such a comprehensive review of the evidence.”',['has the committee undertaken','the committee has undertaken','did the committee undertake','would the committee undertake'],0,'“Rarely” em posição inicial exige inversão sujeito-auxiliar; “to date” favorece o present perfect para resumir a experiência até agora.'],
      ['Vocabulary','“The explanation is tenable, though not especially elegant.” Ela é…',['defensável, ainda que a formulação pudesse ser mais elegante','bem formulada, mas sem qualquer fundamento defensável','plausível apenas se os dados forem descartados','categórica e sustentada por prova conclusiva'],0,'“Tenable” significa que a explicação pode ser defendida; a frase não afirma que esteja provada nem que seja elegante.'],
      ['Reading','“The study controls for age and income, but participants volunteered for the trial.” Que ressalva metodológica permanece?',['A autosseleção pode tornar os voluntários diferentes de quem não participou','O controle de idade e renda foi necessariamente inadequado','A amostra não permite saber quantas pessoas foram convidadas','A participação voluntária invalida qualquer resultado observado'],0,'A voluntariedade pode introduzir viés de autosseleção, mas não torna automaticamente inválidos os resultados.'],
      ['Grammar','Choose the best completion: “The evidence is too fragmentary to ___ a causal claim.”',['bear out','bear down on','bear away','bear up against'],0,'“Bear out” significa corroborar; a frase diz que as evidências são insuficientes para confirmar a afirmação causal.'],
      ['Vocabulary','“Her objection was premised on a distinction the report had overlooked.” A objeção…',['baseava-se numa distinção ignorada pelo relatório','repetia a conclusão do relatório','foi feita antes da leitura','não tinha fundamento declarado'],0,'“Premised on” significa baseado em uma premissa.'],
    ]),
    C2: make([
      ['Grammar','Complete: “Compelling as the account ___, it remains secondary to the archival record.”',['may be','is being','to be','being'],0,'“Adjective + as + subject + may be” forma uma concessiva reduzida: por mais convincente que o relato seja.'],
      ['Vocabulary','“The concession is tacit rather than explicit.” A concessão é…',['implícita, reconhecível pelo contexto, embora não declarada diretamente','registrada por escrito, mas apresentada como provisória','deliberadamente omitida e, portanto, não concedida','inferida pelo leitor sem apoio na posição do autor'],0,'“Tacit” indica que a concessão está implícita na posição adotada, não que tenha sido negada ou apenas imaginada pelo leitor.'],
      ['Reading','“The review accepts the figures at face value, while questioning whether the chosen metric captures distributional effects.” O que está em debate?',['Se os números foram transcritos corretamente','Se a métrica mostra como os efeitos se distribuem entre grupos','Se a revisão aceita que houve algum efeito','Se os autores da revisão tiveram acesso aos dados'],1,'Os números e a existência do efeito não são contestados; a dúvida é o que a métrica revela sobre a distribuição.'],
      ['Grammar','“The evidence is anything but conclusive.” Qual interpretação preserva o sentido?',['The evidence falls well short of establishing a firm conclusion.','The evidence is conclusive in every respect.','The evidence is inconclusive only in a minor detail.','The evidence conclusively rules out the claim.'],0,'“Anything but” nega que as evidências sejam conclusivas; não afirma que refutem a hipótese.'],
      ['Vocabulary','“The claim rests on a category error.” A afirmação…',['trata fenômenos de tipos distintos como se pertencessem à mesma categoria','confunde a frequência de um fenômeno com a precisão de sua medição','classifica corretamente um caso excepcional como limítrofe','aplica uma categoria válida, mas a uma amostra pequena'],0,'Um erro de categoria confunde tipos lógicos distintos; as outras opções descrevem problemas metodológicos diferentes.'],
    ]),
  },
  de: {
    A1: make([
      ['Grammar','Ergänze: “Wir ___ heute zu Hause.”',['bin','bist','sind','ist'],2,'“Wir” exige a forma “sind”.'],
      ['Vocabulary','“Gute Nacht” sagt man normalerweise…',['am Morgen','vor dem Schlafen','beim Mittagessen','am Bahnhof'],1,'“Gute Nacht” é uma despedida antes de dormir.'],
      ['Reading','“Im Museum ist der Eintritt sonntags frei.” An welchem Tag kostet der Eintritt nichts?',['Am Samstag','Am Sonntag','Am Montag','An jedem Wochentag'],1,'“Sonntags” indica que a entrada é gratuita aos domingos.'],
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
      ['Vocabulary','“Die Frist wurde kurzfristig angesetzt.” O prazo foi…',['estabelecido com pouca antecedência','prorrogado por bastante tempo','cancelado antes do anúncio','definido para o ano seguinte'],0,'“Kurzfristig” indica que algo foi definido ou ocorreu com pouca antecedência.'],
      ['Reading','“Der neue Fahrplan spart morgens Zeit, doch abends müssen viele Fahrgäste einmal mehr umsteigen.” Qual efeito é descrito?',['A viagem melhorou em todos os horários','Há economia de manhã, mas uma baldeação extra à noite','O serviço noturno foi cancelado','Os passageiros não precisam mais trocar'],1,'A vantagem matinal vem acompanhada de um inconveniente noturno.'],
      ['Grammar','Wähle die korrekte Form: “Sie bat mich, leiser ___.”',['sprechen','zu sprechen','gesprochen','sprach'],1,'Após “bitten” + objeto, o infinitivo usa “zu”.'],
      ['Vocabulary','“Der Vorschlag kommt kaum infrage.” O que isso indica?',['É a melhor opção','Quase não é uma possibilidade','Já foi aprovado','Precisa ser traduzido'],1,'“Kaum infrage kommen” significa dificilmente ser considerado.'],
    ]),
    B2: make([
      ['Grammar','Ergänze: “___ die Frist verlängert wurde, reichten einige Teams ihre Anträge zu spät ein.”',['Obwohl','Wegen','Damit','Sobald'],0,'“Obwohl” introduz uma oração concessiva com verbo no fim.'],
      ['Vocabulary','“Die Maßnahme erwies sich als kontraproduktiv.” A medida…',['teve efeito contrário ao desejado','foi barata','não foi aplicada','resolveu tudo'],0,'“Kontraproduktiv” descreve algo que prejudica o próprio objetivo.'],
      ['Reading','“Die Befragten begrüßten den Ausbau, sofern die Mieten im Viertel bezahlbar blieben.” O apoio dependia de…',['redução das linhas de ônibus','manutenção de aluguéis acessíveis','mudança de bairro','aumento de impostos'],1,'“Sofern” apresenta a condição do apoio.'],
      ['Grammar','Ergänze: “Je genauer die Vorgaben, ___ Spielraum bleibt.”',['desto weniger','umso wenige','desto minder','so wenig'],0,'A correlação “je…, desto…” pede comparativo: “weniger”.'],
      ['Vocabulary','“Die Angaben lassen sich nicht miteinander vergleichen.” Os dados…',['não podem ser comparados diretamente entre si','confirmam os mesmos resultados','foram publicados simultaneamente','foram verificados por fontes independentes'],0,'“Sich miteinander vergleichen lassen” significa poder ser comparado; a negativa indica falta de comparabilidade.'],
    ]),
    C1: make([
      ['Grammar','Ergänze: “Erst gestern ___ sich der Widerspruch nach genauer Prüfung auf.”',['klärte','klärt','geklärt','klärte sich'],0,'“Erst gestern” ocupa a primeira posição; o verbo finito vem em seguida, “sich” permanece depois dele e o prefixo separável “auf” vai ao fim.'],
      ['Vocabulary','“Die Schlussfolgerung ist nachvollziehbar, aber nicht zwingend.” Ela é…',['compreensível, mas não inevitável','ininteligível e obrigatória','comprovada sem ressalvas','irrelevante'],0,'“Nachvollziehbar” é compreensível; “nicht zwingend” não é necessária/inevitável.'],
      ['Reading','“Die Daten stammen aus drei Großstädten; ländliche Regionen wurden nicht untersucht.” Qual limite se aplica?',['A amostra urbana sustenta conclusões sobre as cidades estudadas, mas não estabelece o mesmo padrão no meio rural','A falta de dados rurais prova que o padrão urbano não existe','Três cidades são insuficientes para qualquer descrição local','Os resultados podem ser generalizados porque todas as cidades são equivalentes'],0,'A evidência descreve locais urbanos; sem amostra rural, não confirma nem refuta o mesmo padrão fora deles.'],
      ['Grammar','Wähle die idiomatische Ergänzung: “Der Hinweis läuft darauf ___, die Frist neu zu bewerten.”',['hinaus','heraus','daran','entlang'],0,'A construção fixa é “auf etwas hinauslaufen”.'],
      ['Vocabulary','“Sie begegnete dem Einwand mit gebotener Zurückhaltung.” Ela respondeu…',['com a reserva que a situação exigia, sem descartar a objeção','reconhecendo a objeção como conclusiva e abandonando sua posição','com uma anuência formal, embora sem examinar o argumento','com cautela porque considerou a objeção irrelevante'],0,'“Gebotene Zurückhaltung” é reserva adequada ao contexto; não implica concordância nem desprezo pelo argumento.'],
    ]),
    C2: make([
      ['Grammar','Wähle den selbstständigen Hauptsatz mit neutraler Wortstellung:',['Den bisherigen Befund ersetzt die neue Auswertung nicht.','Die neue Auswertung ersetzt nicht den bisherigen Befund.','Dass die neue Auswertung den bisherigen Befund nicht ersetzt.','Die neue Auswertung ersetzt den bisherigen Befund nicht.'],3,'A ordem neutra da oração principal é sujeito + verbo finito + objeto; “nicht” nega o predicado no fim. As outras opções são gramaticais, mas topicalizam o objeto, mudam o foco da negação ou formam uma subordinada.'],
      ['Vocabulary','“Die Befürwortung blieb an eine unabhängige Prüfung geknüpft.” O apoio…',['continuava condicionado a uma avaliação independente','foi concedido antes da avaliação, sem depender dela','tornou-se desnecessário após a avaliação','foi recusado por causa do resultado da avaliação'],0,'“An etwas geknüpft bleiben” significa continuar condicionado a algo.'],
      ['Reading','“Die Messwerte liegen innerhalb der erwarteten Spanne. Da jedoch nur ein Standort überwacht wurde, bleibt offen, ob das Muster andernorts gilt.” Qual inferência é justificada?',['A observação é compatível com a expectativa, mas sua generalização ainda não foi testada','O padrão está confirmado em toda a região','Um único local basta para provar que os outros diferem','Os valores refutam a faixa prevista'],0,'Os valores observados são compatíveis com a previsão; um único local não mostra se o padrão se repete noutros.'],
      ['Grammar','Welche Formulierung schränkt eine Behauptung am stärksten ein?',['Die Daten belegen den Zusammenhang zweifelsfrei.','Die Daten sind mit einem Zusammenhang vereinbar, erlauben aber keinen eindeutigen Kausalnachweis.','Die Daten beweisen, dass kein Zusammenhang besteht.','Die Daten erklären sämtliche Abweichungen.'],1,'A frase reconhece compatibilidade com uma relação, mas limita a força da conclusão causal.'],
      ['Vocabulary','“Der Einwand richtet sich gegen die Reichweite der Schlussfolgerung, nicht gegen die Erhebung selbst.” A objeção questiona…',['até onde a conclusão pode ser generalizada, não a coleta dos dados','a coleta dos dados, mas aceita qualquer generalização','a existência dos dados, sem discutir o alcance da conclusão','somente a redação, não o conteúdo da conclusão'],0,'“Reichweite” é o alcance da conclusão; a frase exclui crítica à coleta dos dados.'],
    ]),
  },
  ru: {
    A1: make([
      ['Grammar','Выберите: “Мы ___ дома.”',['есть','на','живём','живёт'],2,'“Мы” combina com “живём”: nós moramos.'],
      ['Vocabulary','Что значит “вода”?',['água','comida','rua','amigo'],0,'“Вода” significa água.'],
      ['Reading','“Оля работает в банке.” Где работает Оля?',['В школе','В банке','Дома','В кафе'],1,'A frase diz que Olga trabalha num banco.'],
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
      ['Vocabulary','“Она не упустила возможность задать вопрос.” Ela…',['aproveitou a oportunidade de fazer uma pergunta','perdeu a chance de responder','adiou a pergunta para outra ocasião','pediu que outra pessoa fizesse a pergunta'],0,'“Не упустить возможность” significa não deixar passar uma oportunidade.'],
      ['Reading','“Ирина выбрала поезд без пересадки, хотя он прибывал на двадцать минут позже.” O que pesou na escolha?',['Chegar mais cedo','Viajar sem trocar de trem, apesar da chegada mais tardia','Pagar menos','Evitar a estação'],1,'Ela aceitou chegar mais tarde para evitar a baldeação.'],
      ['Grammar','Выберите правильный вариант: “Он предложил ___ расходы между отделами.”',['распределить','распределение','распределил','распределяя'],0,'Após “предложить” usa-se o infinitivo para nomear a ação proposta; aqui, “распределить расходы”.'],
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
      ['Grammar','Дополните: “Лишь после проверки ___, что две таблицы использовали разные критерии.”',['выяснилось','выяснилась','выяснились','выяснился'],0,'A oração com “что” funciona como sujeito lógico; a forma impessoal neutra singular é “выяснилось”.'],
      ['Vocabulary','“Вывод правдоподобен, но не бесспорен.” Ele é…',['plausível, embora ainda haja razões para contestá-lo','plausível e, portanto, definitivamente demonstrado','coerente, mas sem relação com as evidências','controverso apenas porque os dados foram ocultados'],0,'“Правдоподобен” indica plausibilidade; “не бесспорен” preserva espaço para contestação.'],
      ['Reading','“Авторы учли возраст участников, однако все они были набраны через один университет.” Qual ressalva persiste?',['A origem institucional única pode restringir a representatividade, mesmo com o controle de idade','O controle de idade elimina qualquer limitação amostral','O recrutamento universitário prova que os resultados só valem para estudantes','A amostra não permite saber se as idades foram registradas'],0,'Controlar a idade não elimina o possível viés de seleção ligado a uma única instituição.'],
      ['Grammar','Дополните: “Комиссия пришла к выводу, ___ прежний показатель не отражал различий между группами.”',['что','который','чтобы','чем'],0,'После “прийти к выводу” придаточное с содержанием вывода вводится союзом “что”.'],
      ['Vocabulary','“Его замечание было отнюдь не случайным.” A observação…',['certamente não foi casual','foi feita por acaso','não foi percebida','foi irrelevante'],0,'“Отнюдь не” nega enfaticamente a ideia de acaso.'],
    ]),
    C2: make([
      ['Vocabulary','Complete pela colocação natural: “Как бы убедительно ни звучала версия, она всё равно не ___ пробелы в документах.”',['восполняет','возмещает','возобновляет','восстанавливает'],0,'A colocação mais natural neste contexto é “восполнять пробелы” (preencher lacunas). “Возмещать” se usa para compensar danos ou despesas; “возобновлять” é retomar algo e “восстанавливать” é restaurar algo que existia.'],
      ['Vocabulary','“Согласие было дано с оговорками.” A concordância foi…',['concedida, mas limitada por ressalvas explícitas','mantida sem condições, embora expressa com cautela','retirada depois de uma aprovação inicial irrestrita','adiada até que se alcançasse unanimidade'],0,'“С оговорками” marca condições ou reservas que limitam o consentimento; não significa apenas cautela de tom.'],
      ['Reading','“Рецензент принимает точность подсчётов, но считает спорным выбор показателя.” O que ele contesta?',['A adequação do indicador, embora aceite a exatidão aritmética','A precisão dos cálculos, mas não a escolha do indicador','A representatividade da amostra, sem comentar as medições','A interpretação causal, embora aceite os critérios de análise'],0,'O revisor separa a correção dos cálculos da pertinência do indicador usado.'],
      ['Grammar','Выберите близкое по смыслу: “Данные отнюдь не однозначны.”',['Данные допускают несколько обоснованных прочтений.','Данные в целом ясны, хотя и неполны.','Данные неполны, поэтому их нельзя учитывать.','Данные опровергают все предложенные объяснения.'],0,'“Отнюдь не однозначны” indica que os dados permitem mais de uma interpretação fundamentada.'],
      ['Vocabulary','“Аргумент основан на ложной эквивалентности.” O argumento…',['apresenta categorias distintas como se fossem intercambiáveis','confunde duas medidas diferentes da mesma variável','atribui um efeito a uma causa sem dados suficientes','aplica uma categoria válida a um caso atípico'],0,'Falsa equivalência trata categorias distintas como se fossem intercambiáveis; as outras opções descrevem erros diferentes.'],
    ]),
  },
  ja: {
    A1: make([
      ['Grammar','「猫が机の上 ___ います。」',['に','を','が','と'],0,'“に” marca o local onde um ser vivo se encontra; “猫が” já é o sujeito.'],
      ['Vocabulary','「みず」 é…',['água','fogo','livro','ônibus'],0,'“みず” significa água.'],
      ['Reading','「日曜日、ゆきさんは家族と公園で昼ごはんを食べました。」Onde Yuki almoçou?',['Em casa','No parque','Na estação','Na escola'],1,'“公園で” indica o local da refeição: no parque.'],
      ['Grammar','Complete: 「毎朝、パン ___ 食べます。」',['を','に','で','へ'],0,'“を” marca o objeto direto de “comer”.'],
      ['Vocabulary','「大きい」 significa…',['pequeno','grande','velho','quente'],1,'“大きい” significa grande.'],
    ]),
    A2: make([
      ['Grammar','Complete: 「きのう、友だちと映画を ___。」',['見ます','見ました','見るでしょう','見ながら'],1,'“きのう” pede passado; “見ました” é forma polida passada.'],
      ['Vocabulary','「電気を消してください。」 O que se pede?',['Acenda a luz','Apague a luz','Abra a janela','Feche a porta'],1,'“消す” significa apagar/desligar.'],
      ['Reading','「図書館は平日は九時に開きますが、日曜日は十時です。」No domingo abre que horas?',['Às oito','Às nove','Às dez','Ao meio-dia'],2,'A informação de domingo é dez horas.'],
      ['Grammar','Complete: 「駅 ___ 大学まで歩いて十分です。」',['から','まで','に','で'],0,'“駅から大学まで” marca claramente a origem e o destino do trajeto; “から” é a única opção adequada na lacuna.'],
      ['Vocabulary','「この店は駅の近くにあります。」A loja fica…',['perto da estação','dentro da estação','longe da cidade','atrás da escola'],0,'“近く” significa perto.'],
    ]),
    B1: make([
      ['Grammar','Complete: 「資料を確認した ___、会議で質問した。」',['うえで','ところで','ものの','ばかりに'],0,'“〜たうえで” indica que a ação seguinte ocorre após considerar ou concluir a anterior.'],
      ['Vocabulary','「彼は計画を見直すことにした。」Ele decidiu…',['rever o plano','cancelar a reunião','seguir sem mudanças','pedir outro plano'],0,'“見直す” significa rever/reexaminar.'],
      ['Reading','「美咲は早い便を選んだ。乗り換えは必要だったが、会議の前に余裕を持って着けた。」Por que escolheu esse voo?',['Para evitar qualquer conexão','Para chegar com folga antes da reunião, apesar da conexão','Porque era mais barato','Porque a reunião foi cancelada'],1,'A conexão era um custo aceito para chegar com margem.'],
      ['Grammar','Choose: 「先生は学生にレポートを ___。」',['書くように言った','書いてと言うだった','書きながら言った','書いたようだった'],0,'“〜ように言う” transmite uma instrução ou pedido.'],
      ['Vocabulary','「この説明だけでは判断しかねる。」Isso indica que…',['é difícil decidir apenas com essa explicação','a decisão já está clara','a explicação está completa','ninguém precisa decidir'],0,'“判断しかねる” expressa dificuldade ou impossibilidade de julgar.'],
    ]),
    B2: make([
      ['Grammar','Complete: 「申請書に記入漏れがあった ___、受付で差し戻された。」',['ため','ものの','にしては','どころか'],0,'“ため” apresenta a causa do envio de volta; as outras opções não expressam a relação causal pedida.'],
      ['Vocabulary','「その対応は場当たり的だ。」A resposta foi…',['improvisada para lidar com a situação imediata, sem planejamento prévio','definida com antecedência após análise sistemática','adaptada a critérios previamente estabelecidos','revista com base em evidências acumuladas'],0,'“場当たり的” descreve uma reação improvisada ao momento, em contraste com uma abordagem planejada.'],
      ['Reading','「利用者は機能の便利さを評価した一方、初期設定が複雑だという意見も多かった。」Qual conclusão?',['A função foi rejeitada por todos','A utilidade foi reconhecida, mas a configuração foi criticada','A configuração foi elogiada','Ninguém usou a função'],1,'Há avaliação positiva da função e crítica à configuração inicial.'],
      ['Grammar','Complete: 「考えれば考える ___、疑問が増えていく。」',['ほど','だけ','まで','さえ'],0,'“〜ば〜ほど” indica proporcionalidade.'],
      ['Vocabulary','「この判断は、暗黙の基準を表面化させた。」A decisão…',['tornou explícito um critério que antes estava implícito','ocultou um critério que já era público','substituiu todos os critérios por uma regra escrita','foi tomada sem considerar critério algum'],0,'“暗黙の基準を表面化させる” é trazer à tona um critério que antes permanecia implícito.'],
    ]),
    C1: make([
      ['Grammar','Complete: 「過去の事例 ___、新しい対応策を検討した。」',['を踏まえて','に比べてから','を限って','に対しても'],0,'“〜を踏まえて” significa levando em conta ou com base em algo.'],
      ['Vocabulary','「その批判は的外れとは言い切れない。」A crítica…',['tem elementos pertinentes, embora não seja possível declará-la inteiramente correta','é comprovadamente equivocada em todos os pontos','foi aceita sem qualquer ressalva','não pode ser compreendida por falta de contexto'],0,'A dupla negação impede descartar a crítica como totalmente fora de foco; não equivale a endossá-la por completo.'],
      ['Reading','「筆者は制度の理念を評価する一方、費用を誰が負担するのかが不明確だと指摘している。」O que o autor considera?',['A ideia é boa, mas a divisão dos custos não está clara','Rejeita a ideia e os custos','Os custos já foram pagos','Não há questão prática'],0,'O texto combina aprovação da ideia com ressalva sobre os custos.'],
      ['Grammar','Complete: 「参加者の意見 ___、計画の修正案をまとめた。」',['を踏まえて','に反して','を問わず','に先立って'],0,'“〜を踏まえて” significa levando em conta as opiniões; as outras opções indicam oposição, irrelevância ou anterioridade.'],
      ['Reading','「市の説明会では賛成意見が多かったが、参加者の多くは近隣住民だった。」Qual ressalva se aplica?',['As opiniões registradas podem não representar moradores de outras áreas','A maioria dos moradores da cidade rejeitou a proposta','A reunião não teve participantes locais','A proposta foi aprovada por votação oficial'],0,'A composição dos participantes limita o que se pode inferir sobre a opinião de toda a cidade.'],
    ]),
    C2: make([
      ['Grammar','Complete: 「十分な検証を重ねた ___、予測の幅はなお残る。」',['ものの','ばかりに','からには','どころか'],0,'“〜ものの” apresenta um contraste: apesar da verificação, ainda há incerteza.'],
      ['Vocabulary','「彼の説明は、言外の前提を共有しなければ成り立たない。」Qual limitação a frase aponta?',['O argumento depende de uma premissa implícita que talvez não seja compartilhada','A explicação explicita todas as premissas necessárias','O argumento foi refutado por dados contraditórios','A explicação só é válida em linguagem escrita'],0,'“言外の前提” é uma premissa não declarada diretamente; o argumento depende de o interlocutor compartilhá-la.'],
      ['Reading','「委員会は予算の総額を維持したまま、配分基準の重みだけを変更した。」O que mudou?',['A distribuição foi recalibrada, mas o total do orçamento permaneceu igual','O orçamento total aumentou, embora os critérios tenham permanecido iguais','O orçamento diminuiu e os critérios foram abandonados','A comissão ainda não decidiu como distribuir os recursos'],0,'A frase distingue o montante total, que não mudou, dos pesos usados para distribuí-lo.'],
      ['Grammar','Complete: 「仮説が正しい ___、この結果だけでは因果関係を証明できない。」',['としても','からには','どころか','に先立ち'],0,'“〜としても” introduz uma concessão hipotética: mesmo supondo a hipótese correta, os dados não provam causalidade.'],
      ['Vocabulary','「筆者は結論を断定せず、複数の解釈に余地を残している。」O autor…',['apresenta uma conclusão provisória e admite outras leituras','confirma uma única interpretação sem ressalvas','recusa-se a apresentar qualquer conclusão','afirma que todas as interpretações têm o mesmo peso'],0,'A frase descreve uma conclusão não categórica que mantém abertas interpretações alternativas, sem equipará-las.'],
    ]),
  },
}
