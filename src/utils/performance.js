import { lazy } from 'react'

// Lazy load pages for better performance
export const LazyLandingPage = lazy(() => import('../pages/LandingPage'))
export const LazyDashboard = lazy(() => import('../pages/Dashboard'))
export const LazyResources = lazy(() => import('../pages/Resources'))
export const LazyConsultation = lazy(() => import('../pages/Consultation'))
export const LazyLogin = lazy(() => import('../pages/Login'))
export const LazyRegister = lazy(() => import('../pages/Register'))

// Image optimization utility
export const optimizeImage = (src, width, height, quality = 85) => {
  // In a real app, this would interface with an image optimization service
  return `${src}?w=${width}&h=${height}&q=${quality}&auto=format`
}

// Debounce utility for search and form inputs
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Throttle utility for scroll events
export const throttle = (func, limit) => {
  let inThrottle
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Intersection Observer hook for lazy loading
export const useIntersectionObserver = (callback, options = {}) => {
  const defaultOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
    ...options
  }

  const observer = new IntersectionObserver(callback, defaultOptions)
  
  return {
    observe: (element) => observer.observe(element),
    unobserve: (element) => observer.unobserve(element),
    disconnect: () => observer.disconnect()
  }
}

// Performance monitoring
export const measurePerformance = (name, fn) => {
  return async (...args) => {
    const start = performance.now()
    try {
      const result = await fn(...args)
      const end = performance.now()
      console.log(`${name} took ${end - start} milliseconds`)
      return result
    } catch (error) {
      const end = performance.now()
      console.error(`${name} failed after ${end - start} milliseconds:`, error)
      throw error
    }
  }
}

// Memory management
export const cleanupResources = () => {
  // Clear any global listeners or timers
  // In a real app, this would clean up subscriptions, websockets, etc.
  if (window.performanceCleanup) {
    window.performanceCleanup.forEach(cleanup => cleanup())
    window.performanceCleanup = []
  }
}

// Bundle size monitoring
export const reportBundleSize = () => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Bundle analysis available at build time')
  }
}

// Preload critical resources
export const preloadCriticalResources = () => {
  const criticalAssets = [
    '/fonts/inter.woff2',
    '/images/hero-bg.webp'
  ]

  criticalAssets.forEach(asset => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.href = asset
    link.as = asset.includes('.woff') ? 'font' : 'image'
    if (link.as === 'font') {
      link.crossOrigin = 'anonymous'
    }
    document.head.appendChild(link)
  })
}

// Service Worker registration for caching
export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration)
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError)
        })
    })
  }
}

export default {
  LazyLandingPage,
  LazyDashboard,
  LazyResources,
  LazyConsultation,
  LazyLogin,
  LazyRegister,
  optimizeImage,
  debounce,
  throttle,
  useIntersectionObserver,
  measurePerformance,
  cleanupResources,
  reportBundleSize,
  preloadCriticalResources,
  registerServiceWorker
}
