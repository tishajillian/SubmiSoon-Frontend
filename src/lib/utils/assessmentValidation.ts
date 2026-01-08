import type { ApiQuestion, Answer } from '@/lib/types/assessment.types'

export interface AssessmentCompletionResult {
  allAnswered: boolean
  unansweredQuestions: number[]
  totalQuestions: number
  answeredQuestions: number
}

export function validateAssessmentCompletion(
  questions: ApiQuestion[],
  answers: Record<string, Answer>
): AssessmentCompletionResult {
  const unansweredQuestions: number[] = []

  for (const question of questions) {
    const answer = answers[question.id.toString()]

    const isAnswered = isQuestionAnswered(question, answer)

    if (!isAnswered) {
      unansweredQuestions.push(question.id)
    }
  }

  return {
    allAnswered: unansweredQuestions.length === 0,
    unansweredQuestions,
    totalQuestions: questions.length,
    answeredQuestions: questions.length - unansweredQuestions.length
  }
}

function isQuestionAnswered(question: ApiQuestion, answer?: Answer): boolean {
  if (!answer) return false

  switch (question.answerType) {
    case 'essay':
      return !!answer.answer_text && answer.answer_text.trim().length > 0

    case 'mcq':
      return !!answer.selected_option_id

    case 'file':
      return !!answer.uploaded_file

    default:
      return false
  }
}

export function getCompletionPercentage(result: AssessmentCompletionResult): number {
  if (result.totalQuestions === 0) return 0
  return Math.round((result.answeredQuestions / result.totalQuestions) * 100)
}
