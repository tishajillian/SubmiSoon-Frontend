export interface LeaderboardEntry {
  name: string
  totalAssessmentsDone: number
  totalAssessmentsRemaining: number
}

export interface PagingInfo {
  page: number
  size: number
  totalItem: number
  totalPage: number
}

export interface LeaderboardResponse {
  data: LeaderboardEntry[]
  paging: PagingInfo
  success: boolean
}

export interface LeaderboardQueryParams {
  page?: number
  size?: number
  sort_by?: 'name' | 'assessment'
  sort_order?: 'asc' | 'desc'
}
