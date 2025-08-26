import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  Activity, 
  Heart, 
  Target,
  Calendar,
  Clock,
  Award,
  AlertCircle,
  CheckCircle,
  Plus,
  Settings,
  Download,
  RefreshCw,
  BarChart3
} from 'lucide-react'
import HealthCharts from '../components/Charts/HealthCharts'

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')
  const [showCharts, setShowCharts] = useState(false)

  // Mock user data
  const userData = {
    name: "Sarah Johnson",
    avatar: "SJ",
    joinDate: "March 2024",
    currentStreak: 28,
    programProgress: 75
  }

  const healthMetrics = [
    {
      title: "Blood Sugar",
      value: "92 mg/dL",
      trend: "down",
      change: "-18%",
      status: "excellent",
      icon: Activity,
      color: "success"
    },
    {
      title: "Weight",
      value: "155 lbs",
      trend: "down", 
      change: "-15 lbs",
      status: "on-track",
      icon: Target,
      color: "primary"
    },
    {
      title: "HbA1c",
      value: "5.8%",
      trend: "down",
      change: "-3.4%",
      status: "excellent",
      icon: Heart,
      color: "success"
    },
    {
      title: "Activity",
      value: "8,542 steps",
      trend: "up",
      change: "+12%",
      status: "good",
      icon: Activity,
      color: "trust"
    }
  ]

  const todaysTasks = [
    { id: 1, title: "Log morning blood sugar", completed: true, time: "8:00 AM" },
    { id: 2, title: "Complete 30-min walk", completed: true, time: "10:00 AM" },
    { id: 3, title: "Log lunch meal", completed: false, time: "12:30 PM" },
    { id: 4, title: "Medication reminder", completed: false, time: "2:00 PM" },
    { id: 5, title: "Evening blood sugar", completed: false, time: "7:00 PM" }
  ]

  const recentReadings = [
    { time: "Morning", value: 88, status: "excellent" },
    { time: "Afternoon", value: 110, status: "good" },
    { time: "Evening", value: 95, status: "excellent" },
    { time: "Bedtime", value: 102, status: "good" }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'success'
      case 'good': return 'primary'
      case 'moderate': return 'warning'
      case 'needs-attention': return 'critical'
      default: return 'neutral'
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-trust-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                {userData.avatar}
              </div>
              <div>
                <h1 className="heading-md">Welcome back, {userData.name}!</h1>
                <p className="text-neutral-600">
                  Member since {userData.joinDate} • {userData.currentStreak} day streak 🔥
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="input-field w-auto"
                aria-label="Select time period"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              <button 
                className="btn-ghost p-2"
                aria-label="Refresh data"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button 
                className="btn-ghost p-2"
                aria-label="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-6 bg-white rounded-xl p-6 shadow-elevation-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-neutral-900">Program Progress</h3>
              <span className="text-primary-600 font-semibold">{userData.programProgress}%</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-3" role="progressbar" aria-valuenow={userData.programProgress} aria-valuemin="0" aria-valuemax="100">
              <div 
                className="bg-gradient-to-r from-primary-500 to-trust-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${userData.programProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-neutral-600 mt-2">
              Excellent progress! You're on track to complete your diabetes reversal program.
            </p>
          </div>
        </div>

        {/* Health Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {healthMetrics.map((metric, index) => (
            <div key={index} className="card p-6 hover:shadow-elevation-2 transition-all duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${metric.color}-100 rounded-xl flex items-center justify-center`}>
                  <metric.icon className={`w-6 h-6 text-${metric.color}-600`} aria-hidden="true" />
                </div>
                <div className={`flex items-center space-x-1 text-sm font-medium ${
                  metric.trend === 'up' ? 'text-success-600' : 'text-success-600'
                }`}>
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{metric.change}</span>
                </div>
              </div>
              
              <h3 className="text-sm text-neutral-600 mb-1">{metric.title}</h3>
              <p className="text-2xl font-bold text-neutral-900 mb-2">{metric.value}</p>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium status-${metric.status}`}>
                {metric.status === 'excellent' || metric.status === 'good' ? (
                  <CheckCircle className="w-3 h-3 mr-1" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-3 h-3 mr-1" aria-hidden="true" />
                )}
                {metric.status.replace('-', ' ')}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Toggle */}
        <div className="mb-8">
          <button
            onClick={() => setShowCharts(!showCharts)}
            className="btn-secondary flex items-center space-x-2"
            aria-expanded={showCharts}
            aria-controls="health-charts"
          >
            <BarChart3 className="w-5 h-5" />
            <span>{showCharts ? 'Hide' : 'Show'} Detailed Charts</span>
          </button>
        </div>

        {/* Health Charts */}
        {showCharts && (
          <div id="health-charts" className="mb-8">
            <HealthCharts />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Tasks */}
          <div className="lg:col-span-1">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="heading-sm">Today's Tasks</h3>
                <button 
                  className="btn-ghost p-2"
                  aria-label="Add new task"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4" role="list">
                {todaysTasks.map((task) => (
                  <div key={task.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors" role="listitem">
                    <button 
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        task.completed 
                          ? 'bg-success-500 border-success-500' 
                          : 'border-neutral-300 hover:border-primary-500'
                      }`}
                      aria-label={`Mark ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
                    >
                      {task.completed && <CheckCircle className="w-3 h-3 text-white" />}
                    </button>
                    <div className="flex-1">
                      <p className={`text-sm ${task.completed ? 'text-neutral-500 line-through' : 'text-neutral-900'}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-neutral-500">{task.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-neutral-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Completed</span>
                  <span className="font-semibold text-success-600">
                    {todaysTasks.filter(task => task.completed).length}/{todaysTasks.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Blood Sugar Readings */}
          <div className="lg:col-span-2">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="heading-sm">Today's Blood Sugar</h3>
                <div className="flex items-center space-x-2">
                  <button 
                    className="btn-ghost text-sm"
                    aria-label="Export blood sugar data"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </button>
                  <button 
                    className="btn-primary text-sm"
                    aria-label="Add new blood sugar reading"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Reading
                  </button>
                </div>
              </div>

              {/* Readings Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {recentReadings.map((reading, index) => (
                  <div key={index} className="text-center p-4 rounded-xl bg-neutral-50">
                    <p className="text-sm text-neutral-600 mb-1">{reading.time}</p>
                    <p className="text-xl font-bold text-neutral-900 mb-2">{reading.value}</p>
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium status-${reading.status}`}>
                      <div className={`w-2 h-2 rounded-full mr-1 bg-${getStatusColor(reading.status)}-500`}></div>
                      {reading.status}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart Placeholder */}
              <div className="bg-gradient-to-br from-neutral-50 to-primary-25 rounded-xl p-8 text-center">
                <Activity className="w-12 h-12 text-primary-400 mx-auto mb-4" />
                <h4 className="font-semibold text-neutral-900 mb-2">Interactive Charts Available</h4>
                <p className="text-sm text-neutral-600 mb-4">
                  Click "Show Detailed Charts" above to view comprehensive glucose trends and analytics.
                </p>
                <button
                  onClick={() => setShowCharts(true)}
                  className="btn-primary text-sm"
                >
                  View Charts
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Heart, label: "Log Medication", color: "critical", action: "Log medication" },
            { icon: Target, label: "Track Weight", color: "primary", action: "Track weight" },
            { icon: Calendar, label: "Book Appointment", color: "trust", action: "Book appointment" },
            { icon: Award, label: "View Progress", color: "success", action: "View progress" }
          ].map((action, index) => (
            <button 
              key={index}
              className="card p-6 hover:shadow-elevation-2 transition-all duration-200 text-center"
              aria-label={action.action}
            >
              <div className={`w-12 h-12 bg-${action.color}-100 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <action.icon className={`w-6 h-6 text-${action.color}-600`} aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-neutral-900">{action.label}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
