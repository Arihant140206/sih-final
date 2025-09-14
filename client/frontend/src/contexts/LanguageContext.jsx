import React, { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

const translations = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    healthRecords: 'Health Records',
    uploadRecord: 'Upload Record',
    alerts: 'Alerts',
    profile: 'Profile',
    mlModels: 'ML Models',
    logout: 'Logout',
    
    // Common
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    save: 'Save',
    cancel: 'Cancel',
    submit: 'Submit',
    edit: 'Edit',
    delete: 'Delete',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    
    // Auth
    login: 'Login',
    phoneNumber: 'Phone Number',
    enterOTP: 'Enter OTP',
    sendOTP: 'Send OTP',
    verifyOTP: 'Verify OTP',
    
    // Dashboard
    welcomeBack: 'Welcome Back',
    recentActivity: 'Recent Activity',
    quickActions: 'Quick Actions',
    uploadHealthRecord: 'Upload Health Record',
    viewAlerts: 'View Alerts',
    checkHealthStatus: 'Check Health Status',
    
    // Health Records
    myHealthRecords: 'My Health Records',
    uploadNewRecord: 'Upload New Record',
    prescription: 'Prescription',
    doctorName: 'Doctor Name',
    date: 'Date',
    symptoms: 'Symptoms',
    diagnosis: 'Diagnosis',
    medication: 'Medication',
    
    // ML Models
    heartDiseaseDetection: 'Heart Disease Detection',
    prescriptionAnalysis: 'Prescription Analysis',
    riskPrediction: 'Risk Prediction',
    comingSoon: 'Coming Soon',
    
    // Heart Disease Detection
    enterHealthData: 'Enter Health Data',
    age: 'Age',
    bloodPressure: 'Blood Pressure',
    cholesterol: 'Cholesterol',
    heartRate: 'Heart Rate',
    getPrediction: 'Get Prediction',
    predictionResult: 'Prediction Result',
    lowRisk: 'Low Risk',
    highRisk: 'High Risk',
    
    // Alerts
    myAlerts: 'My Alerts',
    noAlerts: 'No alerts found',
    alertType: 'Alert Type',
    message: 'Message',
    timestamp: 'Timestamp',
    
    // Profile
    myProfile: 'My Profile',
    personalInfo: 'Personal Information',
    name: 'Name',
    email: 'Email',
    address: 'Address',
    emergencyContact: 'Emergency Contact',
    updateProfile: 'Update Profile',
  },
  
  hi: {
    // Navigation
    dashboard: 'डैशबोर्ड',
    healthRecords: 'स्वास्थ्य रिकॉर्ड',
    uploadRecord: 'रिकॉर्ड अपलोड करें',
    alerts: 'अलर्ट',
    profile: 'प्रोफाइल',
    mlModels: 'एमएल मॉडल',
    logout: 'लॉग आउट',
    
    // Common
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफलता',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    submit: 'जमा करें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    back: 'वापस',
    next: 'अगला',
    previous: 'पिछला',
    
    // Auth
    login: 'लॉगिन',
    phoneNumber: 'फोन नंबर',
    enterOTP: 'OTP दर्ज करें',
    sendOTP: 'OTP भेजें',
    verifyOTP: 'OTP सत्यापित करें',
    
    // Dashboard
    welcomeBack: 'वापस स्वागत है',
    recentActivity: 'हाल की गतिविधि',
    quickActions: 'त्वरित क्रियाएं',
    uploadHealthRecord: 'स्वास्थ्य रिकॉर्ड अपलोड करें',
    viewAlerts: 'अलर्ट देखें',
    checkHealthStatus: 'स्वास्थ्य स्थिति जांचें',
    
    // Health Records
    myHealthRecords: 'मेरे स्वास्थ्य रिकॉर्ड',
    uploadNewRecord: 'नया रिकॉर्ड अपलोड करें',
    prescription: 'पर्चे',
    doctorName: 'डॉक्टर का नाम',
    date: 'तारीख',
    symptoms: 'लक्षण',
    diagnosis: 'निदान',
    medication: 'दवा',
    
    // ML Models
    heartDiseaseDetection: 'हृदय रोग का पता लगाना',
    prescriptionAnalysis: 'पर्चे का विश्लेषण',
    riskPrediction: 'जोखिम भविष्यवाणी',
    comingSoon: 'जल्द आ रहा है',
    
    // Heart Disease Detection
    enterHealthData: 'स्वास्थ्य डेटा दर्ज करें',
    age: 'आयु',
    bloodPressure: 'रक्तचाप',
    cholesterol: 'कोलेस्ट्रॉल',
    heartRate: 'हृदय गति',
    getPrediction: 'भविष्यवाणी प्राप्त करें',
    predictionResult: 'भविष्यवाणी परिणाम',
    lowRisk: 'कम जोखिम',
    highRisk: 'उच्च जोखिम',
    
    // Alerts
    myAlerts: 'मेरे अलर्ट',
    noAlerts: 'कोई अलर्ट नहीं मिला',
    alertType: 'अलर्ट प्रकार',
    message: 'संदेश',
    timestamp: 'समय',
    
    // Profile
    myProfile: 'मेरी प्रोफाइल',
    personalInfo: 'व्यक्तिगत जानकारी',
    name: 'नाम',
    email: 'ईमेल',
    address: 'पता',
    emergencyContact: 'आपातकालीन संपर्क',
    updateProfile: 'प्रोफाइल अपडेट करें',
  }
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')
  
  const t = (key) => {
    return translations[language][key] || key
  }
  
  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage)
    localStorage.setItem('preferredLanguage', newLanguage)
  }
  
  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
