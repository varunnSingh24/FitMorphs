import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Mail, Phone, MapPin, Shield, FileText, Users } from 'lucide-react'

const Footer = () => {
  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Resources', path: '/resources' },
        { name: 'Consultation', path: '/consultation' },
        { name: 'Success Stories', path: '/success-stories' },
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', path: '/help' },
        { name: 'Contact Us', path: '/contact' },
        { name: 'Medical Team', path: '/medical-team' },
        { name: 'Emergency Support', path: '/emergency' },
      ]
    },
    {
      title: 'Compliance',
      links: [
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Terms of Service', path: '/terms' },
        { name: 'HIPAA Compliance', path: '/hipaa' },
        { name: 'Medical Disclaimer', path: '/disclaimer' },
      ]
    }
  ]

  return (
    <footer className="bg-black-950 text-neutral-300 border-t border-neutral-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-golden-500 to-golden-600 rounded-xl flex items-center justify-center shadow-golden">
                <Heart className="w-6 h-6 text-neutral-900" />
              </div>
              <span className="text-xl font-bold text-gradient-golden">
                DiabetesReversal
              </span>
            </Link>
            <p className="text-neutral-400 mb-6 max-w-md">
              Empowering individuals to reverse diabetes through evidence-based programs, 
              personalized tracking, and expert medical guidance. Your health transformation 
              journey starts here.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="w-4 h-4 text-golden-500" />
                <span>24/7 Support: 1-800-DIABETES</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="w-4 h-4 text-golden-500" />
                <span>support@diabetesreversal.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="w-4 h-4 text-golden-500" />
                <span>Medical Centers Nationwide</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-golden-400 font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-neutral-400 hover:text-golden-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Medical Disclaimer Banner */}
        <div className="mt-12 p-6 bg-black-900 rounded-xl border border-neutral-800">
          <div className="flex items-start space-x-3">
            <Shield className="w-6 h-6 text-golden-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-golden-400 font-semibold mb-2">Important Medical Notice</h4>
              <p className="text-neutral-400 text-sm leading-relaxed">
                This platform provides educational content and health tracking tools. All medical 
                decisions should be made in consultation with qualified healthcare professionals. 
                Our programs are designed to complement, not replace, traditional medical care. 
                Always consult your physician before making changes to your diabetes management plan.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-neutral-400">
              <span>© 2024 DiabetesReversal Platform. All rights reserved.</span>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>FDA Guidelines</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-neutral-400">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Trusted by 50,000+ patients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
