import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Smartphone, Shield, Heart } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'
import { validatePhoneNumber, validateOTP } from '../utils/helpers'
import toast from 'react-hot-toast'

const Login = () => {
  const [step, setStep] = useState(1) // 1: phone, 2: OTP
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, sendOTP } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const handleSendOTP = async (e) => {
    e.preventDefault()
    
    if (!validatePhoneNumber(phoneNumber)) {
      toast.error('Please enter a valid 10-digit phone number')
      return
    }

    setLoading(true)
    try {
      const result = await sendOTP(phoneNumber)
      if (result.success) {
        setStep(2)
        toast.success('OTP sent successfully!')
      }
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    
    if (!validateOTP(otp)) {
      toast.error('Please enter a valid 6-digit OTP')
      return
    }

    setLoading(true)
    try {
      const result = await login(phoneNumber, otp)
      if (result.success) {
        navigate('/dashboard')
      }
    } catch (error) {
      toast.error('Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleBackToPhone = () => {
    setStep(1)
    setOtp('')
  }

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-primary-600 rounded-full">
              <Heart className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            HealthCare <span className="text-gradient">Management</span>
          </h1>
          <p className="text-xl text-dark-300 mb-8">
            Empowering migrant workers with accessible healthcare
          </p>
          <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
            <div className="flex items-center space-x-3 text-dark-300">
              <Shield className="h-6 w-6 text-primary-500" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center space-x-3 text-dark-300">
              <Smartphone className="h-6 w-6 text-primary-500" />
              <span>Mobile-First Design</span>
            </div>
            <div className="flex items-center space-x-3 text-dark-300">
              <Heart className="h-6 w-6 text-primary-500" />
              <span>AI-Powered Health Insights</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto w-full max-w-sm lg:w-96"
        >
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white">
              {step === 1 ? 'Welcome Back' : 'Verify OTP'}
            </h2>
            <p className="mt-2 text-sm text-dark-300">
              {step === 1 
                ? 'Enter your phone number to get started'
                : `We sent a 6-digit code to ${phoneNumber}`
              }
            </p>
          </div>

          <div className="mt-8">
            {step === 1 ? (
              <motion.form
                key="phone-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSendOTP}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="phone" className="label">
                    {t('phoneNumber')}
                  </label>
                  <div className="mt-1">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Enter 10-digit phone number"
                      className="input-field"
                      maxLength={10}
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary flex justify-center py-3 px-4 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending OTP...
                      </div>
                    ) : (
                      t('sendOTP')
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.form
                key="otp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleVerifyOTP}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="otp" className="label">
                    {t('enterOTP')}
                  </label>
                  <div className="mt-1">
                    <input
                      id="otp"
                      name="otp"
                      type="text"
                      required
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="input-field text-center text-2xl tracking-widest"
                      maxLength={6}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary flex justify-center py-3 px-4 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Verifying...
                      </div>
                    ) : (
                      t('verifyOTP')
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleBackToPhone}
                    className="w-full btn-outline py-3 px-4 text-sm font-medium"
                  >
                    Change Phone Number
                  </button>
                </div>
              </motion.form>
            )}
          </div>

          {/* Demo credentials */}
          <div className="mt-8 p-4 bg-dark-800 rounded-lg border border-dark-700">
            <h3 className="text-sm font-medium text-dark-300 mb-2">Demo Credentials:</h3>
            <p className="text-xs text-dark-400">
              Phone: Any 10-digit number<br />
              OTP: 123456
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Login
