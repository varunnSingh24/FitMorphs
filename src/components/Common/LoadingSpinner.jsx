import React from 'react'
import { Heart } from 'lucide-react'

const LoadingSpinner = ({ message = "Loading...", fullScreen = true }) => {
  const content = (
    <div className="flex flex-col items-center justify-center space-y-4">
      {/* Logo with pulsing animation */}
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-trust-500 rounded-2xl flex items-center justify-center animate-pulse-health">
          <Heart className="w-8 h-8 text-white" />
        </div>
        
        {/* Spinning ring */}
        <div className="absolute inset-0 w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-2xl animate-spin"></div>
      </div>
      
      {/* Loading text */}
      <div className="text-center">
        <p className="text-lg font-medium text-neutral-900 mb-2">{message}</p>
        <p className="text-sm text-neutral-600">Preparing your health dashboard</p>
      </div>
      
      {/* Progress dots */}
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  )

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-trust-50 flex items-center justify-center">
        <div className="text-center">
          {content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center p-8">
      {content}
    </div>
  )
}

// Skeleton loader for content areas
export const SkeletonLoader = ({ lines = 3, className = "" }) => {
  return (
    <div className={`animate-pulse space-y-3 ${className}`} role="status" aria-label="Loading content">
      {Array.from({ length: lines }, (_, index) => (
        <div
          key={index}
          className={`h-4 bg-neutral-200 rounded ${
            index === lines - 1 ? 'w-2/3' : 'w-full'
          }`}
        />
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  )
}

// Card skeleton for dashboard tiles
export const CardSkeleton = () => {
  return (
    <div className="card p-6 animate-pulse" role="status" aria-label="Loading card">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-neutral-200 rounded-xl"></div>
        <div className="w-16 h-6 bg-neutral-200 rounded"></div>
      </div>
      <div className="w-20 h-4 bg-neutral-200 rounded mb-2"></div>
      <div className="w-24 h-8 bg-neutral-200 rounded mb-2"></div>
      <div className="w-16 h-6 bg-neutral-200 rounded"></div>
      <span className="sr-only">Loading health metric...</span>
    </div>
  )
}

export default LoadingSpinner
