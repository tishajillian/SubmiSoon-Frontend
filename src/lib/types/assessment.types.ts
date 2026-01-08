/*
  API Response Types for Assessments
  represents structure of data received from the backend API.
*/
// ==== API: List of data =====
export interface IncompleteAssessmentListItem {
  id: string
  name: string
  class: string
  lecturerName: string
  startDate: string
  endDate: string
}

export interface CompletedAssessmentListItem {
  id: string
  name: string
  class: string
  lecturerName: string
  startDate: string
  endDate: string
  status: string
  score: number | null
  submittedAt: string
}

export interface AssessmentListResponse {
  data: IncompleteAssessmentListItem[] | CompletedAssessmentListItem[]
  paging: {
    page: number
    size: number
    totalItem: number
    totalPage: number
  }
  success: boolean
}

// ==== API: Details of data =====
export type ApiAnswerType = 'essay' | 'mcq' | 'file'

export interface ApiMCQOption {
  optionId: number
  label: string // "A", "B", "C", "D"
  text: string
}

export interface ApiAnswer {
  text: string | null
  mcq: {
    optionId: number
    label: string
  } | null
  file: {
    fileId: number
    filename: string
    extension: string
    size: number
    downloadUrl: string
    previewUrl: string
  } | null
}

export interface ApiQuestion {
  id: number
  question: string
  answerType: ApiAnswerType
  answer: ApiAnswer | null
  options?: ApiMCQOption[]
}

export interface ApiAssessmentDetail {
  id: number
  title: string
  status: 'draft' | 'on_review' | 'completed'
  updatedAt: string
  score?: number
}

export interface AssessmentDetailResponse {
  data: {
    assessment: ApiAssessmentDetail
    questions: ApiQuestion[]
  }
  success: boolean
}

/*
  AssessmentDialog rendering answers state
*/
export interface Answer {
  question_id: number
  answer_text?: string
  selected_option_id?: number
  selected_option_label?: string
  uploaded_file?: File | {
    fileId: number
    filename: string
    extension: string
    size: number
    downloadUrl?: string
    previewUrl?: string
  }
  last_updated: string
}