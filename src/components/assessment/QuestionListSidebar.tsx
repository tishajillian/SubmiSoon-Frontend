import { cn } from '@/lib/utils/utils'
import type { ApiQuestion, Answer } from '@/lib/types/assessment.types'

interface QuestionListSidebarProps {
  questions: ApiQuestion[]
  answers: Record<string, Answer>
  currentQuestionIndex: number
  onQuestionSelect: (index: number) => void
  readOnly?: boolean
}

function formatLastUpdate(timestamp?: string): string {
  if (!timestamp) return '-'
  
  const date = new Date(timestamp)
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function QuestionListSidebar({
  questions,
  answers,
  currentQuestionIndex,
  onQuestionSelect
}: QuestionListSidebarProps) {
  return (
    <div className="h-full overflow-y-auto bg-blue-50 border-r border-gray-200">

      <div className="bg-blue-600 text-white p-4">
        <h3 className="font-semibold text-lg">Question List</h3>
      </div>

      <div className="p-4 space-y-3">
        {questions.map((question, index) => {
          const answer = answers[question.id.toString()]
          const isAnswered = !!answer && (
            !!answer.answer_text?.trim() ||
            !!answer.selected_option_id ||
            !!answer.uploaded_file
          )
          const isCurrent = index === currentQuestionIndex

          return (
            <button
              key={question.id}
              onClick={() => onQuestionSelect(index)}
              className={cn(
                'w-full text-left p-3 rounded-lg border transition-colors',
                isCurrent 
                  ? 'bg-blue-100 border-blue-500' 
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0',
                  isAnswered 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-gray-300 text-gray-600'
                )}>
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  {isCurrent && (
                    <span className="inline-block px-2 py-0.5 bg-blue-600 text-white text-xs rounded mb-1">
                      Selected
                    </span>
                  )}
                  
                  <p className={cn(
                    'text-sm font-medium',
                    isAnswered ? 'text-orange-600' : 'text-gray-500'
                  )}>
                    {isAnswered ? 'Answered (Draft)' : 'Not answered yet'}
                  </p>
                  
                  <p className="text-xs text-gray-500 mt-1">
                    Last update: {formatLastUpdate(answer?.last_updated)}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
