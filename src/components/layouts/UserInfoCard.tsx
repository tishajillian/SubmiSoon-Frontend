import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'
import { capitalizeFirstLetter } from '@/lib/utils/utils';

export function UserInfoCard() {
  const user = useSelector((state: RootState) => state.auth.user)

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900 mb-1">
        {user?.name || "--"}
      </h3>
      <p className="text-xs text-gray-500 mb-0.5">Role</p>
      <p className="text-sm text-gray-900">{capitalizeFirstLetter(user?.role || "--")}</p>
    </div>
  )
}
