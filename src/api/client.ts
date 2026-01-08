import axios from 'axios'
import { getAccessToken, clearTokens } from '@/lib/auth/tokenManager'
import { clearUser } from '@/lib/store/auth/authSlice'
// import { camelCaseResponseTransformer } from './transformers'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5002'

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// Request interceptor: Attach JWT token to all requests
apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor: Handle 401 errors and transform responses to camelCase
apiClient.interceptors.response.use(
  (response) => {
    // Transform response data to camelCase
    // response.data = camelCaseResponseTransformer(response.data)
    return response
  },
  (error) => {
    // Only redirect on 401 if NOT on login endpoint (to prevent redirect loop)
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      // Clear tokens and redirect to login
      clearTokens()
      clearUser()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
