import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Upload, 
  Calendar, 
  User, 
  Download,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Plus
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { formatDate, formatDateTime } from '../utils/helpers'

const HealthRecords = () => {
  const { t } = useLanguage()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    // Simulate loading health records
    const loadRecords = async () => {
      setLoading(true)
      
      // Mock data - replace with actual API call
      setTimeout(() => {
        setRecords([
          {
            id: '1',
            type: 'prescription',
            doctorName: 'Dr. Rajesh Kumar',
            date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            symptoms: 'Chest pain, shortness of breath',
            diagnosis: 'Angina',
            medication: 'Aspirin, Nitroglycerin',
            fileUrl: '/mock-prescription-1.pdf',
            ocrData: {
              extracted: true,
              confidence: 0.95
            }
          },
          {
            id: '2',
            type: 'lab-report',
            doctorName: 'Dr. Priya Sharma',
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            symptoms: 'Fatigue, weakness',
            diagnosis: 'Anemia',
            medication: 'Iron supplements',
            fileUrl: '/mock-lab-report-1.pdf',
            ocrData: {
              extracted: true,
              confidence: 0.88
            }
          },
          {
            id: '3',
            type: 'prescription',
            doctorName: 'Dr. Amit Singh',
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
            symptoms: 'High blood pressure',
            diagnosis: 'Hypertension',
            medication: 'ACE inhibitors',
            fileUrl: '/mock-prescription-2.pdf',
            ocrData: {
              extracted: true,
              confidence: 0.92
            }
          }
        ])
        setLoading(false)
      }, 1000)
    }

    loadRecords()
  }, [])

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.symptoms.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterType === 'all' || record.type === filterType
    
    return matchesSearch && matchesFilter
  })

  const getTypeIcon = (type) => {
    switch (type) {
      case 'prescription':
        return <FileText className="h-5 w-5 text-blue-400" />
      case 'lab-report':
        return <FileText className="h-5 w-5 text-green-400" />
      default:
        return <FileText className="h-5 w-5 text-gray-400" />
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'prescription':
        return 'bg-blue-500/10 border-blue-500/20'
      case 'lab-report':
        return 'bg-green-500/10 border-green-500/20'
      default:
        return 'bg-gray-500/10 border-gray-500/20'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          <p className="text-dark-300">{t('loading')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">{t('myHealthRecords')}</h1>
          <p className="mt-2 text-dark-300">
            Manage and view your health records and prescriptions
          </p>
        </div>
        <Link
          to="/upload-health-record"
          className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>{t('uploadNewRecord')}</span>
        </Link>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-400" />
            <input
              type="text"
              placeholder="Search records by doctor, diagnosis, or symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input-field pl-10 pr-8"
            >
              <option value="all">All Types</option>
              <option value="prescription">Prescriptions</option>
              <option value="lab-report">Lab Reports</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Records List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredRecords.length === 0 ? (
          <div className="card text-center py-12">
            <FileText className="h-16 w-16 text-dark-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No Records Found</h3>
            <p className="text-dark-400 mb-6">
              {searchTerm || filterType !== 'all' 
                ? 'No records match your search criteria.'
                : 'You haven\'t uploaded any health records yet.'
              }
            </p>
            <Link
              to="/upload-health-record"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Upload className="h-4 w-4" />
              <span>{t('uploadNewRecord')}</span>
            </Link>
          </div>
        ) : (
          filteredRecords.map((record, index) => (
            <motion.div
              key={record.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={`card ${getTypeColor(record.type)} hover:bg-dark-700/50 transition-colors`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="p-3 bg-dark-700 rounded-lg">
                    {getTypeIcon(record.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-white truncate">
                        {record.doctorName}
                      </h3>
                      <span className="px-2 py-1 text-xs font-medium bg-primary-500/20 text-primary-400 rounded-full">
                        {record.type}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2 text-dark-300">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(record.date)}</span>
                      </div>
                      
                      <div>
                        <span className="font-medium text-dark-200">Diagnosis: </span>
                        <span className="text-white">{record.diagnosis}</span>
                      </div>
                      
                      <div>
                        <span className="font-medium text-dark-200">Symptoms: </span>
                        <span className="text-white">{record.symptoms}</span>
                      </div>
                      
                      <div>
                        <span className="font-medium text-dark-200">Medication: </span>
                        <span className="text-white">{record.medication}</span>
                      </div>
                      
                      {record.ocrData && (
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-dark-200">OCR Status: </span>
                          <span className="text-green-400">Extracted</span>
                          <span className="text-xs text-dark-400">
                            ({Math.round(record.ocrData.confidence * 100)}% confidence)
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    className="p-2 rounded-lg hover:bg-dark-700 transition-colors"
                    title="View"
                  >
                    <Eye className="h-4 w-4 text-dark-300 hover:text-white" />
                  </button>
                  <button
                    className="p-2 rounded-lg hover:bg-dark-700 transition-colors"
                    title="Download"
                  >
                    <Download className="h-4 w-4 text-dark-300 hover:text-white" />
                  </button>
                  <button
                    className="p-2 rounded-lg hover:bg-dark-700 transition-colors"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4 text-dark-300 hover:text-white" />
                  </button>
                  <button
                    className="p-2 rounded-lg hover:bg-red-500/20 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4 text-dark-300 hover:text-red-400" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-400 mb-1">{records.length}</div>
          <div className="text-sm text-dark-300">Total Records</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-400 mb-1">
            {records.filter(r => r.ocrData?.extracted).length}
          </div>
          <div className="text-sm text-dark-300">OCR Processed</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-400 mb-1">
            {records.filter(r => r.type === 'prescription').length}
          </div>
          <div className="text-sm text-dark-300">Prescriptions</div>
        </div>
      </motion.div>
    </div>
  )
}

export default HealthRecords
