import React, { useState } from 'react'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { Calendar, TrendingUp, Target, Activity } from 'lucide-react'

const HealthCharts = () => {
  const [activeChart, setActiveChart] = useState('bloodSugar')
  const [timeRange, setTimeRange] = useState('7d')

  // Mock data for blood sugar levels
  const bloodSugarData = [
    { date: 'Mon', morning: 88, afternoon: 110, evening: 95, bedtime: 102, target: 100 },
    { date: 'Tue', morning: 92, afternoon: 115, evening: 98, bedtime: 105, target: 100 },
    { date: 'Wed', morning: 85, afternoon: 108, evening: 93, bedtime: 99, target: 100 },
    { date: 'Thu', morning: 90, afternoon: 112, evening: 96, bedtime: 103, target: 100 },
    { date: 'Fri', morning: 87, afternoon: 106, evening: 91, bedtime: 97, target: 100 },
    { date: 'Sat', morning: 89, afternoon: 109, evening: 94, bedtime: 101, target: 100 },
    { date: 'Sun', morning: 86, afternoon: 107, evening: 92, bedtime: 98, target: 100 }
  ]

  // Weight tracking data
  const weightData = [
    { week: 'Week 1', weight: 185, target: 155 },
    { week: 'Week 2', weight: 183, target: 155 },
    { week: 'Week 3', weight: 180, target: 155 },
    { week: 'Week 4', weight: 178, target: 155 },
    { week: 'Week 5', weight: 175, target: 155 },
    { week: 'Week 6', weight: 172, target: 155 },
    { week: 'Week 7', weight: 170, target: 155 },
    { week: 'Week 8', weight: 167, target: 155 },
    { week: 'Week 9', weight: 165, target: 155 },
    { week: 'Week 10', weight: 162, target: 155 },
    { week: 'Week 11', weight: 160, target: 155 },
    { week: 'Week 12', weight: 158, target: 155 },
    { week: 'Week 13', weight: 156, target: 155 },
    { week: 'Week 14', weight: 155, target: 155 }
  ]

  // Activity data
  const activityData = [
    { day: 'Mon', steps: 8542, calories: 320, exercise: 45 },
    { day: 'Tue', steps: 9234, calories: 380, exercise: 60 },
    { day: 'Wed', steps: 7890, calories: 290, exercise: 30 },
    { day: 'Thu', steps: 10150, calories: 420, exercise: 75 },
    { day: 'Fri', steps: 8876, calories: 350, exercise: 50 },
    { day: 'Sat', steps: 11200, calories: 480, exercise: 90 },
    { day: 'Sun', steps: 9560, calories: 390, exercise: 65 }
  ]

  // HbA1c progress data
  const hbA1cData = [
    { month: 'Jan', value: 9.2, normal: 5.7 },
    { month: 'Feb', value: 8.8, normal: 5.7 },
    { month: 'Mar', value: 8.3, normal: 5.7 },
    { month: 'Apr', value: 7.9, normal: 5.7 },
    { month: 'May', value: 7.4, normal: 5.7 },
    { month: 'Jun', value: 6.8, normal: 5.7 },
    { month: 'Jul', value: 6.3, normal: 5.7 },
    { month: 'Aug', value: 5.8, normal: 5.7 }
  ]

  // Nutrition breakdown
  const nutritionData = [
    { name: 'Carbs', value: 45, color: '#f59e0b' },
    { name: 'Protein', value: 30, color: '#10b981' },
    { name: 'Fat', value: 25, color: '#3b82f6' }
  ]

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-elevation-2 border border-neutral-200">
          <p className="font-semibold text-neutral-900 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
              {entry.name.includes('Sugar') || entry.name.includes('HbA1c') ? ' mg/dL' : 
               entry.name.includes('Weight') ? ' lbs' : 
               entry.name.includes('Steps') ? '' : ''}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const chartTypes = [
    { id: 'bloodSugar', name: 'Blood Sugar', icon: Activity },
    { id: 'weight', name: 'Weight Progress', icon: Target },
    { id: 'activity', name: 'Daily Activity', icon: Activity },
    { id: 'hbA1c', name: 'HbA1c Trend', icon: TrendingUp }
  ]

  const renderChart = () => {
    switch (activeChart) {
      case 'bloodSugar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={bloodSugarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="date" stroke="#737373" />
              <YAxis stroke="#737373" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="morning" 
                stroke="#14b8a6" 
                strokeWidth={3}
                dot={{ fill: '#14b8a6', strokeWidth: 2, r: 4 }}
                name="Morning"
              />
              <Line 
                type="monotone" 
                dataKey="afternoon" 
                stroke="#f59e0b" 
                strokeWidth={3}
                dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                name="Afternoon"
              />
              <Line 
                type="monotone" 
                dataKey="evening" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                name="Evening"
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#ef4444" 
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
                name="Target"
              />
            </LineChart>
          </ResponsiveContainer>
        )

      case 'weight':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="week" stroke="#737373" />
              <YAxis stroke="#737373" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="weight"
                stroke="#14b8a6"
                fill="#14b8a6"
                fillOpacity={0.3}
                strokeWidth={3}
                name="Actual Weight"
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#ef4444" 
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
                name="Target Weight"
              />
            </AreaChart>
          </ResponsiveContainer>
        )

      case 'activity':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="day" stroke="#737373" />
              <YAxis stroke="#737373" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="steps" fill="#14b8a6" name="Steps" />
              <Bar dataKey="exercise" fill="#3b82f6" name="Exercise (min)" />
            </BarChart>
          </ResponsiveContainer>
        )

      case 'hbA1c':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={hbA1cData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="month" stroke="#737373" />
              <YAxis stroke="#737373" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#14b8a6"
                fill="#14b8a6"
                fillOpacity={0.3}
                strokeWidth={3}
                name="HbA1c Level"
              />
              <Line 
                type="monotone" 
                dataKey="normal" 
                stroke="#22c55e" 
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
                name="Normal Range"
              />
            </LineChart>
          </ResponsiveContainer>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Chart Selection */}
      <div className="flex flex-wrap gap-3">
        {chartTypes.map((chart) => (
          <button
            key={chart.id}
            onClick={() => setActiveChart(chart.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              activeChart === chart.id
                ? 'bg-primary-600 text-white shadow-health'
                : 'bg-white text-neutral-600 hover:bg-neutral-50 border border-neutral-200'
            }`}
          >
            <chart.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{chart.name}</span>
          </button>
        ))}
      </div>

      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <h3 className="heading-sm">
          {chartTypes.find(c => c.id === activeChart)?.name || 'Health Trends'}
        </h3>
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="input-field w-auto"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 3 months</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Main Chart */}
      <div className="card p-6">
        {renderChart()}
      </div>

      {/* Nutrition Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h4 className="heading-sm mb-4">Today's Nutrition Breakdown</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={nutritionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {nutritionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats Summary */}
        <div className="card p-6">
          <h4 className="heading-sm mb-4">Weekly Summary</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-success-50 rounded-lg">
              <span className="text-success-800 font-medium">Average Blood Sugar</span>
              <span className="text-success-600 font-bold">96 mg/dL</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-primary-50 rounded-lg">
              <span className="text-primary-800 font-medium">Weight Change</span>
              <span className="text-primary-600 font-bold">-2.5 lbs</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-trust-50 rounded-lg">
              <span className="text-trust-800 font-medium">Daily Steps Avg</span>
              <span className="text-trust-600 font-bold">9,350</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-warning-50 rounded-lg">
              <span className="text-warning-800 font-medium">Exercise Time</span>
              <span className="text-warning-600 font-bold">59 min/day</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HealthCharts
