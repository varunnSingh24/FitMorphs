import React, { createContext, useContext, useEffect, useState } from 'react'

const AccessibilityContext = createContext()

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider')
  }
  return context
}

export const AccessibilityProvider = ({ children }) => {
  const [preferences, setPreferences] = useState({
    reducedMotion: false,
    highContrast: false,
    largeFonts: false,
    screenReader: false
  })

  useEffect(() => {
    // Check for system preferences
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPreferences(prev => ({
      ...prev,
      reducedMotion: mediaQuery.matches
    }))

    // Listen for changes
    const handleChange = (e) => {
      setPreferences(prev => ({
        ...prev,
        reducedMotion: e.matches
      }))
    }

    mediaQuery.addListener(handleChange)
    return () => mediaQuery.removeListener(handleChange)
  }, [])

  useEffect(() => {
    // Apply accessibility preferences to document
    const root = document.documentElement

    if (preferences.reducedMotion) {
      root.style.setProperty('--animation-duration', '0s')
      root.style.setProperty('--transition-duration', '0s')
    } else {
      root.style.removeProperty('--animation-duration')
      root.style.removeProperty('--transition-duration')
    }

    if (preferences.highContrast) {
      root.classList.add('high-contrast')
    } else {
      root.classList.remove('high-contrast')
    }

    if (preferences.largeFonts) {
      root.classList.add('large-fonts')
    } else {
      root.classList.remove('large-fonts')
    }
  }, [preferences])

  const updatePreference = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const value = {
    preferences,
    updatePreference
  }

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  )
}

// Hook for focus management
export const useFocusManagement = () => {
  const focusElement = (selector) => {
    const element = document.querySelector(selector)
    if (element) {
      element.focus()
    }
  }

  const focusFirst = (container) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    if (focusableElements.length > 0) {
      focusableElements[0].focus()
    }
  }

  const trapFocus = (container) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault()
            firstElement.focus()
          }
        }
      }
    }

    container.addEventListener('keydown', handleKeyDown)
    return () => container.removeEventListener('keydown', handleKeyDown)
  }

  return { focusElement, focusFirst, trapFocus }
}

// Hook for keyboard navigation
export const useKeyboardNavigation = () => {
  const handleArrowNavigation = (e, items, currentIndex, onSelect) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        const nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0
        onSelect(nextIndex)
        break
      case 'ArrowUp':
        e.preventDefault()
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1
        onSelect(prevIndex)
        break
      case 'Home':
        e.preventDefault()
        onSelect(0)
        break
      case 'End':
        e.preventDefault()
        onSelect(items.length - 1)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        // Handle selection
        break
    }
  }

  return { handleArrowNavigation }
}

// Screen reader announcements
export const announceToScreenReader = (message, priority = 'polite') => {
  const announcement = document.createElement('div')
  announcement.setAttribute('aria-live', priority)
  announcement.setAttribute('aria-atomic', 'true')
  announcement.className = 'sr-only'
  announcement.textContent = message

  document.body.appendChild(announcement)

  setTimeout(() => {
    document.body.removeChild(announcement)
  }, 1000)
}

export default AccessibilityProvider
