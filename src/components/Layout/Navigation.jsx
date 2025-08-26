import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, X, User, Calendar, BookOpen, Activity } from 'lucide-react'

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navigationItems = [
    { name: 'Home', path: '/', icon: Heart },
    { name: 'Dashboard', path: '/dashboard', icon: Activity },
    { name: 'Resources', path: '/resources', icon: BookOpen },
    { name: 'Consultation', path: '/consultation', icon: Calendar },
  ]

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="bg-black-950 border-b border-neutral-800 shadow-elevation-2 sticky top-0 z-50 backdrop-blur-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-golden-500 to-golden-600 rounded-xl flex items-center justify-center shadow-golden">
              <Heart className="w-6 h-6 text-neutral-900" />
            </div>
            <span className="text-xl font-bold text-gradient-golden">
              DiabetesReversal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-golden-950 text-golden-400 font-medium border border-golden-800'
                    : 'text-neutral-400 hover:text-golden-400 hover:bg-black-900'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className="btn-ghost"
            >
              <User className="w-4 h-4 mr-2" />
              Login
            </Link>
            <Link
              to="/register"
              className="btn-primary"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-400 hover:text-golden-400 hover:bg-black-900 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-neutral-800 py-4 animate-fade-in">
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-golden-950 text-golden-400 font-medium border border-golden-800'
                      : 'text-neutral-400 hover:text-golden-400 hover:bg-black-900'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
              <div className="pt-4 border-t border-neutral-800 space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3 text-neutral-400 hover:text-golden-400 hover:bg-black-900 rounded-lg transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
