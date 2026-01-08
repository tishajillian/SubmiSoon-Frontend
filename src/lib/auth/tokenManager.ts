import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@/lib/contants'

export const getAccessToken = (): string | null => {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export const setAccessToken = (token: string): void => {
  if (token && token !== 'undefined' && token !== 'null') {
    localStorage.setItem(ACCESS_TOKEN_KEY, token)
  } else {
    console.warn('Attempted to set invalid access token:', token)
  }
}

export const setRefreshToken = (token: string): void => {
  if (token && token !== 'undefined' && token !== 'null') {
    localStorage.setItem(REFRESH_TOKEN_KEY, token)
  } else {
    console.warn('Attempted to set invalid refresh token:', token)
  }
}

export const setTokens = (accessToken: string, refreshToken?: string): void => {
  if (!accessToken || accessToken === 'undefined') {
    console.error('Cannot set tokens: accessToken is invalid', accessToken)
    return
  }
  
  setAccessToken(accessToken)
  
  if (refreshToken && refreshToken !== 'undefined') {
    setRefreshToken(refreshToken)
  }
}

export const clearTokens = (): void => {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

export const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

export const hasValidToken = (): boolean => {
  const token = getAccessToken()
  if (!token || token === 'undefined' || token === 'null') return false
  return !isTokenExpired(token)
}
