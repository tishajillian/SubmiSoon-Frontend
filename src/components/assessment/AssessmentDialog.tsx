import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { QuestionListSidebar } from './QuestionListSidebar'
import { EssayQuestion } from './questions/EssayQuestion'
import { MCQQuestion } from './questions/MCQQuestion'
import { FileUploadQuestion } from './questions/FileUploadQuestion'
import { useAssessmentDetail } from '@/lib/hooks/queries/useAssessmentQueries'
import { useSaveDraft, useSubmitAssessment } from '@/lib/hooks/mutations/useAssessmentMutations'
import { buildAssessmentFormData } from '@/lib/utils/formDataBuilder'
import type { Answer, ApiQuestion, ApiAnswer } from '@/lib/types/assessment.types'
import { Loader2 } from 'lucide-react'
import LoadingInline from '../LoadingInline'
import { formatDate } from '@/lib/utils/utils'
import { AssessmentConfirmationModal } from './AssessmentConfirmationModal'
import { validateAssessmentCompletion } from '@/lib/utils/assessmentValidation'

interface AssessmentDialogProps {
  assessmentId: string | null
  isOpen: boolean
  onClose: () => void
  readOnly?: boolean
}

export function AssessmentDialog({
  assessmentId,
  isOpen,
  onClose,
  readOnly = false
}: AssessmentDialogProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)

  // Fetch assessment data - use different endpoints based on readOnly mode
  const { data: assessmentData, isLoading, error } = useAssessmentDetail(
    isOpen ? assessmentId : null,
    readOnly
  )

  // Mutations
  const { mutateAsync: saveDraftMutation, isPending: isSavingDraft } = useSaveDraft()
  const { mutateAsync: submitMutation, isPending: isSubmitting } = useSubmitAssessment()

  // Helper function to check if API answer has any valid data
  const hasValidAnswerData = (apiAnswer: ApiAnswer): boolean => {
    return !!(
      apiAnswer.text ||
      apiAnswer.mcq ||
      apiAnswer.file
    )
  }

  // Load existing answers when assessment loads
  useEffect(() => {
    if (assessmentData?.questions) {
      const answersMap: Record<string, Answer> = {}

      assessmentData.questions.forEach((question: ApiQuestion) => {
        // Only create answer entry if the API answer exists and has valid data
        if (question.answer && hasValidAnswerData(question.answer)) {
          const answer: Answer = {
            question_id: question.id,
            last_updated: new Date().toISOString()
          }

          // Essay answer
          if (question.answer.text) {
            answer.answer_text = question.answer.text
          }

          // MCQ answer
          if (question.answer.mcq) {
            answer.selected_option_id = question.answer.mcq.optionId
            answer.selected_option_label = question.answer.mcq.label
          }

          // File answer
          if (question.answer.file) {
            answer.uploaded_file = {
              fileId: question.answer.file.fileId,
              filename: question.answer.file.filename,
              extension: question.answer.file.extension,
              size: question.answer.file.size,
              downloadUrl: question.answer.file.downloadUrl,
              previewUrl: question.answer.file.previewUrl
            }
          }

          answersMap[question.id.toString()] = answer
        }
      })

      setAnswers(answersMap)
    }
  }, [assessmentData])

  // Reset state when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setCurrentQuestionIndex(0)
      setAnswers({})
      setShowSubmitConfirm(false)
    }
  }, [isOpen])

  const onDialogClose = () => {
    if (readOnly) {
      onClose()
      return
    }

    if (answeredCount > 0) {
      setShowCancelConfirm(true)
      return
    }

    onClose()
  }

  if (!assessmentId || !isOpen) return null

  if (isLoading) {
    return (
      <Dialog open={isOpen} onOpenChange={onDialogClose}>
        <DialogContent className="max-w-6xl h-[80vh]">
          <div className="flex items-center justify-center h-full">
            <LoadingInline />
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (error) {
    const apiError = error as any
    if (apiError.response?.data?.error?.code === 'ASSESSMENT_EXPIRED') {
      const errorDetails = apiError.response.data.error
      return (
        <Dialog open={isOpen} onOpenChange={onDialogClose}>
          <DialogContent className="max-w-6xl h-[80vh]">
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-6">
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="text-xl font-semibold text-red-600">
                Assessment Deadline Passed
              </h3>
              <p className="text-gray-600 max-w-md">
                {errorDetails.message}
              </p>
              {errorDetails.details?.endDate && (
                <p className="text-sm text-gray-500">
                  Deadline: {formatDate(errorDetails.details.endDate)}
                </p>
              )}
              <Button onClick={onClose} variant="outline" className="mt-4">
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )
    }

    return (
      <Dialog open={isOpen} onOpenChange={onDialogClose}>
        <DialogContent className="max-w-6xl h-[80vh]">
          <div className="flex items-center justify-center h-full">
            <p className="text-red-500">Error loading assessment</p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (!assessmentData) {
    return (
      <Dialog open={isOpen} onOpenChange={onDialogClose}>
        <DialogContent className="max-w-6xl h-[80vh]">
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">Assessment not found</p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  const assessment = assessmentData.assessment
  const questions = assessmentData.questions
  const currentQuestion = questions[currentQuestionIndex]

  // Use validation utility for accurate answer counting
  const { answeredQuestions: answeredCount, allAnswered } = 
    validateAssessmentCompletion(questions, answers)

  const handleAnswerChange = (questionId: number, answerData: Partial<Answer>) => {
    setAnswers(prev => ({
      ...prev,
      [questionId.toString()]: {
        ...prev[questionId.toString()],
        question_id: questionId,
        ...answerData,
        last_updated: new Date().toISOString()
      }
    }))
  }

  const onEssayChange = (text: string) => {
    handleAnswerChange(currentQuestion.id, { answer_text: text })
  }

  const onMCQChange = (optionId: number, label: string) => {
    handleAnswerChange(currentQuestion.id, {
      selected_option_id: optionId,
      selected_option_label: label
    })
  }

  const onFileChange = (file: File | null) => {
    handleAnswerChange(currentQuestion.id, {
      uploaded_file: file === null ? undefined : file
    })
  }

  const handleSave = async () => {
    if (!assessmentId) return

    const formData = buildAssessmentFormData(answers)

    await saveDraftMutation({
      assessmentId,
      formData
    })

    onClose()
  }

  const handleSubmit = () => {
    setShowSubmitConfirm(true)
  }

  const handleConfirmCancel = () => {
    setShowCancelConfirm(false)
    onClose()
  }

  const handleConfirmSubmit = async () => {
    if (!assessmentId) return

    const formData = buildAssessmentFormData(answers)

    await submitMutation({
      assessmentId,
      formData
    })

    setShowSubmitConfirm(false)
    onClose()
  }

  const renderQuestion = () => {
    const answer = answers[currentQuestion.id.toString()]

    switch (currentQuestion.answerType) {
      case 'essay':
        return (
          <EssayQuestion
            question={currentQuestion}
            answer={answer?.answer_text}
            onChange={onEssayChange}
            readOnly={readOnly}
          />
        )
      case 'mcq':
        return (
          <MCQQuestion
            question={currentQuestion}
            selectedOptionId={answer?.selected_option_id}
            onChange={onMCQChange}
            readOnly={readOnly}
          />
        )
      case 'file':
        return (
          <FileUploadQuestion
            key={currentQuestion.id}
            question={currentQuestion}
            uploadedFile={answer?.uploaded_file}
            onChange={onFileChange}
            readOnly={readOnly}
          />
        )
      default:
        return <p>Unknown question type</p>
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onDialogClose}>
        <DialogContent className="max-w-6xl h-[85vh] p-0 gap-0">

          <DialogHeader className="px-6 pt-6 pb-4 border-b">
            <DialogTitle className="text-xl font-semibold">
              {assessment.title}
            </DialogTitle>
            <DialogDescription>
              Last updated: {formatDate(assessment.updatedAt)}
              {readOnly && (
                <span className="ml-2 text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                  Read Only
                </span>
              )}
              {assessment.score && (
                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Score: {assessment.score}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-1 overflow-hidden">
            <div className="w-80 overflow-y-auto border-r">
              <QuestionListSidebar
                questions={questions}
                answers={answers}
                currentQuestionIndex={currentQuestionIndex}
                onQuestionSelect={setCurrentQuestionIndex}
                readOnly={readOnly}
              />
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto">
                {renderQuestion()}
              </div>
            </div>
          </div>

          <DialogFooter className="px-6 py-4 border-t bg-gray-50">
            <div className="flex items-center justify-between w-full">
              <div className="text-sm text-gray-600">
                Question {currentQuestionIndex + 1} of {questions.length}
                {!readOnly && (
                  <span className="ml-4">
                    Answered: {answeredCount} / {questions.length}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {!readOnly && (
                  <>
                    {allAnswered ? (
                      <Button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="bg-accent hover:bg-accent/90"
                      >
                        Submit Assessment
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSave}
                        disabled={isSavingDraft}
                        variant="outline"
                      >
                        {isSavingDraft ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          'Save Draft'
                        )}
                      </Button>
                    )}
                  </>
                )}

                <Button onClick={onDialogClose} variant={readOnly ? "default" : "ghost"}>
                  {readOnly ? 'Close' : 'Cancel'}
                </Button>
              </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AssessmentConfirmationModal
        variant="submit"
        isOpen={showSubmitConfirm}
        onClose={() => setShowSubmitConfirm(false)}
        onConfirm={handleConfirmSubmit}
        totalQuestions={questions.length}
        answeredQuestions={answeredCount}
        isLoading={isSubmitting}
      />

      <AssessmentConfirmationModal
        variant="cancel"
        isOpen={showCancelConfirm}
        onClose={() => setShowCancelConfirm(false)}
        onConfirm={handleConfirmCancel}
        totalQuestions={questions.length}
        answeredQuestions={answeredCount}
      />
    </>
  )
}
