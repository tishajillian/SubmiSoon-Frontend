import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DashboardPage from './pages/dashboard/DashboardPage'
import AssessmentsPage from './pages/assessments/AssessmentsPage'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AppLayout } from './components/layouts/AppLayout'
import LoginPage from './pages/auth/LoginPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <AppLayout>
                <DashboardPage />
              </AppLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/assessments" 
          element={
            <ProtectedRoute>
              <AppLayout>
                <AssessmentsPage />
              </AppLayout>
            </ProtectedRoute>
          } 
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}