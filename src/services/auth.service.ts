import { apiClient } from '@/api/client'
import type { LoginRequest, LoginResponse } from '@/lib/types/auth.types'
import type { AxiosError } from 'axios'

export const login = async (credentials: LoginRequest): Promise<LoginResponse> => {
  try {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials)
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<{ message?: string }>
    
    if (axiosError.code === 'ECONNREFUSED' || axiosError.code === 'ERR_NETWORK') {
      throw new Error('Cannot connect to server. Please ensure backend is running at ' + import.meta.env.VITE_API_BASE_URL)
    }
    
    if (axiosError.response?.status === 401) {
      throw new Error('Invalid email or password')
    }
    
    if (axiosError.response?.status === 500) {
      throw new Error('Server error. Please try again later')
    }
    
    const errorMessage = axiosError.response?.data?.message || 'Login failed. Please try again'
    throw new Error(errorMessage)
  }
}

export const logout = async (): Promise<void> => {
  await apiClient.post('/auth/logout')
  return Promise.resolve()
}

export const authService = {
  login,
  logout,
}
