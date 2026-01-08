import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { IncompleteAssessmentListItem, CompletedAssessmentListItem } from '@/lib/types/assessment.types'
import { formatDate, formatTime, cn } from '@/lib/utils/utils'

interface AssessmentCardProps {
  assessment: IncompleteAssessmentListItem | CompletedAssessmentListItem
  onStart: (id: string) => void
  buttonText?: string
}

export function AssessmentCard({ assessment, onStart, buttonText = "Start Attempt" }: AssessmentCardProps) {
  const isCompleted = "submittedAt" in assessment

  const isExpired = !isCompleted && 'endDate' in assessment
    ? new Date(assessment.endDate) < new Date()
    : false

  return (
    <Card className={cn(
      "p-6 border border-gray-200 rounded-lg",
      isExpired && "border-l-4 border-l-red-500 opacity-90"
    )}>
      <div className="flex flex-col gap-4 justify-between h-full">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold text-gray-900">{assessment.name}</h3>
            {'score' in assessment && assessment.score !== null ? (
              <p className="bg-gray-50 border border-gray-300 px-2 py-1 rounded-sm text-primary font-bold text-sm">
                {assessment.score}/100
              </p>
            ) : 'score' in assessment && assessment.score === null ? (
              <p className="w-[92px] bg-primary border border-gray-300 px-2 py-1 rounded-sm text-gray-50 font-semibold text-sm">
                In Review
              </p>
            ) : null}
            {isExpired && (
              <span className="text-xs font-medium px-2 py-1 bg-red-100 text-red-700 rounded-full flex-shrink-0 whitespace-nowrap">
                Deadline Passed
              </span>
            )}
          </div>

          <p className="text-sm text-gray-600">
            {assessment.class} - {assessment.lecturerName}
          </p>

          {isCompleted ? (
            <div className="space-y-2">
              <p className="text-xs text-gray-500">
                Submitted: {formatDate(assessment.submittedAt)} at {formatTime(assessment.submittedAt)}
              </p>

            </div>
          ) : (
            <p className={cn(
              "text-xs",
              isExpired ? "text-red-600 font-medium" : "text-gray-500"
            )}>
              {formatDate(assessment.startDate)} - {formatDate(assessment.endDate)}, {formatTime(assessment.endDate)} (GMT+7)
            </p>
          )}
        </div>

        <Button
          onClick={() => !isExpired && onStart(assessment.id)}
          disabled={isExpired}
          title={isExpired ? "This assessment deadline has passed and can no longer be started" : undefined}
          className={cn(
            "w-full font-medium",
            isExpired
              ? "bg-gray-400 hover:bg-gray-400 cursor-not-allowed text-gray-700"
              : "bg-accent hover:bg-accent/80 text-white"
          )}
        >
          {isExpired ? "Deadline Passed" : buttonText}
        </Button>
      </div>
    </Card>
  )
}
