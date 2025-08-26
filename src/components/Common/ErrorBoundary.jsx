import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    })

    // Log error to monitoring service in production
    if (process.env.NODE_ENV === 'production') {
      console.error('Error caught by boundary:', error, errorInfo)
      // Here you would send to error reporting service like Sentry
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  handleGoHome = () => {
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            <div className="card p-8">
              <div className="w-16 h-16 bg-critical-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-8 h-8 text-critical-600" />
              </div>
              
              <h1 className="heading-lg mb-4">Something went wrong</h1>
              <p className="body-base text-neutral-600 mb-6">
                We apologize for the inconvenience. The application encountered an unexpected error.
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={this.handleRetry}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  <RefreshCw className="w-5 h-5 mr-2" />
                  Try Again
                </button>
                
                <button
                  onClick={this.handleGoHome}
                  className="btn-outline w-full flex items-center justify-center"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Go to Homepage
                </button>
              </div>
              
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-6 p-4 bg-neutral-100 rounded-lg text-left">
                  <summary className="cursor-pointer font-medium text-neutral-900 mb-2">
                    Error Details (Development Only)
                  </summary>
                  <pre className="text-xs text-critical-600 overflow-auto">
                    {this.state.error.toString()}
                    {this.state.errorInfo.componentStack}
                  </pre>
                </details>
              )}
            </div>
            
            {/* Contact Support */}
            <div className="mt-6 text-sm text-neutral-600">
              <p>
                If this problem persists, please{' '}
                <a 
                  href="mailto:support@diabetesreversal.com" 
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  contact our support team
                </a>
              </p>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
