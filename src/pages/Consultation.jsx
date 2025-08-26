import React, { useState } from 'react'
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  ChevronLeft, 
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Video,
  MapPin,
  Stethoscope,
  Heart,
  Star,
  Award
} from 'lucide-react'
import { useForm } from 'react-hook-form'

const Consultation = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedConsultationType, setSelectedConsultationType] = useState('')
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm()

  const consultationTypes = [
    {
      id: 'initial',
      title: 'Initial Consultation',
      duration: '60 minutes',
      price: '$150',
      description: 'Comprehensive health assessment and personalized diabetes reversal plan',
      icon: Stethoscope,
      features: ['Complete health evaluation', 'Personalized meal plan', 'Exercise recommendations', 'Lab review']
    },
    {
      id: 'follow-up',
      title: 'Follow-up Visit',
      duration: '30 minutes', 
      price: '$75',
      description: 'Progress review and plan adjustments',
      icon: Heart,
      features: ['Progress assessment', 'Plan modifications', 'Q&A session', 'Next steps']
    },
    {
      id: 'nutrition',
      title: 'Nutrition Counseling',
      duration: '45 minutes',
      price: '$100',
      description: 'Specialized dietary guidance with registered dietitian',
      icon: User,
      features: ['Meal planning', 'Grocery guidance', 'Recipe suggestions', 'Portion control']
    }
  ]

  const doctors = [
    {
      id: '1',
      name: 'Dr. Sarah Chen',
      specialty: 'Endocrinologist',
      experience: '15 years',
      rating: 4.9,
      reviews: 234,
      image: 'SC',
      availability: ['Mon', 'Tue', 'Wed', 'Thu'],
      bio: 'Board-certified endocrinologist specializing in diabetes reversal through lifestyle modification.'
    },
    {
      id: '2', 
      name: 'Dr. Michael Rodriguez',
      specialty: 'Internal Medicine',
      experience: '12 years',
      rating: 4.8,
      reviews: 187,
      image: 'MR',
      availability: ['Tue', 'Wed', 'Thu', 'Fri'],
      bio: 'Internal medicine physician with focus on metabolic health and diabetes management.'
    },
    {
      id: '3',
      name: 'Dr. Jennifer Kim',
      specialty: 'Nutritional Medicine',
      experience: '10 years',
      rating: 4.9,
      reviews: 156,
      image: 'JK',
      availability: ['Mon', 'Wed', 'Fri', 'Sat'],
      bio: 'Nutritional medicine specialist helping patients achieve diabetes remission through diet.'
    }
  ]

  const availableTimes = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
  ]

  const steps = [
    { number: 1, title: 'Consultation Type', description: 'Choose your appointment type' },
    { number: 2, title: 'Select Doctor', description: 'Pick your healthcare provider' },
    { number: 3, title: 'Date & Time', description: 'Schedule your appointment' },
    { number: 4, title: 'Your Information', description: 'Provide contact details' },
    { number: 5, title: 'Confirmation', description: 'Review and confirm' }
  ]

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const onSubmit = (data) => {
    console.log('Form submitted:', data)
    // Handle form submission
    nextStep()
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="heading-lg mb-4">Choose Your Consultation Type</h2>
              <p className="body-base text-neutral-600">
                Select the type of consultation that best fits your needs
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {consultationTypes.map((type) => (
                <div
                  key={type.id}
                  onClick={() => setSelectedConsultationType(type.id)}
                  className={`card p-6 cursor-pointer transition-all duration-200 hover:shadow-elevation-2 ${
                    selectedConsultationType === type.id ? 'ring-2 ring-primary-500 bg-primary-50' : ''
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                      selectedConsultationType === type.id ? 'bg-primary-600' : 'bg-primary-100'
                    }`}>
                      <type.icon className={`w-8 h-8 ${
                        selectedConsultationType === type.id ? 'text-white' : 'text-primary-600'
                      }`} />
                    </div>
                    <h3 className="heading-sm mb-2">{type.title}</h3>
                    <p className="text-2xl font-bold text-primary-600 mb-2">{type.price}</p>
                    <p className="text-sm text-neutral-600 mb-4">{type.duration}</p>
                    <p className="body-sm text-neutral-700 mb-6">{type.description}</p>
                    
                    <div className="space-y-2">
                      {type.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-success-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="heading-lg mb-4">Select Your Doctor</h2>
              <p className="body-base text-neutral-600">
                Choose from our board-certified specialists
              </p>
            </div>

            <div className="space-y-6">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  onClick={() => setSelectedDoctor(doctor.id)}
                  className={`card p-6 cursor-pointer transition-all duration-200 hover:shadow-elevation-2 ${
                    selectedDoctor === doctor.id ? 'ring-2 ring-primary-500 bg-primary-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-trust-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                      {doctor.image}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="heading-sm">{doctor.name}</h3>
                        <div className="flex items-center space-x-1 text-warning-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-medium text-neutral-900">{doctor.rating}</span>
                          <span className="text-sm text-neutral-600">({doctor.reviews} reviews)</span>
                        </div>
                      </div>
                      <p className="text-primary-600 font-medium mb-2">{doctor.specialty}</p>
                      <p className="text-sm text-neutral-600 mb-3">{doctor.experience} experience</p>
                      <p className="body-sm text-neutral-700 mb-4">{doctor.bio}</p>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4 text-neutral-500" />
                          <span className="text-sm text-neutral-600">Available:</span>
                        </div>
                        <div className="flex space-x-1">
                          {doctor.availability.map((day) => (
                            <span key={day} className="px-2 py-1 bg-success-100 text-success-800 text-xs rounded">
                              {day}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="heading-lg mb-4">Choose Date & Time</h2>
              <p className="body-base text-neutral-600">
                Select your preferred appointment slot
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div className="card p-6">
                <h3 className="heading-sm mb-4">Select Date</h3>
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-neutral-600">
                      {day}
                    </div>
                  ))}
                </div>
                
                {/* Simple calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 5 + 1 // Start from day 1
                    const isToday = day === 15
                    const isAvailable = day > 0 && day <= 31 && day >= 15
                    const isSelected = selectedDate === day.toString()
                    
                    return (
                      <button
                        key={i}
                        onClick={() => isAvailable && setSelectedDate(day.toString())}
                        className={`p-2 text-sm rounded-lg transition-colors ${
                          day <= 0 || day > 31 ? 'invisible' :
                          !isAvailable ? 'text-neutral-300 cursor-not-allowed' :
                          isSelected ? 'bg-primary-600 text-white' :
                          isToday ? 'bg-primary-100 text-primary-600 font-medium' :
                          'hover:bg-neutral-100'
                        }`}
                        disabled={!isAvailable}
                      >
                        {day > 0 && day <= 31 ? day : ''}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Time Slots */}
              <div className="card p-6">
                <h3 className="heading-sm mb-4">Available Times</h3>
                {selectedDate ? (
                  <div className="grid grid-cols-2 gap-3">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 text-sm rounded-lg border transition-all duration-200 ${
                          selectedTime === time
                            ? 'bg-primary-600 text-white border-primary-600'
                            : 'bg-white text-neutral-700 border-neutral-200 hover:border-primary-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
                    <p className="text-neutral-500">Please select a date first</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="heading-lg mb-4">Your Information</h2>
              <p className="body-base text-neutral-600">
                Please provide your contact details and health information
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    {...register('firstName', { required: 'First name is required' })}
                    className={`input-field ${errors.firstName ? 'input-error' : ''}`}
                    placeholder="Enter your first name"
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-sm text-critical-600">{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    {...register('lastName', { required: 'Last name is required' })}
                    className={`input-field ${errors.lastName ? 'input-error' : ''}`}
                    placeholder="Enter your last name"
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-sm text-critical-600">{errors.lastName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className={`input-field ${errors.email ? 'input-error' : ''}`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-critical-600">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone', { required: 'Phone number is required' })}
                    className={`input-field ${errors.phone ? 'input-error' : ''}`}
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-critical-600">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    {...register('dateOfBirth', { required: 'Date of birth is required' })}
                    className={`input-field ${errors.dateOfBirth ? 'input-error' : ''}`}
                  />
                  {errors.dateOfBirth && (
                    <p className="mt-1 text-sm text-critical-600">{errors.dateOfBirth.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Gender
                  </label>
                  <select {...register('gender')} className="input-field">
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Current Health Concerns
                </label>
                <textarea
                  {...register('healthConcerns')}
                  rows={4}
                  className="input-field"
                  placeholder="Please describe any current health concerns, medications, or specific goals for this consultation..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Consultation Preference
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center space-x-3 p-4 border border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50">
                    <input
                      type="radio"
                      {...register('consultationType')}
                      value="video"
                      className="text-primary-600"
                    />
                    <Video className="w-5 h-5 text-primary-600" />
                    <span>Video Call</span>
                  </label>
                  <label className="flex items-center space-x-3 p-4 border border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50">
                    <input
                      type="radio"
                      {...register('consultationType')}
                      value="in-person"
                      className="text-primary-600"
                    />
                    <MapPin className="w-5 h-5 text-primary-600" />
                    <span>In-Person</span>
                  </label>
                </div>
              </div>
            </form>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-success-600" />
              </div>
              <h2 className="heading-lg mb-4">Appointment Confirmed!</h2>
              <p className="body-base text-neutral-600">
                Your consultation has been successfully scheduled. Check your email for confirmation details.
              </p>
            </div>

            {/* Appointment Summary */}
            <div className="card p-6 max-w-2xl mx-auto">
              <h3 className="heading-sm mb-6">Appointment Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                  <span className="text-neutral-600">Consultation Type</span>
                  <span className="font-medium">
                    {consultationTypes.find(t => t.id === selectedConsultationType)?.title}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                  <span className="text-neutral-600">Doctor</span>
                  <span className="font-medium">
                    {doctors.find(d => d.id === selectedDoctor)?.name}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                  <span className="text-neutral-600">Date & Time</span>
                  <span className="font-medium">Jan {selectedDate}, 2024 at {selectedTime}</span>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                  <span className="text-neutral-600">Duration</span>
                  <span className="font-medium">
                    {consultationTypes.find(t => t.id === selectedConsultationType)?.duration}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-3">
                  <span className="text-neutral-600">Total Cost</span>
                  <span className="font-bold text-lg text-primary-600">
                    {consultationTypes.find(t => t.id === selectedConsultationType)?.price}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200">
                <div className="flex items-start space-x-3 p-4 bg-primary-50 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-primary-800">What's Next?</p>
                    <p className="text-sm text-primary-700 mt-1">
                      You'll receive a confirmation email with video call link (if applicable) and 
                      preparation instructions within 15 minutes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-center">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200 ${
                      currentStep >= step.number 
                        ? 'bg-primary-600 text-white' 
                        : 'bg-neutral-200 text-neutral-600'
                    }`}>
                      {currentStep > step.number ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        step.number
                      )}
                    </div>
                    <div className="text-center mt-2">
                      <p className="text-sm font-medium text-neutral-900">{step.title}</p>
                      <p className="text-xs text-neutral-600">{step.description}</p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-0.5 transition-all duration-200 ${
                      currentStep > step.number ? 'bg-primary-600' : 'bg-neutral-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-elevation-1 p-8">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        {currentStep < 5 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-200 ${
                currentStep === 1
                  ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                  : 'btn-ghost'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>

            <button
              onClick={nextStep}
              disabled={
                (currentStep === 1 && !selectedConsultationType) ||
                (currentStep === 2 && !selectedDoctor) ||
                (currentStep === 3 && (!selectedDate || !selectedTime))
              }
              className="btn-primary flex items-center space-x-2"
            >
              <span>{currentStep === 4 ? 'Book Appointment' : 'Next'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Consultation
