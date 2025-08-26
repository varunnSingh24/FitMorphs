import React, { useState } from 'react'
import { 
  BookOpen, 
  Video, 
  Download, 
  Clock, 
  User, 
  Star,
  Search,
  Filter,
  Play,
  FileText,
  Stethoscope,
  Heart,
  Activity,
  Target,
  Utensils
} from 'lucide-react'

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'all', name: 'All Resources', icon: BookOpen },
    { id: 'nutrition', name: 'Nutrition', icon: Utensils },
    { id: 'exercise', name: 'Exercise', icon: Activity },
    { id: 'medical', name: 'Medical', icon: Stethoscope },
    { id: 'lifestyle', name: 'Lifestyle', icon: Heart },
    { id: 'success', name: 'Success Stories', icon: Target }
  ]

  const articles = [
    {
      id: 1,
      title: "The Science Behind Diabetes Reversal: Latest Research Findings",
      category: "medical",
      type: "article",
      readTime: "12 min",
      author: "Dr. Sarah Chen, Endocrinologist",
      rating: 4.9,
      views: "15,234",
      date: "2024-01-15",
      image: "/api/placeholder/400/240",
      summary: "Comprehensive review of recent clinical studies showing how lifestyle interventions can reverse type 2 diabetes.",
      featured: true
    },
    {
      id: 2,
      title: "Low-Carb Meal Planning for Diabetes Reversal",
      category: "nutrition",
      type: "video",
      readTime: "25 min",
      author: "Chef Maria Rodriguez, RD",
      rating: 4.8,
      views: "23,567",
      date: "2024-01-12",
      image: "/api/placeholder/400/240",
      summary: "Step-by-step guide to creating delicious, diabetes-friendly meals that support blood sugar control."
    },
    {
      id: 3,
      title: "HIIT Workouts for Blood Sugar Control",
      category: "exercise",
      type: "video",
      readTime: "18 min",
      author: "Mike Johnson, Exercise Physiologist",
      rating: 4.7,
      views: "18,992",
      date: "2024-01-10",
      image: "/api/placeholder/400/240",
      summary: "High-intensity interval training routines specifically designed for diabetes management."
    },
    {
      id: 4,
      title: "Understanding HbA1c: What Your Numbers Mean",
      category: "medical",
      type: "article",
      readTime: "8 min",
      author: "Dr. Michael Thompson, MD",
      rating: 4.9,
      views: "31,445",
      date: "2024-01-08",
      image: "/api/placeholder/400/240",
      summary: "Detailed explanation of HbA1c testing and how to interpret your results for better diabetes management."
    },
    {
      id: 5,
      title: "Sarah's Journey: From Diabetic to Diabetes-Free",
      category: "success",
      type: "video",
      readTime: "15 min",
      author: "Patient Success Story",
      rating: 5.0,
      views: "42,123",
      date: "2024-01-05",
      image: "/api/placeholder/400/240",
      summary: "Inspiring transformation story of a 52-year-old teacher who reversed her diabetes in 8 months."
    },
    {
      id: 6,
      title: "Stress Management and Blood Sugar: The Connection",
      category: "lifestyle",
      type: "article",
      readTime: "10 min",
      author: "Dr. Jennifer Lee, Psychologist",
      rating: 4.6,
      views: "12,889",
      date: "2024-01-03",
      image: "/api/placeholder/400/240",
      summary: "How chronic stress affects blood glucose levels and practical techniques for stress reduction."
    }
  ]

  const documents = [
    {
      id: 1,
      title: "Diabetes Reversal Protocol Guide",
      type: "PDF",
      size: "2.4 MB",
      category: "medical",
      downloads: "5,234"
    },
    {
      id: 2,
      title: "Low-Carb Food List & Shopping Guide",
      type: "PDF", 
      size: "1.8 MB",
      category: "nutrition",
      downloads: "8,567"
    },
    {
      id: 3,
      title: "Exercise Routine Templates",
      type: "PDF",
      size: "3.2 MB", 
      category: "exercise",
      downloads: "3,421"
    },
    {
      id: 4,
      title: "Blood Sugar Tracking Sheet",
      type: "Excel",
      size: "245 KB",
      category: "medical",
      downloads: "12,456"
    }
  ]

  const filteredArticles = articles.filter(article => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.author.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const filteredDocuments = documents.filter(doc => {
    const matchesCategory = activeCategory === 'all' || doc.category === activeCategory
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading-lg mb-4">Knowledge Center</h1>
          <p className="body-lg text-neutral-600 max-w-3xl">
            Access evidence-based articles, educational videos, and downloadable resources 
            to support your diabetes reversal journey. All content is reviewed by medical professionals.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Search articles, videos, and resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <button className="btn-ghost">
              <Filter className="w-5 h-5 mr-2" />
              Advanced Filter
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-primary-600 text-white shadow-health'
                    : 'bg-white text-neutral-600 hover:bg-neutral-50 border border-neutral-200'
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        {filteredArticles.find(article => article.featured) && (
          <div className="mb-8">
            <h2 className="heading-md mb-4">Featured Content</h2>
            {(() => {
              const featured = filteredArticles.find(article => article.featured)
              return (
                <div className="card-elevated p-6 lg:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
                          Featured
                        </span>
                        <span className="flex items-center text-sm text-neutral-600">
                          {featured.type === 'video' ? <Video className="w-4 h-4 mr-1" /> : <FileText className="w-4 h-4 mr-1" />}
                          {featured.type}
                        </span>
                      </div>
                      <h3 className="heading-md mb-4">{featured.title}</h3>
                      <p className="body-base text-neutral-600 mb-6">{featured.summary}</p>
                      
                      <div className="flex items-center space-x-6 text-sm text-neutral-600 mb-6">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{featured.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{featured.readTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-warning-400 fill-current" />
                          <span>{featured.rating}</span>
                        </div>
                      </div>
                      
                      <button className="btn-primary">
                        {featured.type === 'video' ? (
                          <>
                            <Play className="w-5 h-5 mr-2" />
                            Watch Video
                          </>
                        ) : (
                          <>
                            <BookOpen className="w-5 h-5 mr-2" />
                            Read Article
                          </>
                        )}
                      </button>
                    </div>
                    
                    <div className="relative">
                      <div className="aspect-video bg-gradient-to-br from-primary-100 to-trust-100 rounded-xl flex items-center justify-center">
                        {featured.type === 'video' ? (
                          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-elevation-2">
                            <Play className="w-8 h-8 text-primary-600 ml-1" />
                          </div>
                        ) : (
                          <FileText className="w-16 h-16 text-primary-600" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })()}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles and Videos */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="heading-md">Articles & Videos</h2>
              <span className="text-sm text-neutral-600">
                {filteredArticles.length} resources found
              </span>
            </div>
            
            <div className="space-y-6">
              {filteredArticles.map((article) => (
                <div key={article.id} className="card p-6 hover:shadow-elevation-2 transition-all duration-200">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="sm:w-48 flex-shrink-0">
                      <div className="aspect-video bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-lg flex items-center justify-center">
                        {article.type === 'video' ? (
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-elevation-1">
                            <Play className="w-6 h-6 text-primary-600 ml-1" />
                          </div>
                        ) : (
                          <FileText className="w-12 h-12 text-neutral-400" />
                        )}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          article.category === 'medical' ? 'bg-trust-100 text-trust-800' :
                          article.category === 'nutrition' ? 'bg-success-100 text-success-800' :
                          article.category === 'exercise' ? 'bg-warning-100 text-warning-800' :
                          article.category === 'lifestyle' ? 'bg-primary-100 text-primary-800' :
                          'bg-neutral-100 text-neutral-800'
                        }`}>
                          {categories.find(c => c.id === article.category)?.name}
                        </span>
                        <span className="flex items-center text-xs text-neutral-500">
                          {article.type === 'video' ? <Video className="w-3 h-3 mr-1" /> : <FileText className="w-3 h-3 mr-1" />}
                          {article.type}
                        </span>
                      </div>
                      
                      <h3 className="font-semibold text-neutral-900 mb-2 hover:text-primary-600 cursor-pointer">
                        {article.title}
                      </h3>
                      <p className="text-sm text-neutral-600 mb-3">{article.summary}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-xs text-neutral-500">
                          <span>{article.author}</span>
                          <span>{article.readTime}</span>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-warning-400 fill-current" />
                            <span>{article.rating}</span>
                          </div>
                        </div>
                        <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                          {article.type === 'video' ? 'Watch' : 'Read'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Downloadable Resources */}
          <div className="lg:col-span-1">
            <h2 className="heading-md mb-6">Downloadable Resources</h2>
            
            <div className="space-y-4">
              {filteredDocuments.map((doc) => (
                <div key={doc.id} className="card p-4 hover:shadow-elevation-1 transition-all duration-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-neutral-900 text-sm truncate">{doc.title}</h4>
                      <p className="text-xs text-neutral-600">{doc.type} • {doc.size}</p>
                      <p className="text-xs text-neutral-500">{doc.downloads} downloads</p>
                    </div>
                    <button className="btn-ghost p-2">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-8 card p-6">
              <h3 className="font-semibold text-neutral-900 mb-4">Resource Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-600">Total Articles</span>
                  <span className="font-semibold text-neutral-900">156</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-600">Video Content</span>
                  <span className="font-semibold text-neutral-900">89</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-600">Downloads</span>
                  <span className="font-semibold text-neutral-900">47</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-600">Medical Reviews</span>
                  <span className="font-semibold text-success-600">✓ Current</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Resources
