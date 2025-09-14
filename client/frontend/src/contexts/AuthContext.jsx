import React, { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check for existing session/token
    const token = localStorage.getItem('authToken')
    const userData = localStorage.getItem('userData')
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('authToken')
        localStorage.removeItem('userData')
      }
    }
    
    setLoading(false)
  }, [])

  const login = async (phoneNumber, otp) => {
    try {
      // TODO: Replace with actual API call
      // const response = await authService.verifyOTP(phoneNumber, otp)
      
      // Mock response for development
      const mockUser = {
        id: '1',
        phoneNumber,
        name: 'Migrant Worker',
        role: 'worker',
        createdAt: new Date().toISOString()
      }
      
      const mockToken = 'mock-jwt-token'
      
      localStorage.setItem('authToken', mockToken)
      localStorage.setItem('userData', JSON.stringify(mockUser))
      
      setUser(mockUser)
      setIsAuthenticated(true)
      
      toast.success('Login successful!')
      return { success: true, user: mockUser }
    } catch (error) {
      toast.error('Login failed. Please try again.')
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userData')
    setUser(null)
    setIsAuthenticated(false)
    toast.success('Logged out successfully')
  }

  const sendOTP = async (phoneNumber) => {
    try {
      // TODO: Replace with actual API call
      // const response = await authService.sendOTP(phoneNumber)
      
      // Mock response for development
      toast.success(`OTP sent to ${phoneNumber}`)
      return { success: true }
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.')
      return { success: false, error: error.message }
    }
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    sendOTP
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
