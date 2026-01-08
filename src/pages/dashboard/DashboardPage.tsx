import { useLeaderboard } from '@/lib/hooks/queries/useLeaderboardQueries'
import { DataTable } from '@/components/data-table/DataTable'
import { leaderboardColumns } from '@/components/leaderboard/LeaderboardTableColumn'
import { Button } from '@/components/ui/button'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { defaultPaging } from '@/lib/contants'
import { PanelContainer } from '@/components/panel/Panel'
import type { LeaderboardQueryParams } from '@/lib/types/leaderboard.types'

export default function DashboardPage() {
  const [searchParams] = useSearchParams()

  const params: LeaderboardQueryParams = {
    page: Number(searchParams.get("page")) || 1,
    size: Number(searchParams.get("size")) || 10,
    sort_by: (searchParams.get("sort_by") as "name" | "assessment") || undefined,
    sort_order: (searchParams.get("sort_order") as "asc" | "desc") || undefined,
  }
  const { data, isLoading, error } = useLeaderboard(params)
  const navigate = useNavigate()

  const handleViewAssessments = () => {
    navigate('/assessments')
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Student Leaderboard</h1>
        <p className="text-gray-600 mb-6">Track assessment completion across all students</p>
        <div className="text-center py-8">
          <p className="text-red-500 mb-4">{error.message}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    )
  }

  return (
    <PanelContainer title="Dashboard">
      <div className="mb-6">
        <h1 className="text-xl font-medium text-gray-800 mb-2">Student Leaderboard</h1>
        <p className="text-sm text-gray-800">Track assessment completion across all students</p>
      </div>

      <DataTable
        columns={leaderboardColumns}
        data={data?.data || []}
        paging={data?.paging || defaultPaging}
        isLoading={isLoading}
      />

      <div className="mt-6 flex justify-end">
        <Button
          onClick={handleViewAssessments}
          className="bg-[#FD9F4D] hover:bg-[#FD9F4D]/90 text-white"
        >
          View My Assessment
        </Button>
      </div>
    </PanelContainer>
  )
}
