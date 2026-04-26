import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, MessageCircle, ArrowRight } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { FadeUp, StaggerContainer, FadeUpItem } from '../components/animations'

const services = [
  {
    icon: '👨‍⚕️',
    title: 'Family Physician',
    color: 'from-teal-500/10 to-teal-600/5',
    border: 'border-teal-500/30',
    badge: 'Most Popular',
    desc: 'Your family\'s primary healthcare partner for all ages. We manage routine illnesses, chronic diseases like diabetes and hypertension, fevers, infections, and general health concerns with personalised care and long-term follow-up.',
    features: ['Routine illness treatment', 'Chronic disease management', 'Paediatric & geriatric care', 'Preventive health advice'],
  },
  {
    icon: '🏥',
    title: 'Day Care Services',
    color: 'from-blue-500/10 to-blue-600/5',
    border: 'border-blue-500/30',
    badge: '',
    desc: 'Comfortable, professional same-day medical treatments including intravenous fluid therapy, minor procedures, and short-term observation — avoiding unnecessary hospital admissions.',
    features: ['IV fluid administration', 'Minor surgical procedures', 'Short-term observation', 'Injections & medications'],
  },
  {
    icon: '🧪',
    title: 'Laboratory Services',
    color: 'from-purple-500/10 to-purple-600/5',
    border: 'border-purple-500/30',
    badge: '',
    desc: 'In-house pathology laboratory offering a wide range of diagnostic tests with fast, accurate results. No need to travel to a separate lab — get tested and consult the doctor in one visit.',
    features: ['Complete blood count (CBC)', 'Blood sugar & lipid profile', 'Urine & stool analysis', 'Thyroid & liver function tests'],
  },
  {
    icon: '🩻',
    title: 'Portable X-Ray',
    color: 'from-orange-500/10 to-orange-600/5',
    border: 'border-orange-500/30',
    badge: 'In-House',
    desc: 'On-site portable X-ray facility for rapid imaging diagnosis. Ideal for chest X-rays, bone fracture assessments, and lung evaluation — all without leaving the clinic.',
    features: ['Chest X-ray', 'Bone & fracture assessment', 'Lung evaluation', 'Quick digital results'],
  },
  {
    icon: '❤️‍🩺',
    title: 'ECG & Monitoring',
    color: 'from-red-500/10 to-red-600/5',
    border: 'border-red-500/30',
    badge: '',
    desc: 'Electrocardiogram (ECG) testing and cardiac monitoring for early detection of heart conditions. Recommended for patients with chest pain, breathlessness, or known cardiac risk factors.',
    features: ['12-lead ECG', 'Heart rate monitoring', 'Arrhythmia detection', 'Pre-operative evaluation'],
  },
  {
    icon: '🩺',
    title: 'Health Checkups',
    color: 'from-green-500/10 to-green-600/5',
    border: 'border-green-500/30',
    badge: 'Preventive',
    desc: 'Comprehensive preventive health packages for adults and seniors. Proactively monitor your health, catch potential issues early, and stay ahead of chronic disease with regular wellness checks.',
    features: ['Annual wellness packages', 'Senior citizen checkups', 'Pre-employment screening', 'Custom preventive plans'],
  },
]

function ServiceCard({ service }) {
  return (
    <FadeUpItem>
      <motion.div
        className={`relative bg-surface rounded-3xl overflow-hidden shadow-card border ${service.border} h-full flex flex-col group`}
        whileHover={{ scale: 1.02, y: -6 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      >
        {/* Card top gradient */}
        <div className={`h-2 bg-gradient-to-r ${service.color.replace('/10', '').replace('/5', '')} bg-primary`} />

        <div className={`bg-gradient-to-br ${service.color} p-8 flex-1 flex flex-col`}>
          {/* Badge */}
          {service.badge && (
            <span className="self-start mb-3 text-xs font-body font-bold text-accent bg-accent/15 px-3 py-1 rounded-full">
              {service.badge}
            </span>
          )}

          <div className="text-5xl mb-5">{service.icon}</div>
          <h3 className="font-heading text-2xl font-bold text-dark mb-3 group-hover:text-primary transition-colors">
            {service.title}
          </h3>
          <p className="font-body text-muted text-sm leading-relaxed mb-5 flex-1">
            {service.desc}
          </p>

          {/* Features list */}
          <ul className="space-y-1.5 mb-6">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2 font-body text-sm text-dark">
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex gap-3 flex-wrap">
            <a href="tel:+919850440424" className="btn-primary text-sm py-2.5 px-5">
              <Phone size={14} /> Enquire Now
            </a>
            <a
              href="https://wa.me/919850440424?text=I%20would%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm py-2.5 px-5 animate-glow"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </FadeUpItem>
  )
}

export default function Services() {
  return (
    <PageWrapper>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-primary/8 via-bg to-accent/5 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-primary/5" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp>
            <span className="section-label">What We Offer</span>
            <h1 className="section-heading mt-2 mb-4">
              Comprehensive Care <br className="hidden md:block" />
              <span className="text-primary">Under One Roof</span>
            </h1>
            <p className="font-body text-muted text-lg max-w-2xl leading-relaxed">
              Aarti Multi Speciality Polyclinic offers a wide range of diagnostic and therapeutic services — all in one convenient location in Hadapsar, Pune.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="font-heading text-4xl font-bold text-white mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="font-body text-white/80 mb-8">
              Call us or walk in — Dr. Viraj Sonawane will guide you to the right care.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+919850440424" className="btn-white">
                <Phone size={18} /> Call Now
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 border-2 border-white/60 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-all">
                Contact Us <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </PageWrapper>
  )
}
