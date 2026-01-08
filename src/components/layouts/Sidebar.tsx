import { NavLink } from 'react-router-dom'
import { UserInfoCard } from '@/components/layouts/UserInfoCard'
import { sidebarRoutes } from '@/lib/contants'

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-16 h-screen w-48 bg-primary flex flex-col p-5 z-40">

      <div className="mb-6">
        <UserInfoCard />
      </div>

      <nav className="flex-1 space-y-2">
        {sidebarRoutes.map((route) => (
          <NavLink
            key={route.path}
            to={route.path}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg text-sm transition-colors ${isActive
                ? 'bg-white text-gray-900 font-medium'
                : 'text-white hover:bg-white/10'
              }`
            }
          >
            {route.name}
          </NavLink>
        ))}
      </nav>

    </aside>
  )
}
