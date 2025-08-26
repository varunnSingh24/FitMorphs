import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { 
  Eye, 
  EyeOff, 
  Heart, 
  Mail, 
  Lock, 
  User,
  Calendar,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Shield,
  Check
} from 'lucide-react'

const Register = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  
  const { register, handleSubmit, formState: { errors }, watch, trigger } = useForm()
  const watchPassword = watch('password')

  const passwordRequirements = [
    { test: (pwd) => pwd && pwd.length >= 8, label: 'At least 8 characters' },
    { test: (pwd) => pwd && /[A-Z]/.test(pwd), label: 'One uppercase letter' },
    { test: (pwd) => pwd && /[a-z]/.test(pwd), label: 'One lowercase letter' },
    { test: (pwd) => pwd && /\d/.test(pwd), label: 'One number' },
    { test: (pwd) => pwd && /[!@#$%^&*(),.?":{}|<>]/.test(pwd), label: 'One special character' }
  ]

  const onSubmit = async (data) => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock successful registration
      console.log('Registration data:', data)
      
      // Move to step 3 (success)
      setCurrentStep(3)
      
      // Redirect to dashboard after delay
      setTimeout(() => {
        navigate('/dashboard')
      }, 3000)
    } catch (error) {
      console.error('Registration error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const nextStep = async () => {
    const isValid = await trigger(['firstName', 'lastName', 'email', 'dateOfBirth'])
    if (isValid) {
      setCurrentStep(2)
    }
  }

  const prevStep = () => {
    setCurrentStep(1)
  }

  const handleGoogleSignup = () => {
    console.log('Google signup clicked')
    // Implement Google OAuth signup
  }

  const handleAppleSignup = () => {
    console.log('Apple signup clicked')
    // Implement Apple ID signup
  }

  if (currentStep === 3) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success-50 via-white to-primary-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="card p-8">
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-success-600" />
            </div>
            <h2 className="heading-lg mb-4">Welcome to DiabetesReversal!</h2>
            <p className="body-base text-neutral-600 mb-6">
              Your account has been created successfully. You'll be redirected to your dashboard shortly.
            </p>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-trust-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-trust-500 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gradient-health">
              DiabetesReversal
            </span>
          </Link>
          
          <h2 className="heading-lg">Start Your Health Journey</h2>
          <p className="body-base text-neutral-600 max-w-sm mx-auto">
            Create your account to access personalized diabetes reversal programs
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep >= 1 ? 'bg-primary-600 text-white' : 'bg-neutral-200 text-neutral-600'
            }`}>
              {currentStep > 1 ? <Check className="w-4 h-4" /> : '1'}
            </div>
            <div className={`w-8 h-0.5 ${currentStep >= 2 ? 'bg-primary-600' : 'bg-neutral-200'}`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep >= 2 ? 'bg-primary-600 text-white' : 'bg-neutral-200 text-neutral-600'
            }`}>
              2
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <div className="card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {currentStep === 1 && (
              <>
                {/* Personal Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-2">
                      First Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-neutral-400" />
                      </div>
                      <input
                        id="firstName"
                        type="text"
                        autoComplete="given-name"
                        {...register('firstName', {
                          required: 'First name is required',
                          minLength: {
                            value: 2,
                            message: 'First name must be at least 2 characters'
                          }
                        })}
                        className={`input-field pl-10 ${errors.firstName ? 'input-error' : ''}`}
                        placeholder="First name"
                      />
                    </div>
                    {errors.firstName && (
                      <div className="mt-1 flex items-center space-x-1 text-critical-600">
                        <AlertCircle className="w-3 h-3" />
                        <span className="text-xs">{errors.firstName.message}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-neutral-700 mb-2">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      autoComplete="family-name"
                      {...register('lastName', {
                        required: 'Last name is required',
                        minLength: {
                          value: 2,
                          message: 'Last name must be at least 2 characters'
                        }
                      })}
                      className={`input-field ${errors.lastName ? 'input-error' : ''}`}
                      placeholder="Last name"
                    />
                    {errors.lastName && (
                      <div className="mt-1 flex items-center space-x-1 text-critical-600">
                        <AlertCircle className="w-3 h-3" />
                        <span className="text-xs">{errors.lastName.message}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-neutral-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      {...register('email', {
                        required: 'Email address is required',
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: 'Please enter a valid email address'
                        }
                      })}
                      className={`input-field pl-10 ${errors.email ? 'input-error' : ''}`}
                      placeholder="Enter your email"
                    />
                  </div>
                  {errors.email && (
                    <div className="mt-2 flex items-center space-x-2 text-critical-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">{errors.email.message}</span>
                    </div>
                  )}
                </div>

                {/* Date of Birth */}
                <div>
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-neutral-700 mb-2">
                    Date of Birth
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-neutral-400" />
                    </div>
                    <input
                      id="dateOfBirth"
                      type="date"
                      {...register('dateOfBirth', {
                        required: 'Date of birth is required',
                        validate: {
                          adult: (value) => {
                            const birthDate = new Date(value)
                            const today = new Date()
                            const age = today.getFullYear() - birthDate.getFullYear()
                            return age >= 18 || 'You must be at least 18 years old'
                          }
                        }
                      })}
                      className={`input-field pl-10 ${errors.dateOfBirth ? 'input-error' : ''}`}
                    />
                  </div>
                  {errors.dateOfBirth && (
                    <div className="mt-2 flex items-center space-x-2 text-critical-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">{errors.dateOfBirth.message}</span>
                    </div>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-neutral-700 mb-2">
                    Gender (Optional)
                  </label>
                  <select
                    id="gender"
                    {...register('gender')}
                    className="input-field"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>

                {/* Continue Button */}
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary w-full flex justify-center items-center"
                >
                  Continue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </>
            )}

            {currentStep === 2 && (
              <>
                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-neutral-400" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      {...register('password', {
                        required: 'Password is required',
                        validate: {
                          length: (value) => value.length >= 8 || 'Password must be at least 8 characters',
                          uppercase: (value) => /[A-Z]/.test(value) || 'Password must contain an uppercase letter',
                          lowercase: (value) => /[a-z]/.test(value) || 'Password must contain a lowercase letter',
                          number: (value) => /\d/.test(value) || 'Password must contain a number',
                          special: (value) => /[!@#$%^&*(),.?":{}|<>]/.test(value) || 'Password must contain a special character'
                        }
                      })}
                      className={`input-field pl-10 pr-10 ${errors.password ? 'input-error' : ''}`}
                      placeholder="Create password"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-neutral-400 hover:text-neutral-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-neutral-400 hover:text-neutral-600" />
                      )}
                    </button>
                  </div>

                  {/* Password Requirements */}
                  <div className="mt-3 space-y-2">
                    {passwordRequirements.map((req, index) => (
                      <div key={index} className={`flex items-center space-x-2 text-sm ${
                        req.test(watchPassword) ? 'text-success-600' : 'text-neutral-500'
                      }`}>
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          req.test(watchPassword) ? 'bg-success-100' : 'bg-neutral-100'
                        }`}>
                          {req.test(watchPassword) ? (
                            <Check className="w-3 h-3 text-success-600" />
                          ) : (
                            <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full" />
                          )}
                        </div>
                        <span>{req.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-neutral-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-neutral-400" />
                    </div>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      {...register('confirmPassword', {
                        required: 'Please confirm your password',
                        validate: (value) => value === watchPassword || 'Passwords do not match'
                      })}
                      className={`input-field pl-10 pr-10 ${errors.confirmPassword ? 'input-error' : ''}`}
                      placeholder="Confirm password"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5 text-neutral-400 hover:text-neutral-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-neutral-400 hover:text-neutral-600" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <div className="mt-2 flex items-center space-x-2 text-critical-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">{errors.confirmPassword.message}</span>
                    </div>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div>
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      {...register('acceptTerms', {
                        required: 'You must accept the terms and conditions'
                      })}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <span className="text-sm text-neutral-700">
                      I agree to the{' '}
                      <Link to="/terms" className="text-primary-600 hover:text-primary-700 font-medium">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy" className="text-primary-600 hover:text-primary-700 font-medium">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                  {errors.acceptTerms && (
                    <div className="mt-2 flex items-center space-x-2 text-critical-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">{errors.acceptTerms.message}</span>
                    </div>
                  )}
                </div>

                {/* Marketing Consent */}
                <div>
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      {...register('marketingConsent')}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <span className="text-sm text-neutral-700">
                      I would like to receive health tips, program updates, and educational content via email
                    </span>
                  </label>
                </div>

                {/* Navigation Buttons */}
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="btn-ghost flex-1"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary flex-1 flex justify-center items-center"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        Create Account
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </form>

          {currentStep === 1 && (
            <>
              {/* Divider */}
              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-neutral-500">Or sign up with</span>
                  </div>
                </div>
              </div>

              {/* Social Signup */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={handleGoogleSignup}
                  className="w-full inline-flex justify-center py-3 px-4 border border-neutral-300 rounded-xl shadow-sm bg-white text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="ml-2">Google</span>
                </button>

                <button
                  onClick={handleAppleSignup}
                  className="w-full inline-flex justify-center py-3 px-4 border border-neutral-300 rounded-xl shadow-sm bg-white text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
                  </svg>
                  <span className="ml-2">Apple</span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Sign In Link */}
        <div className="text-center">
          <p className="text-sm text-neutral-600">
            Already have an account?{' '}
            <Link 
              to="/login" 
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Security Notice */}
        <div className="bg-neutral-50 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-primary-600" />
            <div>
              <p className="text-sm font-medium text-neutral-900">Your Privacy Matters</p>
              <p className="text-xs text-neutral-600">
                HIPAA compliant • End-to-end encryption • Secure data storage
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
