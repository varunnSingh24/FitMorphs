import React from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  CheckCircle, 
  Star, 
  TrendingUp, 
  Users, 
  Calendar,
  Heart,
  Activity,
  Award,
  Clock,
  Target,
  BookOpen,
  Stethoscope,
  Shield
} from 'lucide-react'

const LandingPage = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-trust-50 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="animate-slide-up">
              <h1 className="heading-xl mb-6">
                Reverse Your Diabetes with 
                <span className="text-gradient-health"> Science-Backed Programs</span>
              </h1>
              <p className="body-lg mb-8 max-w-xl">
                Join thousands who've transformed their health through our comprehensive 
                diabetes reversal platform. Personalized tracking, expert guidance, 
                and proven protocols—all in one place.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <Link to="/register" className="btn-primary inline-flex items-center">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/consultation" className="btn-outline inline-flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Consultation
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm text-neutral-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-success-500" />
                  <span>FDA Guidelines</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-trust-500" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary-500" />
                  <span>50,000+ Success Stories</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative animate-fade-in-delayed">
              <div className="relative bg-white rounded-3xl shadow-elevation-4 p-8">
                {/* Mock Dashboard Preview */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="heading-sm">Health Dashboard</h3>
                    <div className="flex items-center space-x-2 text-success-600">
                      <TrendingUp className="w-5 h-5" />
                      <span className="font-semibold">Improving</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="card p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-success-100 rounded-xl flex items-center justify-center">
                          <Activity className="w-5 h-5 text-success-600" />
                        </div>
                        <div>
                          <p className="text-sm text-neutral-600">Blood Sugar</p>
                          <p className="font-semibold text-success-600">Normal</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="card p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                          <Target className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm text-neutral-600">Weight</p>
                          <p className="font-semibold text-primary-600">-15 lbs</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-primary-50 to-trust-50 rounded-xl p-4">
                    <p className="text-sm text-neutral-700 mb-2">Today's Progress</p>
                    <div className="flex space-x-2">
                      <div className="flex-1 bg-primary-500 h-2 rounded-full"></div>
                      <div className="flex-1 bg-primary-500 h-2 rounded-full"></div>
                      <div className="flex-1 bg-primary-300 h-2 rounded-full"></div>
                      <div className="flex-1 bg-neutral-200 h-2 rounded-full"></div>
                    </div>
                    <p className="text-xs text-neutral-600 mt-2">75% complete</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-success-500 rounded-full flex items-center justify-center animate-pulse-health">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-trust-100 to-transparent opacity-50"></div>
      </section>

      {/* Program Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Comprehensive Diabetes Reversal Program</h2>
            <p className="body-lg max-w-3xl mx-auto text-neutral-600">
              Our evidence-based approach combines personalized nutrition, lifestyle modification, 
              continuous monitoring, and expert medical guidance to help you achieve lasting results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Activity,
                title: "Real-time Monitoring",
                description: "Track blood sugar, weight, activity, and nutrition with smart integrations and detailed analytics.",
                color: "primary"
              },
              {
                icon: Stethoscope,
                title: "Medical Supervision",
                description: "Board-certified endocrinologists and diabetes specialists guide your journey every step.",
                color: "trust"
              },
              {
                icon: BookOpen,
                title: "Educational Resources",
                description: "Access comprehensive library of articles, videos, and research on diabetes reversal.",
                color: "success"
              },
              {
                icon: Target,
                title: "Personalized Plans",
                description: "AI-powered recommendations tailored to your health profile, preferences, and goals.",
                color: "warning"
              },
              {
                icon: Users,
                title: "Community Support",
                description: "Connect with others on similar journeys through forums, groups, and peer support.",
                color: "primary"
              },
              {
                icon: Award,
                title: "Proven Results",
                description: "Join 50,000+ success stories with an average HbA1c reduction of 2.1% in 6 months.",
                color: "trust"
              }
            ].map((feature, index) => (
              <div key={index} className="card-health p-8 hover:shadow-elevation-3 transition-all duration-300 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`w-14 h-14 bg-${feature.color}-100 rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-7 h-7 text-${feature.color}-600`} />
                </div>
                <h3 className="heading-sm mb-4">{feature.title}</h3>
                <p className="body-base text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories / Testimonials */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-primary-25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Real Stories, Real Results</h2>
            <p className="body-lg max-w-2xl mx-auto text-neutral-600">
              Hear from individuals who've successfully reversed their diabetes and transformed their lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                age: "52, Teacher",
                avatar: "SJ",
                rating: 5,
                quote: "In 8 months, my HbA1c dropped from 9.2% to 5.8%. I'm off all diabetes medications and feel better than I have in years!",
                metrics: [
                  { label: "HbA1c", before: "9.2%", after: "5.8%" },
                  { label: "Weight", before: "185 lbs", after: "155 lbs" },
                  { label: "Medications", before: "3 daily", after: "0" }
                ]
              },
              {
                name: "Michael Chen",
                age: "45, Engineer",
                avatar: "MC",
                rating: 5,
                quote: "The personalized approach and continuous support made all the difference. My family doctor couldn't believe the transformation.",
                metrics: [
                  { label: "HbA1c", before: "8.7%", after: "6.1%" },
                  { label: "Weight", before: "220 lbs", after: "190 lbs" },
                  { label: "Energy", before: "Low", after: "High" }
                ]
              },
              {
                name: "Linda Rodriguez",
                age: "38, Mother of 3",
                avatar: "LR",
                rating: 5,
                quote: "I reversed my diabetes while managing a busy family life. The app made tracking effortless and the support was incredible.",
                metrics: [
                  { label: "HbA1c", before: "8.9%", after: "5.9%" },
                  { label: "Weight", before: "175 lbs", after: "145 lbs" },
                  { label: "Mood", before: "Tired", after: "Energetic" }
                ]
              }
            ].map((testimonial, index) => (
              <div key={index} className="card-elevated p-8 animate-slide-up" style={{animationDelay: `${index * 0.2}s`}}>
                {/* User Info */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-trust-500 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">{testimonial.name}</h4>
                    <p className="text-sm text-neutral-600">{testimonial.age}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-warning-400 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="body-base text-neutral-700 mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Metrics */}
                <div className="space-y-3">
                  {testimonial.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex justify-between items-center text-sm">
                      <span className="text-neutral-600">{metric.label}:</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-critical-600 line-through">{metric.before}</span>
                        <ArrowRight className="w-4 h-4 text-neutral-400" />
                        <span className="text-success-600 font-semibold">{metric.after}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-trust-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-lg text-white mb-6">
            Ready to Start Your Diabetes Reversal Journey?
          </h2>
          <p className="body-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Join the thousands who've already transformed their health. Get started today with a 
            personalized consultation and comprehensive health assessment.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/register" 
              className="bg-white text-primary-600 hover:bg-neutral-50 font-medium px-8 py-4 rounded-xl transition-all duration-200 shadow-elevation-2 hover:shadow-elevation-3 inline-flex items-center justify-center"
            >
              Start Free Assessment
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link 
              to="/consultation" 
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium px-8 py-4 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Consultation
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-primary-500 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-primary-100">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Get started in under 5 minutes</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>30-day money-back guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>50,000+ success stories</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
