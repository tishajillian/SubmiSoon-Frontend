export interface User {
  id?: string
  email: string
  name: string
  role: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  accessToken: string 
  refreshToken?: string   
  expiresAt: string   
  success?: boolean   
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}
