import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { LanguageProvider } from './contexts/LanguageContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import HealthRecords from './pages/HealthRecords'
import UploadHealthRecord from './pages/UploadHealthRecord'
import Alerts from './pages/Alerts'
import Profile from './pages/Profile'
import HeartDiseaseDetection from './pages/HeartDiseaseDetection'
import MLModels from './pages/MLModels'

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-dark-900">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            
            {/* Protected Routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="health-records" element={<HealthRecords />} />
              <Route path="upload-health-record" element={<UploadHealthRecord />} />
              <Route path="alerts" element={<Alerts />} />
              <Route path="profile" element={<Profile />} />
              <Route path="ml-models" element={<MLModels />} />
              <Route path="heart-disease-detection" element={<HeartDiseaseDetection />} />
            </Route>
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </LanguageProvider>
    </AuthProvider>
  )
}

export default App