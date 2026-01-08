import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { authService } from '@/services/auth.service'
import { setUser, clearUser } from '@/lib/store/auth/authSlice'
import { setTokens, clearTokens } from '@/lib/auth/tokenManager'
import type { LoginRequest } from '@/lib/types/auth.types'
import { clearStoredUser, setStoredUser } from '@/lib/auth/userManager'

export function useLogin() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken)
      setStoredUser(data.user)
      dispatch(setUser(data.user))
      queryClient.invalidateQueries({ queryKey: ['user'] })
      toast.success('Login successful')
      navigate('/dashboard', { replace: true })
    },
  })
}

export function useLogout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      clearTokens()
      clearStoredUser()
      dispatch(clearUser())
      queryClient.clear()
      toast.success('Logged out successfully')
      navigate('/login', { replace: true })
    },
  })
}
