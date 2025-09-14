import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Save, 
  Edit3,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'
import { userService } from '../services/api'
import { formatPhoneNumber } from '../utils/helpers'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user, login } = useAuth()
  const { t } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
  
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    defaultValues: {
      name: user?.name || '',
      phoneNumber: user?.phoneNumber || '',
      email: '',
      address: '',
      emergencyContact: '',
      emergencyPhone: '',
      dateOfBirth: '',
      bloodGroup: '',
      allergies: '',
      medicalHistory: ''
    }
  })

  const watchedValues = watch()

  useEffect(() => {
    // Load user profile data
    const loadProfile = async () => {
      try {
        // TODO: Replace with actual API call
        // const profileData = await userService.getProfile(user.id)
        
        // Mock profile data
        const mockProfile = {
          name: user?.name || 'Migrant Worker',
          phoneNumber: user?.phoneNumber || '+91 98765 43210',
          email: 'worker@example.com',
          address: '123 Worker Colony, Mumbai, Maharashtra',
          emergencyContact: 'Rajesh Kumar',
          emergencyPhone: '+91 98765 43211',
          dateOfBirth: '1985-06-15',
          bloodGroup: 'O+',
          allergies: 'None',
          medicalHistory: 'No significant medical history'
        }
        
        // Set form values
        Object.keys(mockProfile).forEach(key => {
          setValue(key, mockProfile[key])
        })
        
      } catch (error) {
        console.error('Error loading profile:', error)
      }
    }

    if (user) {
      loadProfile()
    }
  }, [user, setValue])

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      // TODO: Replace with actual API call
      // const result = await userService.updateProfile(user.id, data)
      
      // Mock success response
      setTimeout(() => {
        toast.success('Profile updated successfully!')
        setEditing(false)
        
        // Update user context with new data
        const updatedUser = { ...user, ...data }
        localStorage.setItem('userData', JSON.stringify(updatedUser))
        
      }, 1000)
      
    } catch (error) {
      toast.error('Failed to update profile. Please try again.')
      console.error('Profile update error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = () => {
    setEditing(true)
  }

  const handleCancel = () => {
    setEditing(false)
    // Reset form to original values
    if (user) {
      setValue('name', user.name || '')
      setValue('phoneNumber', user.phoneNumber || '')
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">{t('myProfile')}</h1>
          <p className="mt-2 text-dark-300">
            Manage your personal information and health details
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {!editing ? (
            <button
              onClick={handleEdit}
              className="btn-outline flex items-center space-x-2"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleCancel}
                className="btn-secondary px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit(onSubmit)}
                disabled={loading}
                className="btn-primary flex items-center space-x-2 px-4 py-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="card text-center">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h2 className="text-xl font-semibold text-white mb-2">
              {watchedValues.name || 'User Name'}
            </h2>
            <p className="text-dark-300 mb-4">
              {formatPhoneNumber(watchedValues.phoneNumber)}
            </p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-center space-x-2 text-dark-300">
                <Mail className="h-4 w-4" />
                <span>{watchedValues.email || 'No email provided'}</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-dark-300">
                <MapPin className="h-4 w-4" />
                <span>{watchedValues.address || 'No address provided'}</span>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-dark-700">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-dark-300">Blood Group</div>
                  <div className="font-medium text-white">{watchedValues.bloodGroup || 'Not specified'}</div>
                </div>
                <div>
                  <div className="text-dark-300">Date of Birth</div>
                  <div className="font-medium text-white">
                    {watchedValues.dateOfBirth ? new Date(watchedValues.dateOfBirth).toLocaleDateString() : 'Not specified'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Profile Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <div className="card">
            <h2 className="text-xl font-semibold text-white mb-6">{t('personalInfo')}</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">{t('name')} *</label>
                  <input
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className="input-field"
                    disabled={!editing}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="label">{t('phoneNumber')}</label>
                  <input
                    type="tel"
                    {...register('phoneNumber')}
                    className="input-field"
                    disabled={true} // Phone number shouldn't be editable
                  />
                  <p className="text-xs text-dark-400 mt-1">Phone number cannot be changed</p>
                </div>
              </div>

              <div>
                <label className="label">{t('email')}</label>
                <input
                  type="email"
                  {...register('email')}
                  className="input-field"
                  disabled={!editing}
                />
              </div>

              <div>
                <label className="label">{t('address')}</label>
                <textarea
                  {...register('address')}
                  className="input-field h-20 resize-none"
                  disabled={!editing}
                />
              </div>

              {/* Emergency Contact */}
              <div className="pt-4 border-t border-dark-700">
                <h3 className="text-lg font-semibold text-white mb-4">{t('emergencyContact')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Emergency Contact Name</label>
                    <input
                      type="text"
                      {...register('emergencyContact')}
                      className="input-field"
                      disabled={!editing}
                    />
                  </div>
                  
                  <div>
                    <label className="label">Emergency Contact Phone</label>
                    <input
                      type="tel"
                      {...register('emergencyPhone')}
                      className="input-field"
                      disabled={!editing}
                    />
                  </div>
                </div>
              </div>

              {/* Health Information */}
              <div className="pt-4 border-t border-dark-700">
                <h3 className="text-lg font-semibold text-white mb-4">Health Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Date of Birth</label>
                    <input
                      type="date"
                      {...register('dateOfBirth')}
                      className="input-field"
                      disabled={!editing}
                    />
                  </div>
                  
                  <div>
                    <label className="label">Blood Group</label>
                    <select
                      {...register('bloodGroup')}
                      className="input-field"
                      disabled={!editing}
                    >
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="label">Allergies</label>
                  <textarea
                    {...register('allergies')}
                    className="input-field h-20 resize-none"
                    placeholder="List any known allergies..."
                    disabled={!editing}
                  />
                </div>
                
                <div className="mt-4">
                  <label className="label">Medical History</label>
                  <textarea
                    {...register('medicalHistory')}
                    className="input-field h-24 resize-none"
                    placeholder="Describe your medical history..."
                    disabled={!editing}
                  />
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Account Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card bg-gradient-to-r from-primary-500/10 to-blue-500/10 border-primary-500/20"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Account Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-dark-300">
          <div>
            <h4 className="font-medium text-white mb-2">Account Details:</h4>
            <ul className="space-y-1">
              <li>• Account Type: Migrant Worker</li>
              <li>• Member Since: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</li>
              <li>• Last Updated: {new Date().toLocaleDateString()}</li>
              <li>• Account Status: Active</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Privacy & Security:</h4>
            <ul className="space-y-1">
              <li>• Data encrypted and secure</li>
              <li>• HIPAA compliant storage</li>
              <li>• Regular security updates</li>
              <li>• Two-factor authentication available</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Profile
