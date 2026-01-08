import { toast } from 'sonner'
import { AxiosError } from 'axios'

export function logError(error: unknown, context?: string) {
  const errorDetails = {
    message: error instanceof Error ? error.message : 'Unknown error',
    status: (error as AxiosError)?.response?.status,
    data: (error as AxiosError)?.response?.data,
    context,
  }
  
  console.error('[Error Handler]', errorDetails)
}

export function handleQueryError(error: unknown) {
  const axiosError = error as AxiosError<{ message?: string }>
  const status = axiosError?.response?.status
  const serverMessage = axiosError?.response?.data?.message
  const errorMessage = serverMessage || axiosError?.message || 'An error occurred'
  
  // 401 Unauthorized - don't show toast (axios interceptor handles redirect)
  if (status === 401) {
    logError(error, '401 - Redirecting to login')
    return
  }
  
  // 403 Forbidden
  if (status === 403) {
    toast.error('You do not have permission to perform this action')
    return
  }
  
  // 404 Not Found
  if (status === 404) {
    toast.error('Resource not found')
    return
  }
  
  // 400 Bad Request - show server validation message
  if (status === 400) {
    toast.error(errorMessage)
    return
  }
  
  // 500+ Server Errors
  if (status && status >= 500) {
    toast.error('Server error - please try again later')
    return
  }
  
  // Network Error (no response)
  if (axiosError?.code === 'ERR_NETWORK') {
    toast.error('Network error - check your connection')
    return
  }
  
  // Timeout
  if (axiosError?.code === 'ECONNABORTED') {
    toast.error('Request timeout - please try again')
    return
  }
  
  // Default fallback
  toast.error(errorMessage)
}

export function handleMutationError(error: unknown, operation: string) {
  logError(error, `Mutation: ${operation}`)
  
  const axiosError = error as AxiosError<{ message?: string }>
  const status = axiosError?.response?.status
  const serverMessage = axiosError?.response?.data?.message
  
  // Special handling for file upload errors
  if (operation === 'saveDraft' && status === 400) {
    if (serverMessage?.includes('file')) {
      toast.error('File upload failed - check file type and size')
      return
    }
  }
  
  // Fall back to generic handler
  handleQueryError(error)
}