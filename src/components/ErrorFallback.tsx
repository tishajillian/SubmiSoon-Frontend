import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

interface ErrorFallbackProps {
  error: Error | null
  resetError?: () => void
}

export function ErrorFallback({ error, resetError }: ErrorFallbackProps) {
  const handleReload = () => {
    if (resetError) {
      resetError()
    }
    window.location.reload()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary px-4">
      <div className="w-full max-w-md">

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 flex flex-col justify-center items-center gap-2">

          <div className="flex flex-col gap-0 items-center">
            <div className="flex flex-col gap-2 items-center">
              <AlertTriangle className="w-12 h-12 text-red-600" />
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                We encountered an unexpected error
              </h2>
            </div>

            <p className="text-sm text-gray-600 mb-4 text-center">
              Don't worry, our team has been notified and we're working on fixing this issue.
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded">
              <p className="text-xs font-mono text-red-800 break-all">
                {error.message}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3 mt-6 w-full">
            <Button
              onClick={handleReload}
              className="w-full bg-accent hover:bg-accent/90 text-white font-semibold"
            >
              Reload Page
            </Button>
            <Button
              onClick={() => (window.location.href = '/login')}
              variant="outline"
              className="w-full text-black bg-slate-50 hover:text-black hover:bg-slate-100"
            >
              Back to Login
            </Button>
          </div>
        </div>

        <p className="text-center text-white/70 text-sm">
          If the problem persists, please contact support.
          <br />
          <b>support@sunib.ac.id</b>
        </p>
      </div>
    </div>
  )
}
