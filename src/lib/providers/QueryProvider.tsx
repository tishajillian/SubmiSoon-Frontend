import { QueryClient, QueryClientProvider, QueryCache, MutationCache } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import { handleQueryError, logError } from '@/lib/utils/errorHandler'
import type { ReactNode } from 'react'

interface QueryProviderProps {
  children: ReactNode
}

export function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,        // 5 minutes
            gcTime: 10 * 60 * 1000,          // 10 minutes
            refetchOnWindowFocus: false,
            retry: (failureCount, error) => {
              // Don't retry on client errors (4xx)
              const axiosError = error as any
              const status = axiosError?.response?.status
              if (status >= 400 && status < 500) return false
              
              // Retry once for server errors and network issues
              return failureCount < 1
            },
          },
          mutations: {
            retry: 0,  // Never retry mutations
          },
        },
        queryCache: new QueryCache({
          onError: (error, query) => {
            // Log all query errors
            logError(error, `Query: ${query.queryKey.join(' > ')}`)
            
            // Only show toast if no cached data exists
            if (query.state.data === undefined) {
              handleQueryError(error)
            }
          },
        }),
        mutationCache: new MutationCache({
          onError: (error) => {
            // Log mutation errors
            logError(error, 'Mutation')
            
            // Delegate to error handler (which decides whether to show toast)
            handleQueryError(error)
          },
        }),
      })
  )
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {import.meta.env.DEV && (
        <ReactQueryDevtools 
          initialIsOpen={false}
          position='bottom'
        />
      )}
    </QueryClientProvider>
  )
}