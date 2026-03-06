import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useContext, useEffect } from 'react'
import { AuthContext, AuthProvider } from './context/AuthContext'
import { setAuthToken } from './api'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import SelectEventPage from './pages/SelectEventPage'
import MyPhotosPage from './pages/MyPhotosPage'
import UploadPhotoPage from './pages/UploadPhotoPage'

function ProtectedRoute({ children }) {
  const { token, loading } = useContext(AuthContext)
  
  if (loading) return <div>Cargando...</div>
  if (!token) return <Navigate to="/login" />
  return children
}

function AppRoutes() {
  const { token } = useContext(AuthContext)

  useEffect(() => {
    if (token) {
      setAuthToken(token)
    }
  }, [token])

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/select-event/:personId" element={<SelectEventPage />} />
      <Route
        path="/photos"
        element={
          <ProtectedRoute>
            <MyPhotosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/upload"
        element={
          <ProtectedRoute>
            <UploadPhotoPage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/photos" />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  )
}

export default App
