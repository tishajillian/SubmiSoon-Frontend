import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthState, User } from '@/lib/types/auth.types'
import { hasValidToken } from '@/lib/auth/tokenManager'
import { getStoredUser } from '@/lib/auth/userManager'

const hasToken = hasValidToken()
const user = getStoredUser()

const initialState: AuthState = {
  user,
  isAuthenticated: hasToken,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
    clearUser: (state) => {
      state.user = null
      state.isAuthenticated = false
    },
  },
})

export const { setUser, clearUser } = authSlice.actions
export default authSlice.reducer
