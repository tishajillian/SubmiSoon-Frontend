import type { Answer } from '@/lib/types/assessment.types'
import { isFileObject } from './fileValidation'

export function buildAssessmentFormData(
  answers: Record<string, Answer>
): FormData {
  const formData = new FormData()

  const answerArray = Object.values(answers)
  let validAnswerIndex = 0 // Track index only for valid answers

  answerArray.forEach((answer) => {
    let hasValidAnswer = false

    if (answer.answer_text !== undefined && answer.answer_text !== null && answer.answer_text !== '') {
      formData.append(`answers[${validAnswerIndex}].question_id`, answer.question_id.toString())
      formData.append(`answers[${validAnswerIndex}].answer_type`, "essay")
      formData.append(`answers[${validAnswerIndex}].text`, answer.answer_text.toString())
      hasValidAnswer = true
    }
    else if (answer.selected_option_id !== undefined && answer.selected_option_id !== null) {
      formData.append(`answers[${validAnswerIndex}].question_id`, answer.question_id.toString())
      formData.append(`answers[${validAnswerIndex}].answer_type`, "mcq")
      formData.append(`answers[${validAnswerIndex}].option_id`, answer.selected_option_id.toString())
      hasValidAnswer = true
    }
    else if (answer.uploaded_file !== undefined && answer.uploaded_file !== null) {
      // Only send if it's a NEW file upload (File object)
      // Existing files (with fileId) are omitted - they remain unchanged on the server
      // This follows API contract line 458: "Previous draft answers not included in the request remain unchanged"
      if (isFileObject(answer.uploaded_file)) {
        formData.append(`answers[${validAnswerIndex}].question_id`, answer.question_id.toString())
        formData.append(`answers[${validAnswerIndex}].answer_type`, "file")
        formData.append(`answers[${validAnswerIndex}].file`, answer.uploaded_file)
        hasValidAnswer = true
      }
      // If it's an existing file (has fileId), skip it entirely
      // The backend will keep the existing file since we're not sending anything for this question
    }

    // Only increment index if we added a valid answer
    if (hasValidAnswer) {
      validAnswerIndex++
    }
  })

  return formData;
}

export function debugFormData(formData: FormData): void {
  console.log('=== FormData Debug ===')
  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      console.log(`${key}:`, `[File: ${value.name}, Size: ${value.size}, Type: ${value.type}]`)
    } else {
      console.log(`${key}:`, value)
    }
  }
  console.log('=== End FormData ===')
}
