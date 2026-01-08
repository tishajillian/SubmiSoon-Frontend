import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'
import LoginForm from './LoginForm'

export default function LoginPage() {
  const navigate = useNavigate()
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuthenticated, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary px-4 py-8">
      <div className="w-full max-w-md">

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-semibold text-gray-900">SubmiSoon</h2>
            <p className="text-sm text-gray-500 mt-2">Sign in to your account</p>
          </div>
          <LoginForm />
        </div>

      </div>
    </div>
  )
}
