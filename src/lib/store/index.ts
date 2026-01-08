import { configureStore } from '@reduxjs/toolkit'
import authReducer from '@/lib/store/auth/authSlice'
import assessmentReducer from '@/lib/store/assessment/assessmentSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    assessment: assessmentReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
