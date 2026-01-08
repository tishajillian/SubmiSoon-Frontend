import { apiClient } from '@/api/client'
import type {
  AssessmentListResponse,
  AssessmentDetailResponse,
  IncompleteAssessmentListItem,
  CompletedAssessmentListItem,
} from '@/lib/types/assessment.types'

const assessmentService = {
  getIncompleteAssessments: async (params?: string): Promise<{
    data: IncompleteAssessmentListItem[]
    paging: {
      page: number
      size: number
      totalItem: number
      totalPage: number
    }
  }> => {
    const response = await apiClient.get<AssessmentListResponse>(
      '/assessments/incomplete',
      { params }
    )
    return response.data as {
      data: IncompleteAssessmentListItem[]
      paging: {
        page: number
        size: number
        totalItem: number
        totalPage: number
      }
    }
  },

  getCompletedAssessments: async (params?: string): Promise<{
    data: CompletedAssessmentListItem[]
    paging: {
      page: number
      size: number
      totalItem: number
      totalPage: number
    }
  }> => {
    const response = await apiClient.get<AssessmentListResponse>(
      '/assessments',
      { params }
    )
    return response.data as {
      data: CompletedAssessmentListItem[]
      paging: {
        page: number
        size: number
        totalItem: number
        totalPage: number
      }
    }
  },

  getAssessmentWithAnswers: async (id: string): Promise<AssessmentDetailResponse['data']> => {
    const response = await apiClient.get<AssessmentDetailResponse>(
      `/assessments/incomplete/${id}`
    )
    return response.data.data
  },

  getCompletedAssessmentDetail: async (id: string): Promise<AssessmentDetailResponse['data']> => {
    const response = await apiClient.get<AssessmentDetailResponse>(
      `/assessments/${id}`
    )
    return response.data.data
  },

  saveDraft: async (id: string, formData: FormData): Promise<void> => {
    await apiClient.put(`/assessments/incomplete/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },

  submitAssessment: async (id: string, formData: FormData): Promise<void> => {
    await apiClient.post(`/assessments/incomplete/${id}/submit`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}

export default assessmentService
