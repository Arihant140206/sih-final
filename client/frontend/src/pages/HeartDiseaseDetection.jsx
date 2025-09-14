import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Heart, 
  ArrowLeft, 
  Activity, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Loader2
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { mlService } from '../services/api'
import { generateMockHealthData, healthDataToFeatures, getRiskLevel } from '../utils/helpers'
import toast from 'react-hot-toast'

const HeartDiseaseDetection = () => {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    age: '',
    sex: '0', // 0: Female, 1: Male
    chestPain: '0', // 0-3
    bloodPressure: '',
    cholesterol: '',
    fastingBloodSugar: '0', // 0: No, 1: Yes
    restECG: '0', // 0-2
    heartRate: '',
    exerciseAngina: '0', // 0: No, 1: Yes
    stDepression: '',
    slope: '0', // 0-2
    ca: '0', // 0-3
    thal: '0' // 0-2
  })
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate required fields
    const requiredFields = ['age', 'bloodPressure', 'cholesterol', 'heartRate', 'stDepression']
    const missingFields = requiredFields.filter(field => !formData[field])
    
    if (missingFields.length > 0) {
      toast.error('Please fill in all required fields')
      return
    }

    setLoading(true)
    try {
      // Convert form data to features array
      const features = healthDataToFeatures(formData)
      
      // TODO: Replace with actual API call
      // const result = await mlService.predictHeartDisease(features)
      
      // Mock prediction for development
      const mockResult = {
        prediction: Math.random() > 0.3 ? 1 : 0, // 70% chance of no disease
        probabilities: [[0.7, 0.3]], // [no disease, disease]
        confidence: 0.85
      }
      
      setPrediction(mockResult)
      toast.success('Prediction completed successfully!')
      
      // Uncomment when real API is ready:
      // const result = await mlService.predictHeartDisease(features)
      // setPrediction(result)
      
    } catch (error) {
      toast.error('Failed to get prediction. Please try again.')
      console.error('Prediction error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUseMockData = () => {
    const mockData = generateMockHealthData()
    setFormData({
      ...formData,
      ...mockData
    })
    toast.success('Mock data loaded!')
  }

  const getRiskInfo = () => {
    if (!prediction) return null
    
    const risk = getRiskLevel(prediction.prediction, prediction.probabilities)
    const riskProbability = prediction.probabilities ? prediction.probabilities[0][1] : 0.5
    
    return {
      ...risk,
      probability: Math.round(riskProbability * 100),
      recommendation: riskProbability > 0.6 
        ? 'We recommend consulting a cardiologist for further evaluation.'
        : 'Continue monitoring your health and maintain a healthy lifestyle.'
    }
  }

  const riskInfo = getRiskInfo()

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/ml-models')}
            className="p-2 rounded-lg hover:bg-dark-700 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-dark-300" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center">
              <Heart className="h-8 w-8 text-red-500 mr-3" />
              {t('heartDiseaseDetection')}
            </h1>
            <p className="mt-2 text-dark-300">
              AI-powered heart disease risk assessment using your health parameters
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="card">
            <h2 className="text-xl font-semibold text-white mb-6">{t('enterHealthData')}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">{t('age')} *</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter age"
                    min="20"
                    max="100"
                    required
                  />
                </div>
                
                <div>
                  <label className="label">Sex</label>
                  <select
                    name="sex"
                    value={formData.sex}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="0">Female</option>
                    <option value="1">Male</option>
                  </select>
                </div>
              </div>

              {/* Vital Signs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Blood Pressure (mmHg) *</label>
                  <input
                    type="number"
                    name="bloodPressure"
                    value={formData.bloodPressure}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="e.g., 120"
                    min="70"
                    max="200"
                    required
                  />
                </div>
                
                <div>
                  <label className="label">Cholesterol (mg/dl) *</label>
                  <input
                    type="number"
                    name="cholesterol"
                    value={formData.cholesterol}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="e.g., 200"
                    min="100"
                    max="400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">{t('heartRate')} (bpm) *</label>
                  <input
                    type="number"
                    name="heartRate"
                    value={formData.heartRate}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="e.g., 72"
                    min="40"
                    max="200"
                    required
                  />
                </div>
                
                <div>
                  <label className="label">ST Depression *</label>
                  <input
                    type="number"
                    name="stDepression"
                    value={formData.stDepression}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="e.g., 0.5"
                    step="0.1"
                    min="0"
                    max="3"
                    required
                  />
                </div>
              </div>

              {/* Additional Options */}
              <div className="space-y-4">
                <div>
                  <label className="label">Chest Pain Type</label>
                  <select
                    name="chestPain"
                    value={formData.chestPain}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="0">Typical Angina</option>
                    <option value="1">Atypical Angina</option>
                    <option value="2">Non-anginal Pain</option>
                    <option value="3">Asymptomatic</option>
                  </select>
                </div>

                <div>
                  <label className="label">Fasting Blood Sugar</label>
                  <select
                    name="fastingBloodSugar"
                    value={formData.fastingBloodSugar}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="0">Normal (&lt; 120 mg/dl)</option>
                    <option value="1">High (&gt; 120 mg/dl)</option>
                  </select>
                </div>

                <div>
                  <label className="label">Exercise Induced Angina</label>
                  <select
                    name="exerciseAngina"
                    value={formData.exerciseAngina}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="0">No</option>
                    <option value="1">Yes</option>
                  </select>
                </div>
              </div>

              {/* Advanced Options Toggle */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                >
                  {showAdvanced ? 'Hide' : 'Show'} Advanced Options
                </button>
              </div>

              {/* Advanced Options */}
              {showAdvanced && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-4 pt-4 border-t border-dark-700"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Rest ECG</label>
                      <select
                        name="restECG"
                        value={formData.restECG}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="0">Normal</option>
                        <option value="1">ST-T Abnormality</option>
                        <option value="2">Left Ventricular Hypertrophy</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="label">Slope</label>
                      <select
                        name="slope"
                        value={formData.slope}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="0">Upsloping</option>
                        <option value="1">Flat</option>
                        <option value="2">Downsloping</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">CA (Number of Major Vessels)</label>
                      <select
                        name="ca"
                        value={formData.ca}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="label">Thal</label>
                      <select
                        name="thal"
                        value={formData.thal}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="0">Normal</option>
                        <option value="1">Fixed Defect</option>
                        <option value="2">Reversible Defect</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2 py-3 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Activity className="h-4 w-4" />
                      <span>{t('getPrediction')}</span>
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={handleUseMockData}
                  className="btn-outline py-3 px-4"
                >
                  Load Mock Data
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card">
            <h2 className="text-xl font-semibold text-white mb-6">{t('predictionResult')}</h2>
            
            {!prediction ? (
              <div className="text-center py-12">
                <Heart className="h-16 w-16 text-dark-600 mx-auto mb-4" />
                <p className="text-dark-400">
                  Fill in your health data and click "Get Prediction" to see your heart disease risk assessment.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Risk Level */}
                <div className={`p-6 rounded-lg ${riskInfo.bgColor} border border-current`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Risk Assessment</h3>
                    <div className={`p-2 rounded-full ${riskInfo.bgColor}`}>
                      {prediction.prediction === 1 ? (
                        <AlertTriangle className="h-6 w-6 text-red-400" />
                      ) : (
                        <CheckCircle className="h-6 w-6 text-green-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${riskInfo.color} mb-2`}>
                      {prediction.prediction === 1 ? 'High Risk' : 'Low Risk'}
                    </div>
                    <div className="text-sm text-dark-300">
                      Risk Probability: {riskInfo.probability}%
                    </div>
                  </div>
                </div>

                {/* Confidence Score */}
                <div className="p-4 bg-dark-700 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-dark-300">Model Confidence</span>
                    <span className="text-sm font-bold text-primary-400">
                      {Math.round(prediction.confidence * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-dark-600 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${prediction.confidence * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="p-4 bg-dark-700 rounded-lg">
                  <h4 className="font-medium text-white mb-2">Recommendation</h4>
                  <p className="text-sm text-dark-300">{riskInfo.recommendation}</p>
                </div>

                {/* Technical Details */}
                <div className="p-4 bg-dark-700 rounded-lg">
                  <h4 className="font-medium text-white mb-2">Technical Details</h4>
                  <div className="text-xs text-dark-400 space-y-1">
                    <div>Model: Random Forest Classifier</div>
                    <div>Features: 13 health parameters</div>
                    <div>API: /ml/heart-disease</div>
                    <div>Backend: Flask ML Service (port 5001)</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => setPrediction(null)}
                    className="flex-1 btn-secondary py-2"
                  >
                    New Analysis
                  </button>
                  <button
                    onClick={() => navigate('/health-records')}
                    className="flex-1 btn-outline py-2"
                  >
                    View Records
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Information Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20"
      >
        <h3 className="text-lg font-semibold text-white mb-4">About Heart Disease Detection</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-dark-300">
          <div>
            <h4 className="font-medium text-white mb-2">How it works:</h4>
            <ul className="space-y-1">
              <li>• Analyzes 13 key health parameters</li>
              <li>• Uses Random Forest machine learning algorithm</li>
              <li>• Provides risk probability and confidence score</li>
              <li>• Trained on 1000+ health records</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Important Notes:</h4>
            <ul className="space-y-1">
              <li>• This is a screening tool, not a medical diagnosis</li>
              <li>• Always consult healthcare professionals</li>
              <li>• Results should be used for guidance only</li>
              <li>• Regular health checkups are recommended</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default HeartDiseaseDetection
