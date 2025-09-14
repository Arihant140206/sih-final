import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'
const ML_API_URL = import.meta.env.VITE_ML_API_URL || 'http://localhost:5001'

// Create axios instances
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

const mlClient = axios.create({
  baseURL: ML_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      localStorage.removeItem('userData')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth Services
export const authService = {
  // Send OTP to phone number
  // Expected API: POST /auth/otp
  // Request: { phoneNumber: string }
  // Response: { success: boolean, message: string }
  sendOTP: async (phoneNumber) => {
    try {
      const response = await apiClient.post('/auth/otp', { phoneNumber })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to send OTP')
    }
  },

  // Verify OTP and login
  // Expected API: POST /auth/verify
  // Request: { phoneNumber: string, otp: string }
  // Response: { success: boolean, token: string, user: object }
  verifyOTP: async (phoneNumber, otp) => {
    try {
      const response = await apiClient.post('/auth/verify', { phoneNumber, otp })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to verify OTP')
    }
  },

  // Verify JWT token
  // Expected API: GET /auth/verify-token
  // Response: { valid: boolean, user: object }
  verifyToken: async () => {
    try {
      const response = await apiClient.get('/auth/verify-token')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Token verification failed')
    }
  }
}

// User Services
export const userService = {
  // Get user profile
  // Expected API: GET /user/:id
  // Response: { id: string, name: string, phoneNumber: string, email?: string, address?: string }
  getProfile: async (userId) => {
    try {
      const response = await apiClient.get(`/user/${userId}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch profile')
    }
  },

  // Update user profile
  // Expected API: PUT /user/:id
  // Request: { name: string, email?: string, address?: string, emergencyContact?: string }
  // Response: { success: boolean, user: object }
  updateProfile: async (userId, profileData) => {
    try {
      const response = await apiClient.put(`/user/${userId}`, profileData)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update profile')
    }
  }
}

// Health Records Services
export const healthService = {
  // Upload health record with prescription OCR
  // Expected API: POST /health/upload
  // Request: FormData with file and metadata
  // Response: { success: boolean, record: object, ocrData?: object }
  uploadHealthRecord: async (formData) => {
    try {
      const response = await apiClient.post('/health/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to upload health record')
    }
  },

  // Get health records for user
  // Expected API: GET /health/:userId
  // Response: { records: array }
  getHealthRecords: async (userId) => {
    try {
      const response = await apiClient.get(`/health/${userId}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch health records')
    }
  }
}

// Alert Services
export const alertService = {
  // Get alerts for user
  // Expected API: GET /alert/list
  // Response: { alerts: array }
  getAlerts: async () => {
    try {
      const response = await apiClient.get('/alert/list')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch alerts')
    }
  },

  // Send SMS alert
  // Expected API: POST /alert/sms
  // Request: { phoneNumber: string, message: string }
  // Response: { success: boolean, messageId: string }
  sendSMSAlert: async (phoneNumber, message) => {
    try {
      const response = await apiClient.post('/alert/sms', { phoneNumber, message })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to send SMS alert')
    }
  },

  // Send IVR alert
  // Expected API: POST /alert/ivr
  // Request: { phoneNumber: string, message: string }
  // Response: { success: boolean, callId: string }
  sendIVRAlert: async (phoneNumber, message) => {
    try {
      const response = await apiClient.post('/alert/ivr', { phoneNumber, message })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to send IVR alert')
    }
  }
}

// Dashboard Services
export const dashboardService = {
  // Get admin statistics
  // Expected API: GET /dashboard/admin-stats
  // Response: { totalUsers: number, totalRecords: number, alertsCount: number, etc. }
  getAdminStats: async () => {
    try {
      const response = await apiClient.get('/dashboard/admin-stats')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch admin stats')
    }
  },

  // Get NGO monitoring data
  // Expected API: GET /dashboard/ngo-monitoring
  // Response: { groups: array, healthTrends: array, etc. }
  getNGOMonitoring: async () => {
    try {
      const response = await apiClient.get('/dashboard/ngo-monitoring')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch NGO monitoring data')
    }
  }
}

// ML Services
export const mlService = {
  // Heart Disease Detection
  // Expected API: POST /ml/heart-disease (via backend proxy)
  // Request: { features: array of 13 health parameters }
  // Response: { prediction: number (0 or 1), probabilities: array, confidence: number }
  predictHeartDisease: async (features) => {
    try {
      const response = await apiClient.post('/ml/heart-disease', { features })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get heart disease prediction')
    }
  },

  // Direct ML API call (if needed)
  // Expected API: POST /predict (direct to Flask app)
  // Request: { features: array of 13 values }
  // Response: { prediction: number, probabilities: array }
  predictHeartDiseaseDirect: async (features) => {
    try {
      const response = await mlClient.post('/predict', { features })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get ML prediction')
    }
  }
}

// Group Services
export const groupService = {
  // Get group information
  // Expected API: GET /group/info
  // Response: { groupId: string, members: array, healthStatus: object }
  getGroupInfo: async () => {
    try {
      const response = await apiClient.get('/group/info')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch group info')
    }
  }
}

export default {
  authService,
  userService,
  healthService,
  alertService,
  dashboardService,
  mlService,
  groupService
}
