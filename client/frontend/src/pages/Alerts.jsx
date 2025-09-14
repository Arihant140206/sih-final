import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Phone,
  MessageSquare,
  Filter,
  Search
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { formatDateTime } from '../utils/helpers'

const Alerts = () => {
  const { t } = useLanguage()
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    // Simulate loading alerts
    const loadAlerts = async () => {
      setLoading(true)
      
      // Mock data - replace with actual API call
      setTimeout(() => {
        setAlerts([
          {
            id: '1',
            type: 'health_reminder',
            title: 'Health Check Reminder',
            message: 'It\'s time for your monthly health checkup. Please schedule an appointment with your doctor.',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            priority: 'medium',
            status: 'unread',
            channel: 'sms'
          },
          {
            id: '2',
            type: 'medication_reminder',
            title: 'Medication Reminder',
            message: 'Don\'t forget to take your prescribed medication. Next dose is due in 2 hours.',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
            priority: 'high',
            status: 'read',
            channel: 'ivr'
          },
          {
            id: '3',
            type: 'appointment',
            title: 'Appointment Confirmation',
            message: 'Your appointment with Dr. Rajesh Kumar is confirmed for tomorrow at 10:00 AM.',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
            priority: 'low',
            status: 'read',
            channel: 'sms'
          },
          {
            id: '4',
            type: 'health_warning',
            title: 'Health Warning',
            message: 'Based on your recent health data, we recommend consulting a cardiologist for further evaluation.',
            timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
            priority: 'high',
            status: 'unread',
            channel: 'sms'
          }
        ])
        setLoading(false)
      }, 1000)
    }

    loadAlerts()
  }, [])

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.message.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterType === 'all' || alert.type === filterType
    
    return matchesSearch && matchesFilter
  })

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-400 bg-red-500/10 border-red-500/20'
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
      case 'low':
        return 'text-green-400 bg-green-500/10 border-green-500/20'
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20'
    }
  }

  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'sms':
        return <MessageSquare className="h-4 w-4" />
      case 'ivr':
        return <Phone className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'health_reminder':
        return <CheckCircle className="h-5 w-5 text-blue-400" />
      case 'medication_reminder':
        return <Clock className="h-5 w-5 text-green-400" />
      case 'appointment':
        return <CheckCircle className="h-5 w-5 text-purple-400" />
      case 'health_warning':
        return <AlertTriangle className="h-5 w-5 text-red-400" />
      default:
        return <Bell className="h-5 w-5 text-gray-400" />
    }
  }

  const markAsRead = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, status: 'read' } : alert
    ))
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
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Bell className="h-8 w-8 text-primary-400 mr-3" />
            {t('myAlerts')}
          </h1>
          <p className="mt-2 text-dark-300">
            Stay informed about your health with important alerts and reminders
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-400">
            {alerts.filter(a => a.status === 'unread').length}
          </div>
          <div className="text-sm text-dark-300">Unread Alerts</div>
        </div>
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
              placeholder="Search alerts..."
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
              <option value="health_reminder">Health Reminders</option>
              <option value="medication_reminder">Medication Reminders</option>
              <option value="appointment">Appointments</option>
              <option value="health_warning">Health Warnings</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Alerts List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredAlerts.length === 0 ? (
          <div className="card text-center py-12">
            <Bell className="h-16 w-16 text-dark-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">{t('noAlerts')}</h3>
            <p className="text-dark-400">
              {searchTerm || filterType !== 'all' 
                ? 'No alerts match your search criteria.'
                : 'You have no alerts at the moment.'
              }
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={`card hover:bg-dark-700/50 transition-colors cursor-pointer ${
                alert.status === 'unread' ? 'border-l-4 border-l-primary-500' : ''
              }`}
              onClick={() => markAsRead(alert.id)}
            >
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-dark-700 rounded-lg">
                  {getTypeIcon(alert.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white">{alert.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(alert.priority)}`}>
                        {alert.priority}
                      </span>
                      {alert.status === 'unread' && (
                        <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-dark-300 mb-3">{alert.message}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4 text-dark-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatDateTime(alert.timestamp)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {getChannelIcon(alert.channel)}
                        <span className="capitalize">{alert.channel}</span>
                      </div>
                    </div>
                    
                    <div className="text-xs text-dark-500">
                      {alert.status === 'unread' ? 'Click to mark as read' : 'Read'}
                    </div>
                  </div>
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
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-400 mb-1">{alerts.length}</div>
          <div className="text-sm text-dark-300">Total Alerts</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-400 mb-1">
            {alerts.filter(a => a.status === 'unread').length}
          </div>
          <div className="text-sm text-dark-300">Unread</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-red-400 mb-1">
            {alerts.filter(a => a.priority === 'high').length}
          </div>
          <div className="text-sm text-dark-300">High Priority</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-400 mb-1">
            {alerts.filter(a => a.channel === 'sms').length}
          </div>
          <div className="text-sm text-dark-300">SMS Alerts</div>
        </div>
      </motion.div>

      {/* Alert Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card bg-gradient-to-r from-primary-500/10 to-blue-500/10 border-primary-500/20"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Alert Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-dark-300">
          <div>
            <h4 className="font-medium text-white mb-2">Notification Channels:</h4>
            <ul className="space-y-1">
              <li>• SMS alerts for important health reminders</li>
              <li>• IVR calls for critical health warnings</li>
              <li>• In-app notifications for all alerts</li>
              <li>• Email summaries (coming soon)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Alert Types:</h4>
            <ul className="space-y-1">
              <li>• Health check reminders</li>
              <li>• Medication reminders</li>
              <li>• Appointment notifications</li>
              <li>• Health risk warnings</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Alerts
