import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Upload, 
  Bell, 
  Brain, 
  Heart, 
  Activity,
  TrendingUp,
  Users,
  AlertTriangle,
  Calendar,
  ArrowRight
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'
import { formatDate } from '../utils/helpers'

const Dashboard = () => {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [stats, setStats] = useState({
    totalRecords: 0,
    recentUploads: 0,
    alertsCount: 0,
    healthScore: 85
  })
  const [recentActivity, setRecentActivity] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading dashboard data
    const loadDashboardData = async () => {
      setLoading(true)
      
      // Mock data - replace with actual API calls
      setTimeout(() => {
        setStats({
          totalRecords: 12,
          recentUploads: 3,
          alertsCount: 2,
          healthScore: 85
        })
        
        setRecentActivity([
          {
            id: 1,
            type: 'upload',
            message: 'Health record uploaded',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            icon: Upload
          },
          {
            id: 2,
            type: 'alert',
            message: 'Health check reminder',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
            icon: Bell
          },
          {
            id: 3,
            type: 'prediction',
            message: 'Heart disease risk assessment completed',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
            icon: Brain
          }
        ])
        
        setLoading(false)
      }, 1000)
    }

    loadDashboardData()
  }, [])

  const quickActions = [
    {
      title: t('uploadHealthRecord'),
      description: 'Upload prescription or health documents',
      icon: Upload,
      href: '/upload-health-record',
      color: 'bg-primary-600'
    },
    {
      title: t('viewAlerts'),
      description: 'Check health alerts and notifications',
      icon: Bell,
      href: '/alerts',
      color: 'bg-yellow-600'
    },
    {
      title: t('checkHealthStatus'),
      description: 'AI-powered health analysis',
      icon: Brain,
      href: '/ml-models',
      color: 'bg-purple-600'
    },
    {
      title: 'View Records',
      description: 'Browse your health history',
      icon: FileText,
      href: '/health-records',
      color: 'bg-blue-600'
    }
  ]

  const statsCards = [
    {
      title: 'Total Records',
      value: stats.totalRecords,
      icon: FileText,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Recent Uploads',
      value: stats.recentUploads,
      icon: Upload,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10'
    },
    {
      title: 'Active Alerts',
      value: stats.alertsCount,
      icon: AlertTriangle,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10'
    },
    {
      title: 'Health Score',
      value: `${stats.healthScore}%`,
      icon: Activity,
      color: 'text-primary-400',
      bgColor: 'bg-primary-500/10'
    }
  ]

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
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center lg:text-left"
      >
        <h1 className="text-3xl font-bold text-white">
          {t('welcomeBack')}, {user?.name || 'User'}!
        </h1>
        <p className="mt-2 text-dark-300">
          Manage your health records and stay informed about your well-being.
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            className="card hover:bg-dark-700/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-dark-300">{stat.title}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-xl font-semibold text-white mb-6">{t('quickActions')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to={action.href}
                className="block card hover:bg-dark-700/50 transition-all duration-200 group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${action.color}`}>
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-dark-300 mt-1">{action.description}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-dark-400 group-hover:text-primary-400 transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        <div>
          <h2 className="text-xl font-semibold text-white mb-6">{t('recentActivity')}</h2>
          <div className="card">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-dark-700/50 transition-colors"
                >
                  <div className="p-2 bg-dark-700 rounded-lg">
                    <activity.icon className="h-4 w-4 text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{activity.message}</p>
                    <p className="text-xs text-dark-400">{formatDate(activity.timestamp)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Health Insights */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-6">Health Insights</h2>
          <div className="card">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-300">Overall Health Score</span>
                <span className="text-lg font-bold text-primary-400">{stats.healthScore}%</span>
              </div>
              <div className="w-full bg-dark-700 rounded-full h-2">
                <div 
                  className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${stats.healthScore}%` }}
                ></div>
              </div>
              
              <div className="pt-4 border-t border-dark-700">
                <div className="flex items-center space-x-2 text-sm text-dark-300">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span>Health trend: Improving</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-dark-300 mt-2">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  <span>Next checkup: In 2 weeks</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard
