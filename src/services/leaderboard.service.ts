import { apiClient } from '@/api/client'
import type { LeaderboardResponse, LeaderboardQueryParams } from '@/lib/types/leaderboard.types'

export const getLeaderboard = async (params: LeaderboardQueryParams = {}): Promise<LeaderboardResponse> => {
  const response = await apiClient.get<LeaderboardResponse>('/leaderboard', { params })
  return response.data
}

export const leaderboardService = {
  getLeaderboard,
}
