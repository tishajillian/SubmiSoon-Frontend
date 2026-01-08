import type { ColumnDef } from '@tanstack/react-table'
import type { LeaderboardEntry } from '@/lib/types/leaderboard.types'
import { Button } from '@/components/ui/button'
import { ArrowUp, ArrowDown, ChevronsUpDown } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'

type ColumnHeaderType = {
  title: string
  sortKey: string
}

const ColumnHeader = ({
  title,
  sortKey,
}: ColumnHeaderType) => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const sortBy = searchParams.get('sort_by')
  const sortOrder = searchParams.get('sort_order')

  const isSorted = sortBy === sortKey
  const sortState = isSorted ? sortOrder : false

  function renderSortIcon(sortState: string | boolean | null) {
    switch (sortState) {
      case 'desc':
        return <ArrowDown size={12} />
      case 'asc':
        return <ArrowUp size={12} />
      default:
        return <ChevronsUpDown size={12} />
    }
  }

  function handleSorting() {
    const newParams = new URLSearchParams(searchParams)

    if (!isSorted) {
      newParams.set('sort_by', sortKey)
      newParams.set('sort_order', 'asc')
    } else if (sortOrder === 'asc') {
      newParams.set('sort_order', 'desc')
    } else {
      newParams.delete('sort_by')
      newParams.delete('sort_order')
    }

    newParams.set('page', '1')

    navigate(`?${newParams.toString()}`, { replace: true })
  }

  return (
    <Button
      variant="ghost"
      onClick={handleSorting}
      className="py-2 px-0 bg-transparent hover:bg-transparent text-slate-800 hover:text-slate-800 h-auto has-[>svg]:px-0 m-0 tracking-wider text-[10px] uppercase text-left leading-none"
    >
      <span>{title}</span>
      {renderSortIcon(sortState)}
    </Button>
  )
}

export const leaderboardColumns: ColumnDef<LeaderboardEntry>[] = [
  {
    accessorKey: 'name',
    header: () => <ColumnHeader title="Name" sortKey="name" />,
    cell: ({ row }) => {
      const value = row.getValue('name') as string
      const displayValue = value?.trim() || '--'
      return <div className="font-medium text-slate-900">{displayValue}</div>
    },
  },
  {
    id: 'total_assessment',
    accessorFn: (row) => row.totalAssessmentsDone,
    header: () => (
      <ColumnHeader title="Total Assessment Done" sortKey="assessment" />
    ),
    cell: ({ row }) => {
      const done = Number(row.original.totalAssessmentsDone)
      const remaining = Number(row.original.totalAssessmentsRemaining)
      const total = done + remaining

      if (total === 0) {
        return <span className="text-slate-400 text-sm">--</span>
      }

      const percentage = ((done / total) * 100).toFixed(0)
      const isComplete = done === total

      return (
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium text-slate-900">
            {done} / {total}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  isComplete
                    ? 'bg-green-500'
                    : done > 0
                      ? 'bg-blue-500'
                      : 'bg-slate-300'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="text-xs text-slate-500">{percentage}%</span>
          </div>
        </div>
      )
    },
  },
]
