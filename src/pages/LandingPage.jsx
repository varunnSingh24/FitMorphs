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
      <section className="relative bg-gradient-to-br from-black-950 via-black-900 to-neutral-900 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="animate-slide-up">
              <h1 className="heading-xl mb-6">
                Reverse Your Diabetes with 
                <span className="text-gradient-golden"> Elite Medical Programs</span>
              </h1>
              <p className="body-lg mb-8 max-w-xl">
                Join thousands who've transformed their health through our exclusive 
                diabetes reversal platform. Premium tracking, expert guidance, 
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
              <div className="flex items-center space-x-6 text-sm text-neutral-400">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-success-500" />
                  <span>FDA Guidelines</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-golden-500" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-golden-500" />
                  <span>50,000+ Success Stories</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative animate-fade-in-delayed">
              <div className="relative bg-black-900 rounded-3xl shadow-elevation-4 border border-neutral-800 p-8">
                {/* Mock Dashboard Preview */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="heading-sm text-golden-400">Elite Dashboard</h3>
                    <div className="flex items-center space-x-2 text-success-400">
                      <TrendingUp className="w-5 h-5" />
                      <span className="font-semibold">Improving</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black-950 border border-neutral-800 rounded-xl p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-success-950 border border-success-800 rounded-xl flex items-center justify-center">
                          <Activity className="w-5 h-5 text-success-400" />
                        </div>
                        <div>
                          <p className="text-sm text-neutral-400">Blood Sugar</p>
                          <p className="font-semibold text-success-400">Normal</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-black-950 border border-neutral-800 rounded-xl p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-golden-950 border border-golden-800 rounded-xl flex items-center justify-center">
                          <Target className="w-5 h-5 text-golden-400" />
                        </div>
                        <div>
                          <p className="text-sm text-neutral-400">Weight</p>
                          <p className="font-semibold text-golden-400">-15 lbs</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-golden-950 to-black-950 border border-golden-800 rounded-xl p-4">
                    <p className="text-sm text-neutral-400 mb-2">Today's Progress</p>
                    <div className="flex space-x-2">
                      <div className="flex-1 bg-golden-500 h-2 rounded-full"></div>
                      <div className="flex-1 bg-golden-500 h-2 rounded-full"></div>
                      <div className="flex-1 bg-golden-600 h-2 rounded-full"></div>
                      <div className="flex-1 bg-neutral-700 h-2 rounded-full"></div>
                    </div>
                    <p className="text-xs text-neutral-400 mt-2">75% complete</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-golden-500 to-golden-600 rounded-full flex items-center justify-center animate-pulse-golden">
                <Heart className="w-8 h-8 text-black" />
              </div>
            </div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-golden-950 to-transparent opacity-50"></div>
      </section>

      {/* Program Highlights */}
      <section className="py-20 bg-black-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Elite Diabetes Reversal Program</h2>
            <p className="body-lg max-w-3xl mx-auto text-neutral-400">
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
                color: "golden"
              },
              {
                icon: Stethoscope,
                title: "Medical Supervision",
                description: "Board-certified endocrinologists and diabetes specialists guide your journey every step.",
                color: "success"
              },
              {
                icon: BookOpen,
                title: "Educational Resources",
                description: "Access comprehensive library of articles, videos, and research on diabetes reversal.",
                color: "neutral"
              },
              {
                icon: Target,
                title: "Personalized Plans",
                description: "AI-powered recommendations tailored to your health profile, preferences, and goals.",
                color: "golden"
              },
              {
                icon: Users,
                title: "Elite Community",
                description: "Connect with others on similar journeys through exclusive forums and peer support.",
                color: "success"
              },
              {
                icon: Award,
                title: "Proven Results",
                description: "Join 50,000+ success stories with an average HbA1c reduction of 2.1% in 6 months.",
                color: "golden"
              }
            ].map((feature, index) => (
              <div key={index} className="card-health p-8 hover:shadow-elevation-3 hover:glow-golden transition-all duration-300 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`w-14 h-14 ${
                  feature.color === 'golden' ? 'bg-golden-950 border border-golden-800' :
                  feature.color === 'success' ? 'bg-success-950 border border-success-800' :
                  'bg-neutral-800 border border-neutral-700'
                } rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-7 h-7 ${
                    feature.color === 'golden' ? 'text-golden-400' :
                    feature.color === 'success' ? 'text-success-400' :
                    'text-neutral-400'
                  }`} />
                </div>
                <h3 className="heading-sm mb-4 text-golden-400">{feature.title}</h3>
                <p className="body-base text-neutral-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories / Testimonials */}
      <section className="py-20 bg-gradient-to-br from-black-900 to-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Elite Success Stories</h2>
            <p className="body-lg max-w-2xl mx-auto text-neutral-400">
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
                  <div className="w-14 h-14 bg-gradient-to-br from-golden-500 to-golden-600 rounded-full flex items-center justify-center text-black font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-golden-400">{testimonial.name}</h4>
                    <p className="text-sm text-neutral-400">{testimonial.age}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-golden-500 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="body-base text-neutral-300 mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Metrics */}
                <div className="space-y-3">
                  {testimonial.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex justify-between items-center text-sm">
                      <span className="text-neutral-400">{metric.label}:</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-critical-400 line-through">{metric.before}</span>
                        <ArrowRight className="w-4 h-4 text-neutral-500" />
                        <span className="text-success-400 font-semibold">{metric.after}</span>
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
      <section className="py-20 bg-gradient-to-br from-golden-900 to-black-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-lg text-neutral-100 mb-6">
            Ready to Start Your Elite Health Journey?
          </h2>
          <p className="body-lg text-golden-100 mb-8 max-w-2xl mx-auto">
            Join the thousands who've already transformed their health. Get started today with an 
            exclusive consultation and comprehensive health assessment.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/register" 
              className="bg-gradient-to-r from-golden-500 to-golden-600 hover:from-golden-600 hover:to-golden-700 text-black font-medium px-8 py-4 rounded-xl transition-all duration-200 shadow-glow-golden hover:shadow-glow-golden-intense inline-flex items-center justify-center"
            >
              Start Elite Assessment
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link 
              to="/consultation" 
              className="border-2 border-golden-500 text-golden-400 hover:bg-golden-500 hover:text-black font-medium px-8 py-4 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Consultation
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-golden-800 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-golden-200">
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
