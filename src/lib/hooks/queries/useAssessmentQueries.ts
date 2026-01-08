import { useQuery } from '@tanstack/react-query'
import assessmentService from '@/services/assessment.service'

export function useIncompleteAssessments(params?: string) {
  return useQuery({
    queryKey: ['assessments', 'incomplete'],
    queryFn: () => assessmentService.getIncompleteAssessments(params)
  })
}

export function useCompletedAssessments(params?: string) {
  return useQuery({
    queryKey: ['assessments', 'completed'],
    queryFn: () => assessmentService.getCompletedAssessments(params)
  })
}

export function useAssessment(assessmentId: string | null) {
  return useQuery({
    queryKey: ['assessment', assessmentId, 'completed', 'detail'],
    queryFn: () => assessmentService.getCompletedAssessmentDetail(assessmentId!),
    enabled: !!assessmentId
  })
}

export function useAssessmentWithAnswers(assessmentId: string | null) {
  return useQuery({
    queryKey: ['assessment', assessmentId, 'incomplete', 'detail'],
    queryFn: () => assessmentService.getAssessmentWithAnswers(assessmentId!),
    enabled: !!assessmentId
  })
}

/**
 * Fetches assessment detail based on mode (read-only or editable)
 * - Read-only mode: Uses completed endpoint (no deadline check)
 * - Edit mode: Uses incomplete endpoint (checks deadline)
 */
export function useAssessmentDetail(
  assessmentId: string | null,
  isReadOnly: boolean
) {
  return useQuery({
    queryKey: ['assessment', assessmentId, isReadOnly ? 'completed' : 'incomplete', 'detail'],
    queryFn: () => {
      if (!assessmentId) throw new Error('Assessment ID is required')
      
      if (isReadOnly) {
        return assessmentService.getCompletedAssessmentDetail(assessmentId)
      } else {
        return assessmentService.getAssessmentWithAnswers(assessmentId)
      }
    },
    enabled: !!assessmentId,
    staleTime: 30000, // 30 seconds
  })
}
