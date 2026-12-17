import type { Question } from './content'

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
export type PlacementQuestion = Question & { level: CefrLevel }
type QuestionSeed = [CefrLevel, Question['skill'], string, string[], number, string]

const q = ([level, skill, prompt, options, answerIndex, explanation]: QuestionSeed): PlacementQuestion => ({
  level, skill, prompt, options, answer: options[answerIndex], explanation,
})

// Author-created screening items. Each level has five candidates; a session draws four.
export const placementQuestionBank: Record<string, PlacementQuestion[]> = {
  en: [
    ['A1','Grammar','Complete: “My sister ___ from Brazil.”',['are','is','am','be'],1,'Com “my sister” (she), o presente de be é “is”.'],
    ['A1','Vocabulary','“The shop is closed on Sundays.” Quando a loja não abre?',['Aos domingos','Todas as manhãs','Em dias úteis','Só à noite'],0,'“On Sundays” indica aos domingos.'],
    ['A1','Reading','Leia: “Mia has two cats. Their names are Pip and Dot.” Quantos gatos Mia tem?',['Um','Dois','Três','Não é informado'],1,'O texto diz explicitamente “two cats”.'],
    ['A1','Grammar','Escolha a pergunta correta para saber onde alguém mora.',['Where you live?','Where do you live?','Where are live you?','Where does you live?'],1,'No presente simples, usa-se “do” com “you”.'],
    ['A1','Vocabulary','“I usually have breakfast at seven.” O que a pessoa faz às sete?',['Janta','Almoça','Toma café da manhã','Vai dormir'],2,'“Breakfast” é café da manhã.'],
    ['A2','Grammar','Complete: “We ___ the museum last Saturday.”',['visit','have visited','visited','were visit'],2,'“Last Saturday” situa a ação no passado simples.'],
    ['A2','Vocabulary','If a train is “delayed”, it is…',['earlier than planned','later than planned','cancelled forever','very crowded'],1,'“Delayed” significa atrasado em relação ao horário previsto.'],
    ['A2','Reading','“Leo missed the bus, so he walked to work. He arrived ten minutes late.” Por que Leo chegou atrasado?',['O trabalho começou mais cedo','Ele perdeu o ônibus e foi a pé','O ônibus chegou cedo','Ele saiu do trabalho'],1,'A relação causal é marcada por “so”: perdeu o ônibus e caminhou.'],
    ['A2','Grammar','Complete: “This suitcase is ___ than mine.”',['heavy','heavier','the heaviest','more heavy'],1,'O comparativo de adjetivo curto “heavy” é “heavier”.'],
    ['A2','Vocabulary','“Could you look after my plants while I’m away?” O que a pessoa pede?',['Regar/cuidar das plantas','Comprar plantas novas','Levar as plantas embora','Olhar pela janela'],0,'“Look after” significa cuidar de.'],
    ['B1','Grammar','Complete: “I ___ here since 2021.”',['live','lived','have lived','am living'],2,'“Since 2021” pede present perfect para uma situação que continua.'],
    ['B1','Vocabulary','If a colleague says “I’m tied up until noon”, they mean they are…',['confused','busy','travelling','available'],1,'“Tied up” é uma expressão informal para ocupado.'],
    ['B1','Reading','“Nora had planned to cycle to work, but the forecast warned of heavy rain. She left her bike at home and took the underground.” O que mudou o plano de Nora?',['Uma falha no metrô','A previsão de chuva forte','Ela perdeu a bicicleta','O trabalho foi cancelado'],1,'A previsão de chuva levou Nora a escolher o metrô.'],
    ['B1','Grammar','Complete: “If I ___ more time, I would take a cooking course.”',['have','had','will have','would have'],1,'Na segunda condicional, a oração com “if” usa passado simples.'],
    ['B1','Vocabulary','“The new policy will take effect in July.” A política…',['será cancelada em julho','começará a valer em julho','foi criada em julho','será revisada todo mês'],1,'“Take effect” significa entrar em vigor.'],
    ['B2','Grammar','Choose the best completion: “Not until the data had been checked ___ the team publish its findings.”',['did','the team did','had','was'],0,'Com “Not until” no início, ocorre inversão: “did the team publish”.'],
    ['B2','Vocabulary','“The proposal was rejected on the grounds that it was too costly.” Por que foi rejeitada?',['Porque era ilegal','Porque foi considerada cara demais','Porque ninguém a leu','Porque chegou atrasada'],1,'“On the grounds that” introduz a razão.'],
    ['B2','Reading','“The report stops short of recommending a ban; instead, it calls for stricter monitoring.” O que o relatório defende?',['Proibir imediatamente','Monitorar com mais rigor','Manter a situação sem mudanças','Encerrar a investigação'],1,'“Stops short of” indica que não chega a recomendar a proibição.'],
    ['B2','Grammar','Choose the sentence with the same meaning: “People believe the painting was stolen in 1998.”',['The painting is believed to have been stolen in 1998.','The painting believes to steal in 1998.','The painting was believing stolen in 1998.','The painting is believed that stole in 1998.'],0,'A estrutura impessoal é “is believed to have been stolen”.'],
    ['B2','Vocabulary','“Her account of the meeting was broadly consistent with the minutes.” O relato dela…',['contradizia completamente a ata','coincidia em linhas gerais com a ata','era impossível de entender','foi escrito antes da reunião'],1,'“Broadly consistent with” significa amplamente compatível com.'],
    ['C1','Grammar','Choose the grammatically correct inversion.',['Rarely the committee has faced such opposition.','Rarely has the committee faced such opposition.','Rarely did the committee has faced such opposition.','Rarely the committee faced has such opposition.'],1,'Advérbio negativo inicial exige inversão sujeito-auxiliar.'],
    ['C1','Vocabulary','“The findings are at best inconclusive.” O autor considera os resultados…',['definitivos e confiáveis','no mínimo conclusivos','inconclusivos, na melhor das hipóteses','deliberadamente falsos'],2,'“At best” limita a avaliação: mesmo no cenário mais favorável, não são conclusivos.'],
    ['C1','Reading','“Although the pilot scheme reduced waiting times, its reliance on unpaid staff raises questions about whether the gains can be sustained.” Qual ressalva central é feita?',['O piloto aumentou as filas','Os resultados podem não se manter por dependerem de trabalho não remunerado','Os funcionários recusaram o projeto','A redução foi considerada irrelevante'],1,'A dependência de pessoal não remunerado põe em dúvida a sustentabilidade.'],
    ['C1','Grammar','Choose the most natural formal completion: “The board recommended that the proposal ___ reconsidered.”',['is','was','be','will be'],2,'Após “recommend that”, o inglês formal admite subjuntivo base: “be reconsidered”.'],
    ['C1','Vocabulary','“Her apology did little to allay concerns.” A desculpa…',['aumentou as preocupações','quase não acalmou as preocupações','resolveu todos os problemas','foi ignorada por completo'],1,'“Allay concerns” é reduzir preocupações; “did little to” indica efeito pequeno.'],
    ['C2','Grammar','Choose the sentence that preserves the meaning and register: “Had it not been for the archivist’s notes, the chronology would remain uncertain.”',['If the archivist’s notes were not, chronology remains uncertain.','Were it not for the archivist’s notes, the chronology would have been certain.','Without the archivist’s notes, the chronology would still be uncertain.','The notes made the chronology uncertain.'],2,'A inversão equivale a “If it had not been for”; sem as notas, a cronologia continuaria incerta.'],
    ['C2','Vocabulary','In “His praise was lavish, though not entirely disinterested”, “disinterested” most nearly means…',['unbiased','unconcerned','unmotivated by personal advantage','unenthusiastic'],2,'Aqui significa sem interesse pessoal; não “indiferente” nem necessariamente “imparcial”.'],
    ['C2','Reading','“The memoir is less a repudiation of her earlier work than a qualification of the certainty with which she once defended it.” O que a frase sugere?',['Ela rejeita totalmente o trabalho anterior','Ela mantém o trabalho, mas agora defende suas ideias com menos certeza','Ela nunca defendeu as ideias','O livro não menciona o trabalho anterior'],1,'“Less X than Y” contrapõe rejeição a uma revisão mais matizada da antiga certeza.'],
    ['C2','Grammar','Choose the best completion: “So compelling ___ the evidence that even the sceptics conceded the point.”',['was','it was','did','has'],0,'Inversão enfática: “So compelling was the evidence that…”.'],
    ['C2','Vocabulary','“The minister’s ostensibly conciliatory remarks were couched in language that left little room for compromise.” A melhor leitura é:',['As falas eram sinceramente conciliatórias e abertas a acordos','Pareciam conciliatórias, mas a formulação quase não permitia acordo','O ministro evitou falar de compromissos','As falas foram improvisadas e incoerentes'],1,'“Ostensibly” sugere aparência; a segunda parte contradiz a conciliação real.'],
  ].map((item) => q(item as QuestionSeed)),
  de: [
    ['A1','Grammar','Complete: “Meine Eltern ___ in Berlin.”',['wohnt','wohnen','wohnst','wohne'],1,'“Meine Eltern” é plural; o verbo recebe “-en”: wohnen.'],
    ['A1','Vocabulary','“Der Zug fährt um acht Uhr ab.” A que horas o trem parte?',['Às sete','Às oito','Às nove','Não é informado'],1,'“Um acht Uhr” significa às oito horas.'],
    ['A1','Reading','“Lena arbeitet montags nicht. Sie besucht dann ihre Großmutter.” O que Lena faz às segundas?',['Trabalha em casa','Visita a avó','Vai à escola','Viaja de trem'],1,'Ela não trabalha e visita a avó.'],
    ['A1','Grammar','Escolha a ordem correta: “Amanhã eu compro pão.”',['Morgen ich kaufe Brot.','Morgen kaufe ich Brot.','Ich morgen kaufe Brot.','Kaufe morgen Brot ich.'],1,'O verbo conjugado fica na segunda posição; “morgen” ocupa a primeira.'],
    ['A1','Vocabulary','“Entschuldigung, wo ist die Apotheke?” A pessoa procura…',['uma estação','uma farmácia','um restaurante','um banco'],1,'“Apotheke” significa farmácia.'],
    ['A2','Grammar','Complete: “Gestern ___ wir einen Film gesehen.”',['haben','sind','hat','werden'],0,'O Perfekt de “sehen” usa “haben”: wir haben gesehen.'],
    ['A2','Vocabulary','“Kannst du mir Bescheid geben?” O que significa?',['Pode me avisar?','Pode me acompanhar?','Pode me emprestar dinheiro?','Pode me explicar a regra?'],0,'“Bescheid geben” significa informar/avisar alguém.'],
    ['A2','Reading','“Der Bus kam zwanzig Minuten zu spät. Deshalb nahm Amir ein Taxi, um pünktlich zum Termin zu kommen.” Por que Amir pegou um táxi?',['O ônibus foi cancelado','Ele queria chegar a tempo ao compromisso','O táxi era mais barato','Ele perdeu o compromisso'],1,'“Deshalb” liga o atraso do ônibus à decisão de pegar táxi.'],
    ['A2','Grammar','Complete: “Ich bleibe zu Hause, ___ ich krank bin.”',['denn','weil','aber','oder'],1,'“Weil” introduz causa e envia o verbo conjugado ao final.'],
    ['A2','Vocabulary','“Die Wohnung ist möbliert.” O apartamento…',['está mobiliado','está vazio','é recém-construído','fica no centro'],0,'“Möbliert” significa mobiliado.'],
    ['B1','Grammar','Complete: “Wenn ich mehr Zeit ___, würde ich öfter kochen.”',['habe','hatte','hätte','haben'],2,'A condição hipotética usa Konjunktiv II: “hätte”.'],
    ['B1','Vocabulary','“Die Sitzung wurde kurzfristig verschoben.” O que aconteceu?',['A reunião foi adiada em cima da hora','A reunião durou pouco','A reunião foi cancelada para sempre','A reunião começou mais cedo'],0,'“Kurzfristig verschoben” significa adiada com pouco aviso.'],
    ['B1','Reading','“Obwohl Jana die Stelle interessant fand, sagte sie ab, weil der Arbeitsweg fast zwei Stunden dauern würde.” Por que Jana recusou o emprego?',['O salário era baixo','O trajeto seria muito longo','A vaga não era interessante','Ela já trabalhava na empresa'],1,'O texto dá como motivo o deslocamento de quase duas horas.'],
    ['B1','Grammar','Qual frase está corretamente subordinada?',['Er sagt, dass er morgen kommt.','Er sagt, dass morgen er kommt.','Er sagt, dass kommt er morgen.','Er sagt, dass er kommt morgen.'],0,'Na oração com “dass”, o verbo conjugado vai ao final.'],
    ['B1','Vocabulary','“Sie hat die Prüfung bestanden.” Ela…',['foi aprovada na prova','faltou à prova','adiou a prova','corrigiu a prova'],0,'“Eine Prüfung bestehen” é passar em uma prova.'],
    ['B2','Grammar','Complete: “Das ist der Kollege, mit ___ ich gestern gesprochen habe.”',['den','dem','dessen','der'],1,'A preposição “mit” rege dativo; masculino dativo é “dem”.'],
    ['B2','Vocabulary','“Der Vorschlag stieß auf erheblichen Widerstand.” O que ocorreu?',['A proposta recebeu forte oposição','A proposta foi aprovada por unanimidade','A proposta foi esquecida','A proposta gerou pouco interesse'],0,'“Auf Widerstand stoßen” significa encontrar oposição.'],
    ['B2','Reading','“Die Studie belegt keinen direkten Zusammenhang; sie deutet lediglich darauf hin, dass beide Faktoren gemeinsam auftreten.” Qual conclusão é justificada?',['Há causalidade comprovada','Os fatores aparecem juntos, mas a relação direta não foi provada','Um fator elimina o outro','A pesquisa foi inconclusiva por falta de dados'],1,'“Lediglich darauf hinweisen” é evidência sugestiva, não prova causal.'],
    ['B2','Grammar','Choose the correct passive sentence: “Man muss den Antrag bis Freitag einreichen.”',['Der Antrag muss bis Freitag eingereicht werden.','Der Antrag muss bis Freitag einreichen.','Der Antrag wird bis Freitag eingereicht müssen.','Der Antrag ist bis Freitag einreichen worden.'],0,'Passiva modal: muss + particípio + werden.'],
    ['B2','Vocabulary','“Sie nahm den Einwand zur Kenntnis, ohne ihm zuzustimmen.” Ela…',['ignorou o argumento','reconheceu o argumento sem concordar','retirou o argumento','concordou apenas parcialmente'],1,'“Zur Kenntnis nehmen” é tomar conhecimento; não implica concordância.'],
    ['C1','Grammar','Choose the correct reported-speech form: “Er behauptet, er ___ davon nichts gewusst.”',['hat','habe','hatte','wird'],1,'Konjunktiv I “habe” marca discurso indireto formal.'],
    ['C1','Vocabulary','“Die Maßnahme ist mit erheblichen Auflagen verbunden.” A medida…',['não tem condições','vem acompanhada de exigências consideráveis','foi aplicada sem aviso','é juridicamente impossível'],1,'“Mit Auflagen verbunden” significa sujeita a condições/restrições.'],
    ['C1','Reading','“Die Autorin verwirft die Ergebnisse nicht, mahnt jedoch zur Zurückhaltung bei ihrer Verallgemeinerung.” Qual é a posição?',['Ela descarta os resultados','Ela aceita os resultados, mas alerta contra generalizá-los','Ela considera tudo universalmente válido','Ela pede novos dados sem avaliar os atuais'],1,'“Jedoch” introduz a ressalva: cautela ao generalizar.'],
    ['C1','Grammar','Complete: “Die Entscheidung, ___ man lange gerungen hatte, trat gestern in Kraft.”',['um die','an der','mit der','für die'],0,'A expressão é “um eine Entscheidung ringen”; o pronome relativo acusativo retoma “die Entscheidung”.'],
    ['C1','Vocabulary','“Das Vorhaben lässt sich nicht ohne Weiteres umsetzen.” Isso significa que…',['pode ser executado imediatamente','não pode ser implementado sem dificuldade/condições adicionais','já foi concluído','não deveria ser discutido'],1,'“Nicht ohne Weiteres” significa não facilmente/sem mais.'],
    ['C2','Grammar','Choose the correct correlative construction: “Je genauer die Daten geprüft werden, ___ lassen sich Fehlinterpretationen vermeiden.”',['desto eher','umso dass','sofern','als ob'],0,'A correlação padrão é “je…, desto/umso…”.'],
    ['C2','Vocabulary','In context, “Er machte sich die Einwände zu eigen” means he…',['rejeitou as objeções','adotou as objeções como suas','anotou as objeções','respondeu às objeções com humor'],1,'“Sich etwas zu eigen machen” é incorporar/adotar algo.'],
    ['C2','Reading','“Der Kommentar gibt sich versöhnlich, legt aber durch die Auswahl seiner Beispiele nahe, dass die Gegenseite kaum ernst zu nehmen sei.” O efeito do comentário é…',['conciliar de fato as posições','parecer conciliador enquanto desqualifica o outro lado','evitar qualquer avaliação','apoiar explicitamente a oposição'],1,'A seleção dos exemplos mina a aparência conciliatória.'],
    ['C2','Grammar','Complete: “Hätte man die Warnzeichen ernster genommen, ___ sich der Schaden womöglich begrenzen lassen.”',['hätte','hat','wird','ließe'],0,'A irrealis passada usa Konjunktiv II no passado: “hätte … lassen”.'],
    ['C2','Vocabulary','“Die Formulierung ist bewusst ambivalent gehalten.” A formulação…',['é claramente unívoca','foi mantida intencionalmente com mais de uma leitura','contém um erro involuntário','é coloquial demais'],1,'“Bewusst ambivalent” indica ambiguidade deliberada.'],
  ].map((item) => q(item as QuestionSeed)),
  ru: [
    ['A1','Grammar','Complete: “Я ___ по-русски.”',['говорю','говоришь','говорит','говорим'],0,'Com “я”, a forma é “говорю”.'],
    ['A1','Vocabulary','“Сегодня холодно.” Como está o tempo?',['Está frio','Está calor','Está chovendo','Está ventando'],0,'“Холодно” significa frio.'],
    ['A1','Reading','“У Оли есть брат. Его зовут Максим.” Quem é Maxim?',['O irmão de Olia','O pai de Olia','O amigo de Olia','O professor de Olia'],0,'“Его зовут Максим” retoma “брат”.'],
    ['A1','Grammar','Complete: “Я живу ___ Москве.”',['на','в','из','к'],1,'Para morar em uma cidade, usa-se “в” + prepositivo: в Москве.'],
    ['A1','Vocabulary','“Сколько это стоит?” A pessoa quer saber…',['onde fica','quanto custa','que horas são','quem comprou'],1,'A pergunta significa “Quanto custa isso?”.'],
    ['A2','Grammar','Complete: “Вчера Анна ___ письмо.”',['пишет','писала','будет писать','пишу'],1,'“Вчера” exige passado; “Анна” é feminino: писала.'],
    ['A2','Vocabulary','“Он опоздал на встречу.” Ele…',['chegou atrasado à reunião','cancelou a reunião','marcou outra reunião','saiu da reunião cedo'],0,'“Опоздать на встречу” é atrasar-se para um encontro/reunião.'],
    ['A2','Reading','“Магазин закрыт по понедельникам, поэтому мы покупаем продукты в воскресенье.” Quando fazem as compras?',['Na segunda','No domingo','Na terça','Todos os dias'],1,'Eles compram no domingo porque a loja fecha às segundas.'],
    ['A2','Grammar','Escolha a forma correta: “Я часто ___ музыку вечером.”',['слушаю','слушать','слушает','слушал бы'],0,'Com “я” no presente, a forma é “слушаю”.'],
    ['A2','Vocabulary','“Мне нужно сдать экзамен.” A pessoa precisa…',['fazer/realizar uma prova','adiar uma prova','corrigir uma prova','estudar para outra pessoa'],0,'“Сдать экзамен” significa prestar e passar/fazer o exame conforme contexto.'],
    ['B1','Grammar','Complete: “Если бы у меня было время, я ___ к вам.”',['приходил','пришёл бы','приду','приходить'],1,'Hipótese irreal: passado perfectivo + бы, “пришёл бы”.'],
    ['B1','Vocabulary','“Несмотря на усталость, она продолжила работу.” Ela…',['parou por estar cansada','continuou apesar do cansaço','começou a trabalhar tarde','delegou o trabalho'],1,'“Несмотря на” significa apesar de.'],
    ['B1','Reading','“Илья хотел купить билет онлайн, но сайт не принимал его карту. В итоге он оплатил поездку наличными в кассе.” Por que pagou na bilheteria?',['Não havia mais bilhetes','O site não aceitava seu cartão','Ele não sabia usar a internet','A bilheteria era mais barata'],1,'A causa é explícita: o site não aceitava o cartão.'],
    ['B1','Grammar','Complete: “Она сказала, что ___ завтра.”',['придёт','приходит вчера','прийти','пришла бы'],0,'Em discurso indireto sobre o futuro, “придёт” é adequado.'],
    ['B1','Vocabulary','“Вопрос остаётся открытым.” O que isso indica?',['A questão foi resolvida','A questão continua sem solução definida','A questão foi esquecida','A questão não pode ser feita'],1,'A expressão indica que a questão permanece em aberto.'],
    ['B2','Grammar','Complete: “После того как доклад ___, участники задали вопросы.”',['закончился','закончится вчера','заканчиваться','закончат'],0,'A ação concluída antes da seguinte pede passado perfectivo: закончился.'],
    ['B2','Vocabulary','“Он не столько возражал, сколько просил уточнить формулировку.” Ele…',['rejeitou a ideia','mais pediu esclarecimento que se opôs','mudou de assunto','concordou sem ressalvas'],1,'“Не столько X, сколько Y” contrapõe e destaca Y.'],
    ['B2','Reading','“Автор признаёт практическую пользу метода, однако сомневается, что результаты можно перенести на всю популяцию.” Qual ressalva o autor faz?',['O método não tem utilidade prática','Os resultados talvez não se generalizem para toda a população','A população rejeitou o método','O estudo não apresenta resultados'],1,'A dúvida é sobre generalizar os resultados.'],
    ['B2','Grammar','Qual frase usa corretamente o instrumental de meio?',['Он добрался поездом.','Он добрался поезд.','Он добрался поезда.','Он добрался к поездом.'],0,'O instrumental “поездом” expressa o meio de transporte.'],
    ['B2','Vocabulary','“Убедительные доводы” são argumentos…',['convincentes','irrelevantes','contraditórios','emocionais'],0,'“Убедительный” significa convincente.'],
    ['C1','Grammar','Complete: “Как бы ни ___ обстоятельства, решение следовало пересмотреть.”',['сложились','сложились бы вчера','складываться','сложившиеся'],0,'A concessiva “как бы ни” combina com forma perfectiva: ни сложились.'],
    ['C1','Vocabulary','“Это утверждение носит скорее описательный, нежели оценочный характер.” A afirmação é…',['mais descritiva do que avaliativa','claramente condenatória','puramente hipotética','incoerente'],0,'“Скорее X, нежели Y” significa mais X do que Y.'],
    ['C1','Reading','“Рецензент не оспаривает достоверность источников, но указывает, что их подбор создаёт одностороннюю картину.” Qual é a crítica?',['As fontes são falsas','A seleção das fontes produz uma visão unilateral','O texto não cita fontes','As fontes são irrelevantes ao tema'],1,'A credibilidade não é contestada; a seleção é que é parcial.'],
    ['C1','Grammar','Escolha a construção correta de particípio ativo passado:',['автор, написавший статью','автор, написавшая статью','автор, написавшее статью','автор, написаны статью'],0,'“Автор” é masculino; o particípio concorda: написавший.'],
    ['C1','Vocabulary','“Он оговорился, что не располагает полными данными.” “Оговорился” aqui significa que ele…',['fez uma ressalva ao dizer que não tinha todos os dados','garantiu que tinha dados completos','retirou todos os dados','cometeu um erro de cálculo'],0,'Nesse contexto, “оговориться” introduz uma ressalva/qualificação.'],
    ['C2','Grammar','Complete: “Не будь своевременного вмешательства, последствия ___ бы куда серьёзнее.”',['оказались','окажутся','оказываются','оказаться'],0,'A construção “не будь” introduz condição contrafactual; passado + бы.'],
    ['C2','Vocabulary','“Его похвала прозвучала двусмысленно.” A fala…',['foi inequívoca e sincera','soou com duplo sentido','foi inaudível','não continha avaliação'],1,'“Двусмысленно” significa ambiguamente, com duplo sentido.'],
    ['C2','Reading','“Текст не столько опровергает прежнюю гипотезу, сколько показывает, насколько узкими были условия её применимости.” O texto…',['prova que a hipótese sempre foi falsa','restringe o alcance da hipótese, sem necessariamente refutá-la','defende que ela se aplica a todos os casos','ignora as condições da hipótese'],1,'A ênfase está nos limites de aplicação, não numa refutação total.'],
    ['C2','Grammar','Qual frase expressa corretamente concessão formal?',['Как ни убедительны были доводы, решение уже приняли.','Как убедительны доводы были, решение уже приняли.','Как ни доводы убедительны, решение уже приняли.','Как бы доводы убедили, решение уже приняли.'],0,'“Как ни + adjetivo/verbo” expressa concessão: por mais convincentes que fossem…'],
    ['C2','Vocabulary','“Он отнёсся к обещанию скептически, не исключая, однако, что оно будет выполнено.” Ele…',['considerou impossível que cumprissem a promessa','duvidou, mas não descartou seu cumprimento','aceitou sem reservas','não ouviu a promessa'],1,'“Не исключая” mostra que, apesar do ceticismo, não descarta a possibilidade.'],
  ].map((item) => q(item as QuestionSeed)),
  ja: [
    ['A1','Grammar','Complete: “わたし ___ 学生です。”',['を','は','に','で'],1,'“は” marca o tópico da frase; nessa posição, lê-se “wa”.'],
    ['A1','Vocabulary','“水をください。” O que a pessoa pede?',['Água','Chá','Comida','A conta'],0,'“水” significa água; “ください” é por favor/dê-me.'],
    ['A1','Reading','“田中さんは毎朝七時に起きます。” A que horas Tanaka acorda?',['Às seis','Às sete','Às oito','À noite'],1,'“七時” significa sete horas.'],
    ['A1','Grammar','Escolha a partícula: “学校 ___ 行きます。”',['を','に','が','の'],1,'“に” marca o destino com “行きます”.'],
    ['A1','Vocabulary','“これはわたしの本です。” De quem é o livro?',['Do professor','Da pessoa que fala','Do amigo','Não é de ninguém'],1,'“わたしの” significa meu/minha.'],
    ['A2','Grammar','Complete: “きのう映画を ___。”',['見ます','見ました','見ません','見たいです'],1,'“きのう” situa a ação no passado; forma polida: 見ました.'],
    ['A2','Vocabulary','“駅まで歩いて十分です。” Quanto tempo leva até a estação?',['Cinco minutos','Dez minutos','Quinze minutos','Uma hora'],1,'“十分” aqui é dez minutos.'],
    ['A2','Reading','“雨が降っていたので、傘を持って出かけました。” Por que a pessoa levou um guarda-chuva?',['Porque ia viajar','Porque estava chovendo','Porque esqueceu a bolsa','Porque comprou um guarda-chuva'],1,'“ので” explica a causa: estava chovendo.'],
    ['A2','Grammar','Complete: “ここで写真を ___もいいですか。”',['撮って','撮る','撮り','撮った'],0,'Permissão: forma て + もいいです; 撮ってもいいですか.'],
    ['A2','Vocabulary','“この店は前より安くなりました。” A loja…',['ficou mais barata do que antes','fechou mais cedo','ficou mais longe','está mais cheia'],0,'“前より安くなった” significa ficou mais barata que antes.'],
    ['B1','Grammar','Complete: “日本に来てから、納豆が食べられる ___。”',['ようになりました','ことにしました','ためでした','ところです'],0,'“ようになる” expressa mudança de capacidade/hábito: passou a conseguir comer.'],
    ['B1','Vocabulary','“彼は会議に間に合わなかった。” Ele…',['chegou a tempo à reunião','não conseguiu chegar a tempo à reunião','cancelou a reunião','esqueceu a reunião'],1,'“間に合わない” significa não chegar a tempo.'],
    ['B1','Reading','“美咲は新しい仕事に慣れるまで大変だったが、同僚に相談してから少しずつ自信がついた。” O que ajudou Misaki a ganhar confiança?',['Trocar de emprego','Conversar com colegas','Trabalhar menos horas','Fazer um curso no exterior'],1,'Depois de consultar os colegas, a confiança aumentou gradualmente.'],
    ['B1','Grammar','Complete: “電車が遅れた ___、授業に間に合いませんでした。”',['おかげで','せいで','ように','ところで'],1,'“せいで” indica causa negativa: por causa do atraso, perdeu a aula.'],
    ['B1','Vocabulary','“念のため、もう一度確認してください。” O pedido é para…',['confirmar mais uma vez por precaução','parar de verificar','avisar outra pessoa','confirmar só amanhã'],0,'“念のため” significa por precaução/para garantir.'],
    ['B2','Grammar','Complete: “この資料は、専門家 ___理解できないほど複雑だ。”',['でさえ','だけで','にして','として'],0,'“でさえ” significa até mesmo; enfatiza que até especialistas têm dificuldade.'],
    ['B2','Vocabulary','“彼の説明は的を射ている。” A explicação…',['vai direto ao ponto','é longa e confusa','não tem relação com o tema','foi improvisada'],0,'“的を射る” significa acertar o alvo/ir ao ponto central.'],
    ['B2','Reading','“計画自体に反対しているわけではないが、費用の見積もりが楽観的すぎるのではないか。” Qual é a posição?',['Rejeita totalmente o plano','Aceita o plano sem reservas','Não se opõe ao plano, mas questiona a estimativa de custos','Não entende o plano'],2,'“反対しているわけではないが” suaviza a posição e apresenta uma ressalva.'],
    ['B2','Grammar','Choose the natural completion: “説明を聞いて、誤解していた ___気づいた。”',['ことに','ものを','ために','ところで'],0,'“〜ことに気づく” significa perceber que…'],
    ['B2','Vocabulary','“その発言は誤解を招きかねない。” A fala…',['pode facilmente causar mal-entendido','não pode ser ouvida','foi mal interpretada no passado','evita qualquer dúvida'],0,'“〜かねない” indica possibilidade indesejada.'],
    ['C1','Grammar','Complete: “制度を見直す ___、利用者の意見を幅広く聞く必要がある。”',['にあたって','にかけて','に限って','に沿って'],0,'“〜にあたって” significa ao empreender/por ocasião de uma ação.'],
    ['C1','Vocabulary','“彼女は批判をかわすどころか、論点を正面から受け止めた。” Ela…',['evitou a crítica','encarou o ponto central diretamente','mudou o assunto','repetiu a crítica'],1,'“どころか” contrasta com a expectativa; em vez de evitar, encarou.'],
    ['C1','Reading','“著者は数値の正確さを疑ってはいない。ただし、その数値だけで政策の成否を判断するのは早計だと述べている。” Qual é a ressalva?',['Os números são falsos','Os números são corretos, mas insuficientes sozinhos para julgar a política','A política já fracassou','O autor não analisou os números'],1,'A precisão não é contestada; questiona-se usá-los como único critério.'],
    ['C1','Grammar','Complete: “彼は事情を知っていた ___、あえて何も言わなかった。”',['にもかかわらず','にすぎず','にあたって','に応じて'],0,'“にもかかわらず” significa apesar de.'],
    ['C1','Vocabulary','“議論は平行線をたどった。” O que ocorreu?',['Os lados chegaram a um acordo','Os lados mantiveram posições sem convergir','A discussão foi interrompida por falta de tempo','O assunto mudou completamente'],1,'“平行線をたどる” descreve posições que não se aproximam.'],
    ['C2','Grammar','Choose the best completion: “いくら説明した ___、彼は納得しようとしなかった。”',['ところで','からには','ばかりに','だけあって'],0,'“いくら〜たところで” expressa que, por mais que se faça, o resultado não muda.'],
    ['C2','Vocabulary','“彼の沈黙は、賛同というより留保と受け取られた。” O silêncio foi entendido como…',['apoio explícito','reserva, mais do que concordância','desconhecimento do assunto','oposição definitiva'],1,'“というより” corrige a interpretação: reserva em vez de apoio.'],
    ['C2','Reading','“改革は既得権益に切り込む点で評価される一方、移行期の負担を誰が負うのかという問いを先送りにしている。” Qual crítica permanece?',['A reforma não enfrenta interesses estabelecidos','A reforma adia a questão de quem arcará com os custos da transição','A reforma já foi abandonada','A reforma não tem apoio algum'],1,'A frase elogia um aspecto, mas aponta que a distribuição dos encargos foi adiada.'],
    ['C2','Grammar','Complete: “事実関係を確かめずに結論を急ぐ ___、議論が混乱しかねない。”',['ようでは','ものなら','ばかりか','にしては'],0,'“〜ようでは” apresenta uma condição criticável e sua consequência provável.'],
    ['C2','Vocabulary','“その評価は、功績を認めつつも、手放しで称賛するものではない。” A avaliação…',['elogia sem qualquer ressalva','reconhece méritos, mas não faz elogio irrestrito','nega todos os méritos','evita falar dos resultados'],1,'“手放しで” significa sem reservas; “ではない” nega esse elogio irrestrito.'],
  ].map((item) => q(item as QuestionSeed)),
}

export function createPlacementSession(languageCode: string): PlacementQuestion[] {
  const bank = placementQuestionBank[languageCode] || []
  const byLevel = (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).flatMap((level) => {
    const candidates = bank.filter((item) => item.level === level)
    // Fisher–Yates sampling: select four of five items for every CEFR band.
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[candidates[i], candidates[j]] = [candidates[j], candidates[i]]
    }
    return candidates.slice(0, 4)
  })
  const positions = Array.from({ length: byLevel.length }, (_, index) => index % 4)
  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[positions[i], positions[j]] = [positions[j], positions[i]]
  }
  return byLevel.map((item, index) => {
    const options = item.options.filter((option) => option !== item.answer)
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[options[i], options[j]] = [options[j], options[i]]
    }
    options.splice(positions[index], 0, item.answer)
    return { ...item, options }
  })
}
