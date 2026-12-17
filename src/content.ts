export type Language = {
  code: string
  name: string
  native: string
  flag: string
  tint: string
  description: string
}

export const languages: Language[] = [
  { code: 'en', name: 'Inglês', native: 'English', flag: '🇬🇧', tint: 'blue', description: 'Do primeiro hello à conversa fluente.' },
  { code: 'de', name: 'Alemão', native: 'Deutsch', flag: '🇩🇪', tint: 'gold', description: 'Construa seu caminho, Schritt für Schritt.' },
  { code: 'ru', name: 'Russo', native: 'Русский', flag: '🇷🇺', tint: 'rose', description: 'Descubra um novo alfabeto e uma nova cultura.' },
  { code: 'ja', name: 'Japonês', native: '日本語', flag: '🇯🇵', tint: 'pink', description: 'Aprenda hiragana, palavras e conversas reais.' },
]

export const demoLessonIds: Record<string, string> = {
  en: '00000000-0000-4000-8000-000000000301',
  de: '00000000-0000-4000-8000-000000000302',
  ru: '00000000-0000-4000-8000-000000000303',
  ja: '00000000-0000-4000-8000-000000000304',
}

export type Question = {
  skill: 'Vocabulary' | 'Grammar' | 'Reading'
  prompt: string
  options: string[]
  answer: string
  explanation: string
}

export const questions: Record<string, Question[]> = {
  en: [
    { skill: 'Vocabulary', prompt: 'Como se diz “bom dia” em inglês?', options: ['Good morning', 'Good night', 'See you'], answer: 'Good morning', explanation: '“Good morning” é usado para cumprimentar alguém pela manhã.' },
    { skill: 'Vocabulary', prompt: 'O que significa “friend”?', options: ['Amigo(a)', 'Família', 'Professor(a)'], answer: 'Amigo(a)', explanation: '“Friend” significa amigo ou amiga.' },
    { skill: 'Grammar', prompt: 'Complete: “She ___ a student.”', options: ['is', 'are', 'am'], answer: 'is', explanation: 'Com “he”, “she” e “it”, usamos “is”.' },
    { skill: 'Reading', prompt: 'Leia: “Tom lives in London.” Onde Tom mora?', options: ['London', 'Berlin', 'Tokyo'], answer: 'London', explanation: 'A frase diz que Tom mora em Londres.' },
    { skill: 'Grammar', prompt: 'Escolha a frase correta.', options: ['They are happy.', 'They is happy.', 'They am happy.'], answer: 'They are happy.', explanation: 'Com “they”, usamos “are”.' },
  ],
  de: [
    { skill: 'Vocabulary', prompt: 'O que significa “Guten Morgen”?', options: ['Bom dia', 'Boa noite', 'Até logo'], answer: 'Bom dia', explanation: '“Guten Morgen” é a saudação alemã para a manhã.' },
    { skill: 'Vocabulary', prompt: 'Como se diz “obrigado(a)” em alemão?', options: ['Danke', 'Bitte schön', 'Hallo'], answer: 'Danke', explanation: '“Danke” significa obrigado ou obrigada.' },
    { skill: 'Grammar', prompt: 'Complete: “Ich ___ Ana.”', options: ['bin', 'bist', 'ist'], answer: 'bin', explanation: 'O verbo “sein” na primeira pessoa é “ich bin”.' },
    { skill: 'Reading', prompt: 'Leia: “Paul wohnt in Berlin.” Onde Paul mora?', options: ['Berlin', 'Wien', 'Bonn'], answer: 'Berlin', explanation: '“wohnt in Berlin” significa “mora em Berlim”.' },
    { skill: 'Grammar', prompt: 'Escolha o artigo correto: “___ Haus” (a casa).', options: ['das', 'der', 'die'], answer: 'das', explanation: '“Haus” é um substantivo neutro: das Haus.' },
  ],
  ru: [
    { skill: 'Vocabulary', prompt: 'O que significa “Привет” (Privet)?', options: ['Oi', 'Obrigado', 'Tchau'], answer: 'Oi', explanation: '“Привет” é uma saudação informal: oi/olá.' },
    { skill: 'Vocabulary', prompt: 'Como se diz “obrigado” em russo?', options: ['Спасибо', 'Пожалуйста', 'Доброе утро'], answer: 'Спасибо', explanation: '“Спасибо” (spasibo) significa obrigado(a).' },
    { skill: 'Grammar', prompt: 'Complete: “Я ___ студент.” (Eu sou estudante.)', options: ['студент', 'студенты', 'студента'], answer: 'студент', explanation: '“Я студент” é uma forma básica de dizer “sou estudante” (falante masculino).' },
    { skill: 'Reading', prompt: 'Leia: “Анна живёт в Москве.” Onde Anna mora?', options: ['Moscou', 'Kazan', 'Sochi'], answer: 'Moscou', explanation: '“в Москве” significa “em Moscou”.' },
    { skill: 'Grammar', prompt: 'Qual pronome significa “nós”?', options: ['Мы', 'Вы', 'Они'], answer: 'Мы', explanation: '“Мы” significa nós; “вы” é vocês/você formal e “они” é eles/elas.' },
  ],
  ja: [
    { skill: 'Vocabulary', prompt: 'O que significa “こんにちは” (konnichiwa)?', options: ['Olá / boa tarde', 'Obrigado', 'Boa noite'], answer: 'Olá / boa tarde', explanation: '“こんにちは” é uma saudação comum durante o dia.' },
    { skill: 'Vocabulary', prompt: 'Como se diz “obrigado(a)” em japonês?', options: ['ありがとう', 'すみません', 'さようなら'], answer: 'ありがとう', explanation: '“ありがとう” (arigatou) significa obrigado(a), em contexto informal.' },
    { skill: 'Grammar', prompt: 'Complete: “まいにち、水を ___。”', options: ['飲みます', '飲みませんでした', '飲むでしょう'], answer: '飲みます', explanation: '“まいにち” indica um hábito; “飲みます” é a forma polida do presente.' },
    { skill: 'Reading', prompt: 'Leia: “たなかさんは東京に住んでいます。” Onde Tanaka mora?', options: ['Tóquio', 'Osaka', 'Kyoto'], answer: 'Tóquio', explanation: '“東京に住んでいます” significa “mora em Tóquio”.' },
    { skill: 'Grammar', prompt: 'Qual hiragana corresponde ao som “a”?', options: ['あ', 'い', 'う'], answer: 'あ', explanation: 'Na ordem básica, あ = a, い = i e う = u.' },
  ],
}

export const levels = [
  { code: 'A1', name: 'Iniciante', detail: 'Primeiras palavras e frases' },
  { code: 'A2', name: 'Básico', detail: 'Situações do cotidiano' },
  { code: 'B1', name: 'Intermediário', detail: 'Comunicação independente' },
  { code: 'B2', name: 'Intermediário avançado', detail: 'Mais confiança e nuance' },
  { code: 'C1', name: 'Avançado', detail: 'Uso flexível do idioma' },
  { code: 'C2', name: 'Proficiência', detail: 'Domínio amplo e preciso' },
]
