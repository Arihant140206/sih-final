// Utility functions for the Health Record Management System

// Format phone number for display
export const formatPhoneNumber = (phoneNumber) => {
  if (!phoneNumber) return ''
  const cleaned = phoneNumber.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
  }
  return phoneNumber
}

// Format date for display
export const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Format date and time for display
export const formatDateTime = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Validate phone number
export const validatePhoneNumber = (phoneNumber) => {
  const cleaned = phoneNumber.replace(/\D/g, '')
  return cleaned.length === 10
}

// Validate OTP
export const validateOTP = (otp) => {
  const cleaned = otp.replace(/\D/g, '')
  return cleaned.length === 6
}

// Generate mock health data for ML testing
export const generateMockHealthData = () => {
  return {
    age: Math.floor(Math.random() * 50) + 20, // 20-70
    bloodPressure: Math.floor(Math.random() * 40) + 90, // 90-130
    cholesterol: Math.floor(Math.random() * 100) + 150, // 150-250
    heartRate: Math.floor(Math.random() * 40) + 60, // 60-100
    chestPain: Math.floor(Math.random() * 4), // 0-3
    exerciseAngina: Math.floor(Math.random() * 2), // 0-1
    stDepression: Math.random() * 3, // 0-3
    slope: Math.floor(Math.random() * 3), // 0-2
    ca: Math.floor(Math.random() * 4), // 0-3
    thal: Math.floor(Math.random() * 3), // 0-2
    sex: Math.floor(Math.random() * 2), // 0-1
    fastingBloodSugar: Math.floor(Math.random() * 2), // 0-1
    restECG: Math.floor(Math.random() * 3) // 0-2
  }
}

// Convert health data to ML features array
export const healthDataToFeatures = (healthData) => {
  return [
    healthData.age,
    healthData.sex,
    healthData.chestPain,
    healthData.bloodPressure,
    healthData.cholesterol,
    healthData.fastingBloodSugar,
    healthData.restECG,
    healthData.heartRate,
    healthData.exerciseAngina,
    healthData.stDepression,
    healthData.slope,
    healthData.ca,
    healthData.thal
  ]
}

// Get risk level from prediction
export const getRiskLevel = (prediction, probabilities) => {
  if (prediction === 1) {
    const riskProbability = probabilities ? probabilities[0][1] : 0.5
    if (riskProbability > 0.8) return { level: 'high', color: 'text-red-500', bgColor: 'bg-red-500/10' }
    if (riskProbability > 0.6) return { level: 'medium', color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' }
    return { level: 'low', color: 'text-green-500', bgColor: 'bg-green-500/10' }
  }
  return { level: 'low', color: 'text-green-500', bgColor: 'bg-green-500/10' }
}

// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// Validate file type for health records
export const validateFileType = (file) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
  return allowedTypes.includes(file.type)
}

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Local storage helpers
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return null
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing from localStorage:', error)
    }
  }
}

// Error handling helper
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data?.message || 'Server error occurred'
  } else if (error.request) {
    // Request was made but no response received
    return 'Network error. Please check your connection.'
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred'
  }
}

// Animation variants for Framer Motion
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 }
}

export const fadeInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}
