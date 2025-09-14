import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Heart, 
  FileText, 
  Brain, 
  ArrowRight, 
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const MLModels = () => {
  const { t } = useLanguage()

  const mlModels = [
    {
      id: 'heart-disease',
      title: t('heartDiseaseDetection'),
      description: 'AI-powered heart disease risk assessment using health parameters',
      icon: Heart,
      status: 'active',
      href: '/heart-disease-detection',
      color: 'bg-red-600',
      features: ['Age analysis', 'Blood pressure monitoring', 'Cholesterol assessment', 'Risk prediction'],
      accuracy: '94%'
    },
    {
      id: 'prescription-analysis',
      title: t('prescriptionAnalysis'),
      description: 'Automated prescription analysis and medication recommendations',
      icon: FileText,
      status: 'coming-soon',
      href: '#',
      color: 'bg-blue-600',
      features: ['OCR text extraction', 'Drug interaction check', 'Dosage validation', 'Side effect analysis'],
      accuracy: 'Coming Soon'
    },
    {
      id: 'risk-prediction',
      title: t('riskPrediction'),
      description: 'Comprehensive health risk prediction based on multiple factors',
      icon: Brain,
      status: 'coming-soon',
      href: '#',
      color: 'bg-purple-600',
      features: ['Multi-factor analysis', 'Risk stratification', 'Preventive recommendations', 'Health trends'],
      accuracy: 'Coming Soon'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-5 w-5 text-green-400" />
      case 'coming-soon':
        return <Clock className="h-5 w-5 text-yellow-400" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Available Now'
      case 'coming-soon':
        return t('comingSoon')
      default:
        return 'Under Development'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center lg:text-left"
      >
        <h1 className="text-3xl font-bold text-white">
          AI-Powered <span className="text-gradient">Health Analysis</span>
        </h1>
        <p className="mt-2 text-dark-300">
          Advanced machine learning models to help you understand your health better.
        </p>
      </motion.div>

      {/* ML Models Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {mlModels.map((model, index) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            className={`card relative overflow-hidden ${
              model.status === 'coming-soon' 
                ? 'opacity-75 cursor-not-allowed' 
                : 'hover:bg-dark-700/50 transition-all duration-200'
            }`}
          >
            {/* Status Badge */}
            <div className="absolute top-4 right-4 flex items-center space-x-2">
              {getStatusIcon(model.status)}
              <span className="text-xs font-medium text-dark-300">
                {getStatusText(model.status)}
              </span>
            </div>

            {/* Model Icon */}
            <div className="flex items-center justify-center mb-6">
              <div className={`p-4 rounded-full ${model.color}`}>
                <model.icon className="h-8 w-8 text-white" />
              </div>
            </div>

            {/* Model Info */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-white mb-2">{model.title}</h3>
              <p className="text-sm text-dark-300 mb-4">{model.description}</p>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium">
                Accuracy: {model.accuracy}
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-dark-200 mb-3">Key Features:</h4>
              <ul className="space-y-2">
                {model.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-dark-300">
                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Button */}
            {model.status === 'active' ? (
              <Link
                to={model.href}
                className="w-full btn-primary flex items-center justify-center space-x-2 py-3"
              >
                <span>Try Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <button
                disabled
                className="w-full bg-dark-600 text-dark-400 py-3 px-4 rounded-lg cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <span>{t('comingSoon')}</span>
                <Clock className="h-4 w-4" />
              </button>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card bg-gradient-to-r from-primary-500/10 to-blue-500/10 border-primary-500/20"
      >
        <div className="text-center">
          <h3 className="text-lg font-semibold text-white mb-2">
            How AI Health Analysis Works
          </h3>
          <p className="text-dark-300 mb-4">
            Our machine learning models analyze your health data to provide personalized insights and risk assessments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center mb-2">
                <span className="text-white font-bold">1</span>
              </div>
              <span className="text-dark-300">Input Health Data</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center mb-2">
                <span className="text-white font-bold">2</span>
              </div>
              <span className="text-dark-300">AI Analysis</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center mb-2">
                <span className="text-white font-bold">3</span>
              </div>
              <span className="text-dark-300">Get Insights</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Technical Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Technical Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-medium text-dark-200 mb-2">Heart Disease Detection Model:</h4>
            <ul className="space-y-1 text-dark-300">
              <li>• Algorithm: Random Forest Classifier</li>
              <li>• Training Data: 1000+ health records</li>
              <li>• Features: 13 health parameters</li>
              <li>• API Endpoint: /ml/heart-disease</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-dark-200 mb-2">Model Integration:</h4>
            <ul className="space-y-1 text-dark-300">
              <li>• Backend: Flask ML service (port 5001)</li>
              <li>• Frontend: React integration</li>
              <li>• Data Format: JSON API</li>
              <li>• Security: JWT authentication</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default MLModels
