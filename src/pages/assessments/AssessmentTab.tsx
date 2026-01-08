import { useIncompleteAssessments, useCompletedAssessments } from '@/lib/hooks/queries/useAssessmentQueries'
import { AssessmentCard } from '@/components/assessment/AssessmentCard'
import LoadingInline from '@/components/LoadingInline'
import type { IncompleteAssessmentListItem, CompletedAssessmentListItem } from '@/lib/types/assessment.types'
import { PanelCardsContainer } from '@/components/panel/Panel'

type TabType = "incomplete" | "completed"

interface AssessmentListTabProps {
  type: TabType
  onAction: (assessmentId: string) => void
}

const TAB_CONFIG = {
  incomplete: {
    emptyTitle: "No incomplete assessments",
    emptyMessage: "All your assessments have been completed!",
    buttonText: "Start Attempt"
  },
  completed: {
    emptyTitle: "No completed assessments",
    emptyMessage: "Completed assessments will appear here after submission.",
    buttonText: "View Details"
  }
}

export function AssessmentListTab({ type, onAction }: AssessmentListTabProps) {

  const { data: response, isLoading, error } = type === "incomplete"
    ? useIncompleteAssessments()
    : useCompletedAssessments()

  const config = TAB_CONFIG[type]
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingInline />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 font-medium">Failed to load assessments</p>
        <p className="text-gray-500 text-sm mt-2">{(error as Error).message}</p>
      </div>
    )
  }

  const assessments: (IncompleteAssessmentListItem | CompletedAssessmentListItem)[] = 
    response?.data || []
  
  // Count expired assessments in incomplete tab
  const expiredCount = type === 'incomplete'
    ? assessments.filter(a => 'endDate' in a && new Date(a.endDate) < new Date()).length
    : 0
    
  if (assessments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 font-medium">{config.emptyTitle}</p>
        <p className="text-gray-500 text-sm mt-2">{config.emptyMessage}</p>
      </div>
    )
  }

  return (
    <>
      {expiredCount > 0 && (
        <div className="mb-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <p className="text-sm text-yellow-800">
            ⚠️ {expiredCount} assessment{expiredCount > 1 ? 's have' : ' has'} passed the deadline
          </p>
        </div>
      )}
      
      <PanelCardsContainer>
        {assessments.map((assessment) => (
          <AssessmentCard
            key={assessment.id}
            assessment={assessment}
            onStart={onAction}
            buttonText={config.buttonText}
          />
        ))}
      </PanelCardsContainer>
    </>
  )
}