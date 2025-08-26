import React, { Suspense, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import AccessibilityProvider from './components/Common/AccessibilityProvider'
import ErrorBoundary from './components/Common/ErrorBoundary'
import LoadingSpinner from './components/Common/LoadingSpinner'
import { 
  LazyLandingPage,
  LazyDashboard,
  LazyResources,
  LazyConsultation,
  LazyLogin,
  LazyRegister,
  preloadCriticalResources,
  registerServiceWorker
} from './utils/performance'

function App() {
  useEffect(() => {
    // Initialize performance optimizations
    preloadCriticalResources()
    registerServiceWorker()

    // Cleanup function
    return () => {
      // Cleanup any global resources when app unmounts
      if (window.performanceCleanup) {
        window.performanceCleanup.forEach(cleanup => cleanup())
      }
    }
  }, [])

  return (
    <ErrorBoundary>
      <AccessibilityProvider>
        <div className="App">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<LazyLandingPage />} />
                <Route path="dashboard" element={<LazyDashboard />} />
                <Route path="resources" element={<LazyResources />} />
                <Route path="consultation" element={<LazyConsultation />} />
                <Route path="login" element={<LazyLogin />} />
                <Route path="register" element={<LazyRegister />} />
              </Route>
            </Routes>
          </Suspense>
        </div>
      </AccessibilityProvider>
    </ErrorBoundary>
  )
}

export default App
