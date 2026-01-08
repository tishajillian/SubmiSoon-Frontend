import { useMutation, useQueryClient } from '@tanstack/react-query'
import assessmentService from '@/services/assessment.service'
import { toast } from 'sonner'

interface SaveDraftParams {
  assessmentId: string
  formData: FormData
}

interface SubmitAssessmentParams {
  assessmentId: string
  formData: FormData
}

export function useSaveDraft() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ assessmentId, formData }: SaveDraftParams) =>
      assessmentService.saveDraft(assessmentId, formData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['assessments', 'incomplete'] })
      queryClient.invalidateQueries({ queryKey: ['assessment', variables.assessmentId] })
      toast.success('Draft saved successfully')
    },
  })
}

export function useSubmitAssessment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ assessmentId, formData }: SubmitAssessmentParams) =>
      assessmentService.submitAssessment(assessmentId, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assessments', 'incomplete'] })
      queryClient.invalidateQueries({ queryKey: ['assessments', 'completed'] })
      toast.success('Assessment submitted successfully!')
    },
  })
}
