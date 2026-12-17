import { demoLessonIds, questions, type Question } from './content'
import type { CefrLevel } from './placementContent'
import { practiceQuestionBank } from './practiceContent'

export type LearningTrack = 'beginner' | 'intermediate' | 'advanced'
export type LearningStage = { level: CefrLevel; track: LearningTrack; title: string }

export const learningStages: LearningStage[] = [
  { level: 'A1', track: 'beginner', title: 'Fundamentos' },
  { level: 'A2', track: 'beginner', title: 'Cotidiano' },
  { level: 'B1', track: 'intermediate', title: 'Comunicação independente' },
  { level: 'B2', track: 'intermediate', title: 'Mais confiança e nuance' },
  { level: 'C1', track: 'advanced', title: 'Uso flexível' },
  { level: 'C2', track: 'advanced', title: 'Domínio amplo' },
]

export const trackStartLevel: Record<LearningTrack, CefrLevel> = {
  beginner: 'A1',
  intermediate: 'B1',
  advanced: 'C1',
}

export const learningStageId = (languageCode: string, level: CefrLevel) =>
  level === 'A1' ? demoLessonIds[languageCode] : `practice:${languageCode}:${level}`

export function nextLearningStage(languageCode: string, completedIds: string[], track: LearningTrack): LearningStage {
  const startIndex = learningStages.findIndex((stage) => stage.level === trackStartLevel[track])
  return learningStages.slice(startIndex).find((stage) => !completedIds.includes(learningStageId(languageCode, stage.level))) || learningStages[startIndex]
}

export function createPracticeSession(languageCode: string, level: CefrLevel): Question[] {
  const bank = level === 'A1'
    ? (questions[languageCode] || [])
    : (practiceQuestionBank[languageCode]?.[level] || [])
  const items = [...bank]
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  const answerOffset = Math.floor(Math.random() * 4)
  return items.map((item, index) => {
    const distractors = item.options.filter((option) => option !== item.answer)
    for (let i = distractors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[distractors[i], distractors[j]] = [distractors[j], distractors[i]]
    }
    const options = [...distractors]
    const answerIndex = (answerOffset + index) % (distractors.length + 1)
    options.splice(answerIndex, 0, item.answer)
    return { ...item, options }
  })
}

export function completedStageIds(languageCode: string) {
  return learningStages.map(({ level }) => learningStageId(languageCode, level))
}
