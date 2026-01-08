import { useLogout } from '@/lib/hooks/mutations/useAuthMutations'

export function Header() {
  const { mutate: logout, isPending } = useLogout()

  const handleLogout = () => {
    logout()
  }

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-50">
      <h1 className="text-lg font-medium text-gray-900">SubmiSoon</h1>

      <button
        onClick={handleLogout}
        disabled={isPending}
        className="text-sm text-gray-700 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? 'Logging out...' : 'Log Out'}
      </button>
    </header>
  )
}
