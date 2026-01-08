import { USER_STORAGE_KEY } from "../contants"
import type { User } from "../types/auth.types"

export const getStoredUser = (): User | null => {
  try {
    const userJson = localStorage.getItem(USER_STORAGE_KEY)
    
    if (!userJson || userJson === 'undefined' || userJson === 'null') {
      return null
    }
    
    const user = JSON.parse(userJson) as User
    
    if (!user.email || !user.role) {
      console.warn('Stored user is missing required fields')
      return null
    }
    
    return user
  } catch (error) {
    console.error('Failed to parse stored user:', error)
    return null
  }
}

export const setStoredUser = (user: User): void => {
  try {
    if (!user || !user.email || !user.role) {
      console.warn('Attempted to set invalid user:', user)
      return
    }
    
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  } catch (error) {
    console.error('Failed to store user:', error)
  }
}

export const clearStoredUser = (): void => {
  localStorage.removeItem(USER_STORAGE_KEY)
}

export const hasStoredUser = (): boolean => {
  const user = getStoredUser()
  return user !== null && !!user.id
}
