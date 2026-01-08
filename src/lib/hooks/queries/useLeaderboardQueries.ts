import { useQuery } from '@tanstack/react-query'
import { leaderboardService } from '@/services/leaderboard.service'
import type { LeaderboardQueryParams } from '@/lib/types/leaderboard.types'

export function useLeaderboard(params?: LeaderboardQueryParams) {
  return useQuery({
    queryKey: ['leaderboard', params],
    queryFn: () => leaderboardService.getLeaderboard(params),
  })
}
