import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { 
  Upload, 
  FileText, 
  Camera, 
  X, 
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowLeft
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { healthService } from '../services/api'
import { validateFileType, formatFileSize } from '../utils/helpers'
import toast from 'react-hot-toast'

const UploadHealthRecord = () => {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [ocrResult, setOcrResult] = useState(null)
  
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    defaultValues: {
      doctorName: '',
      date: new Date().toISOString().split('T')[0],
      symptoms: '',
      diagnosis: '',
      medication: '',
      notes: ''
    }
  })

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!validateFileType(file)) {
      toast.error('Please select a valid file (JPEG, PNG, or PDF)')
      return
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast.error('File size must be less than 10MB')
      return
    }

    setSelectedFile(file)
    
    // Create preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target.result)
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }

    // Simulate OCR processing
    setTimeout(() => {
      setOcrResult({
        extracted: true,
        confidence: 0.92,
        extractedText: 'Dr. Rajesh Kumar\nPrescription\nDate: 2024-01-15\nPatient: John Doe\nMedication: Aspirin 100mg\nDosage: Once daily\nDuration: 30 days'
      })
    }, 2000)
  }

  const removeFile = () => {
    setSelectedFile(null)
    setPreview(null)
    setOcrResult(null)
  }

  const onSubmit = async (data) => {
    if (!selectedFile) {
      toast.error('Please select a file to upload')
      return
    }

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', selectedFile)
      formData.append('doctorName', data.doctorName)
      formData.append('date', data.date)
      formData.append('symptoms', data.symptoms)
      formData.append('diagnosis', data.diagnosis)
      formData.append('medication', data.medication)
      formData.append('notes', data.notes)

      // TODO: Replace with actual API call
      // const result = await healthService.uploadHealthRecord(formData)
      
      // Mock success response
      setTimeout(() => {
        toast.success('Health record uploaded successfully!')
        navigate('/health-records')
      }, 2000)
      
    } catch (error) {
      toast.error('Failed to upload health record. Please try again.')
      console.error('Upload error:', error)
    } finally {
      setUploading(false)
    }
  }

  const fillFromOCR = () => {
    if (ocrResult?.extractedText) {
      // Simple text parsing - in real app, this would be more sophisticated
      const lines = ocrResult.extractedText.split('\n')
      const doctorMatch = lines.find(line => line.includes('Dr.'))
      const dateMatch = lines.find(line => line.includes('Date:'))
      
      if (doctorMatch) setValue('doctorName', doctorMatch.trim())
      if (dateMatch) {
        const date = dateMatch.split('Date:')[1]?.trim()
        if (date) setValue('date', date)
      }
      
      toast.success('Data filled from OCR results')
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center space-x-4"
      >
        <button
          onClick={() => navigate('/health-records')}
          className="p-2 rounded-lg hover:bg-dark-700 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-dark-300" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white">{t('uploadNewRecord')}</h1>
          <p className="mt-2 text-dark-300">
            Upload your health records, prescriptions, or lab reports
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* File Upload Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="card">
            <h2 className="text-xl font-semibold text-white mb-6">Upload File</h2>
            
            {!selectedFile ? (
              <div className="border-2 border-dashed border-dark-600 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*,.pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center space-y-4"
                >
                  <div className="p-4 bg-primary-500/10 rounded-full">
                    <Upload className="h-8 w-8 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-white">Choose File</p>
                    <p className="text-sm text-dark-300">
                      Drag and drop or click to select
                    </p>
                    <p className="text-xs text-dark-400 mt-2">
                      Supports JPEG, PNG, PDF (max 10MB)
                    </p>
                  </div>
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                {/* File Info */}
                <div className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-primary-400" />
                    <div>
                      <p className="text-sm font-medium text-white">{selectedFile.name}</p>
                      <p className="text-xs text-dark-400">{formatFileSize(selectedFile.size)}</p>
                    </div>
                  </div>
                  <button
                    onClick={removeFile}
                    className="p-1 rounded hover:bg-dark-600 transition-colors"
                  >
                    <X className="h-4 w-4 text-dark-400" />
                  </button>
                </div>

                {/* Preview */}
                {preview && (
                  <div className="border border-dark-600 rounded-lg overflow-hidden">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-64 object-contain bg-dark-800"
                    />
                  </div>
                )}

                {/* OCR Status */}
                {ocrResult && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span className="text-sm font-medium text-green-400">OCR Completed</span>
                      <span className="text-xs text-dark-400">
                        ({Math.round(ocrResult.confidence * 100)}% confidence)
                      </span>
                    </div>
                    <p className="text-xs text-dark-300 mb-3">
                      Text extracted successfully. You can use the "Fill from OCR" button to auto-populate fields.
                    </p>
                    <button
                      onClick={fillFromOCR}
                      className="text-xs btn-outline py-1 px-2"
                    >
                      Fill from OCR
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card">
            <h2 className="text-xl font-semibold text-white mb-6">Record Details</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">{t('doctorName')}</label>
                  <input
                    type="text"
                    {...register('doctorName', { required: 'Doctor name is required' })}
                    className="input-field"
                    placeholder="Dr. Name"
                  />
                  {errors.doctorName && (
                    <p className="text-red-400 text-xs mt-1">{errors.doctorName.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="label">{t('date')}</label>
                  <input
                    type="date"
                    {...register('date', { required: 'Date is required' })}
                    className="input-field"
                  />
                  {errors.date && (
                    <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="label">{t('symptoms')}</label>
                <textarea
                  {...register('symptoms')}
                  className="input-field h-20 resize-none"
                  placeholder="Describe your symptoms..."
                />
              </div>

              <div>
                <label className="label">{t('diagnosis')}</label>
                <input
                  type="text"
                  {...register('diagnosis')}
                  className="input-field"
                  placeholder="Medical diagnosis"
                />
              </div>

              <div>
                <label className="label">{t('medication')}</label>
                <textarea
                  {...register('medication')}
                  className="input-field h-20 resize-none"
                  placeholder="Prescribed medications and dosages..."
                />
              </div>

              <div>
                <label className="label">Additional Notes</label>
                <textarea
                  {...register('notes')}
                  className="input-field h-20 resize-none"
                  placeholder="Any additional information..."
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={uploading || !selectedFile}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2 py-3 disabled:opacity-50"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Uploading...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      <span>Upload Record</span>
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={() => navigate('/health-records')}
                  className="btn-secondary py-3 px-6"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Information Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card bg-gradient-to-r from-blue-500/10 to-green-500/10 border-blue-500/20"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Upload Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-dark-300">
          <div>
            <h4 className="font-medium text-white mb-2">Supported Files:</h4>
            <ul className="space-y-1">
              <li>• JPEG, PNG images (prescriptions, lab reports)</li>
              <li>• PDF documents</li>
              <li>• Maximum file size: 10MB</li>
              <li>• Clear, readable text recommended</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">OCR Processing:</h4>
            <ul className="space-y-1">
              <li>• Automatic text extraction from images</li>
              <li>• High accuracy for printed text</li>
              <li>• Manual verification recommended</li>
              <li>• Results available in seconds</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default UploadHealthRecord
