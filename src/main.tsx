import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'sonner'
import App from './App.tsx'
import { store } from './lib/store'
import { QueryProvider } from './lib/providers/QueryProvider'
import ErrorBoundary from './components/ErrorBoundary'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Provider store={store}>
        <QueryProvider>
          <App />
          <Toaster
            position="top-right"
            richColors
            toastOptions={{
              className: 'toast-custom',
              classNames: {
                error: 'sonner-error-toast',    // custom css class for errors
                success: 'sonner-success-toast', // custom css class for success
              },
            }}
          />
        </QueryProvider>
      </Provider>
    </ErrorBoundary>
  </React.StrictMode>,
)