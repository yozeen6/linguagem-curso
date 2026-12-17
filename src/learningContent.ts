import { demoLessonIds, questions, type Question } from './content'
import type { CefrLevel } from './placementContent'

export type LearningTrack = 'beginner' | 'intermediate' | 'advanced'
export type LearningStage = { level: CefrLevel; track: LearningTrack; title: string; phase: 1 | 2 }
const levelData: [CefrLevel, LearningTrack, string][] = [
  ['A1','beginner','Fundamentos'], ['A2','beginner','Cotidiano'],
  ['B1','intermediate','Comunicação independente'], ['B2','intermediate','Mais confiança e nuance'],
  ['C1','advanced','Uso flexível'], ['C2','advanced','Domínio amplo'],
]
export const learningStages: LearningStage[] = levelData.flatMap(([level, track, title]) => [
  { level, track, title, phase: 1 }, { level, track, title, phase: 2 },
])
export const trackStartLevel: Record<LearningTrack, CefrLevel> = { beginner: 'A1', intermediate: 'B1', advanced: 'C1' }
export const learningStageId = (languageCode: string, level: CefrLevel, phase: 1 | 2 = 1) =>
  level === 'A1' && phase === 1 ? demoLessonIds[languageCode] : `practice:${languageCode}:${level}:${phase}`
export const learningStageKey = (languageCode: string, level: CefrLevel, phase: 1 | 2 = 1) => `${languageCode}:${level}:${phase}`

export function nextLearningStage(languageCode: string, completedIds: string[], track: LearningTrack): LearningStage {
  const startIndex = learningStages.findIndex((stage) => stage.level === trackStartLevel[track] && stage.phase === 1)
  return learningStages.slice(startIndex).find((stage) => !completedIds.includes(learningStageId(languageCode, stage.level, stage.phase))) || learningStages[startIndex]
}

export async function createPracticeSession(languageCode: string, level: CefrLevel, phase: 1 | 2 = 1): Promise<Question[]> {
  const bank = phase === 2
    ? (await import('./practicePhaseTwoContent')).practicePhaseTwoBank[languageCode]?.[level] || []
    : level === 'A1'
      ? questions[languageCode] || []
      : (await import('./practiceContent')).practiceQuestionBank[languageCode]?.[level] || []
  const items = [...bank]
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]] }
  const answerOffset = Math.floor(Math.random() * 4)
  return items.map((item, index) => {
    const distractors = item.options.filter((option) => option !== item.answer)
    for (let i = distractors.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [distractors[i], distractors[j]] = [distractors[j], distractors[i]] }
    const options = [...distractors]
    options.splice((answerOffset + index) % (distractors.length + 1), 0, item.answer)
    return { ...item, options }
  })
}
export function completedStageIds(languageCode: string) {
  return learningStages.map(({ level, phase }) => learningStageId(languageCode, level, phase))
}
