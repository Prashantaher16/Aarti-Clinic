import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, MessageCircle, Map } from 'lucide-react'

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Dr. Viraj', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Patient Stories', path: '/reviews' },
  { label: 'Contact Us', path: '/contact' },
]

const services = [
  'Family Physician',
  'Day Care Services',
  'Laboratory Services',
  'Portable X-Ray',
  'ECG & Monitoring',
  'Health Checkups',
]

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L12 22M2 12L22 12" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="3" fill="white"/>
                </svg>
              </div>
              <span className="font-heading text-xl font-bold text-white">Aarti Clinic</span>
            </Link>
            <p className="font-body text-sm text-white/60 leading-relaxed mb-6">
              Providing trusted healthcare for families in Pune since 1998. Led by Dr. Viraj Sonawane — compassionate, affordable, and modern care.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919850440424?text=I%20would%20like%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors duration-300 animate-glow"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="https://maps.app.goo.gl/PCLGfrQpWVPrv8yB8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4285F4] transition-colors duration-300"
                aria-label="Google Maps"
              >
                <Map size={18} />
              </a>
              <a
                href="tel:+919850440424"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
                aria-label="Call"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-accent mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-white/60 hover:text-accent transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span className="text-accent text-xs">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-accent mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="font-body text-sm text-white/60 hover:text-accent transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span className="text-accent text-xs">›</span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-accent mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-white/60 leading-relaxed">
                  Malwadi, Hadapsar,<br />Pune – 411028
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <a href="tel:+919850440424" className="font-body text-sm text-white/60 hover:text-accent transition-colors">
                  +91-9850440424
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <a href="mailto:contact@aarticlinic.com" className="font-body text-sm text-white/60 hover:text-accent transition-colors">
                  contact@aarticlinic.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-white/60 leading-relaxed">
                  Mon – Sat: 9 AM – 9 PM<br />
                  <span className="text-red-400">Sunday: Closed</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/40">
            © 2026 Aarti Multi Speciality Polyclinic. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/40">
            Designed with ❤️ for the families of Pune
          </p>
        </div>
      </div>
    </footer>
  )
}
