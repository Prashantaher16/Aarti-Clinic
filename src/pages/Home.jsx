import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, ArrowRight, Star, MessageCircle, Calendar, ChevronRight } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import AnimatedCounter from '../components/AnimatedCounter'
import { FadeUp, StaggerContainer, FadeUpItem } from '../components/animations'
import ReviewsCarousel from '../components/ReviewsCarousel'

// ─── Hero Section ────────────────────────────────────────────────────────────
function HeroSection() {
  const words = ['Trusted', 'Family', 'Healthcare', 'for', '25+', 'Years']

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-bg pt-20">
      {/* Background geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5" />
        <div className="absolute top-1/3 -left-20 w-72 h-72 rounded-full bg-accent/8" />
        <div className="absolute bottom-10 right-1/4 w-48 h-48 rounded-full bg-primary/5" />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1A6B5A" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Decorative cross icons */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10"
            style={{
              top: `${15 + i * 14}%`,
              left: `${5 + i * 15}%`,
              fontSize: '24px',
              willChange: 'transform'
            }}
            animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          >
            +
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-body font-semibold mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Pune's Trusted Family Clinic Since 1998
            </motion.div>

            <h1 className="font-heading text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold text-dark leading-tight mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  className={`inline-block mr-3 ${word === '25+' ? 'text-primary' : ''}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="font-body text-lg text-muted leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Led by <strong className="text-primary">Dr. Viraj Sonawane (BAMS, DCM)</strong> — compassionate, affordable, and modern care for every family in Pune.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
            >
              <Link to="/contact" className="btn-primary text-base px-8 py-3.5">
                <Calendar size={18} /> Book Appointment
              </Link>
              <a href="tel:+919850440424" className="btn-outline text-base px-8 py-3.5">
                <Phone size={18} /> Call +91-9850440424
              </a>
            </motion.div>

            {/* Floating stat badges */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              {[
                { value: '25+', label: 'Years', color: 'bg-primary' },
                { value: '5000+', label: 'Patients', color: 'bg-accent' },
                { value: '6', label: 'Services', color: 'bg-primary-light' },
                { value: '6', label: 'Days/Week', color: 'bg-dark' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className={`${stat.color} text-white rounded-2xl px-4 py-3 text-center shadow-lg`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 1.1 + i * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-heading text-xl font-bold">{stat.value}</div>
                  <div className="font-body text-xs opacity-80">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Doctor Card */}
          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Decorative rings */}
            <div className="absolute w-80 h-80 lg:w-96 lg:h-96 rounded-full border-2 border-accent/20 animate-spin-slow will-change-transform" />
            <div className="absolute w-64 h-64 lg:w-80 lg:h-80 rounded-full border border-primary/15 animate-spin-slow will-change-transform" style={{ animationDirection: 'reverse' }} />

            <motion.div
              className="relative z-10 bg-surface rounded-3xl shadow-2xl overflow-hidden border-4 border-accent/30"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ maxWidth: '320px', width: '100%' }}
            >
              {/* Top decorative bar */}
              <div className="h-2 bg-gradient-to-r from-primary to-accent" />

              <div className="p-6">
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 mb-4 flex items-center justify-center">
                  <img
                    src="https://placehold.co/280x280/1A6B5A/white?text=Dr.+Viraj\nSonawane"
                    alt="Dr. Viraj Sonawane"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-heading text-2xl font-bold text-dark">Dr. Viraj Sonawane</h3>
                  <p className="font-body text-sm text-primary font-semibold mt-1">BAMS, DCM (Ruby Hall Clinic)</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-accent text-accent" />
                    ))}
                    <span className="font-body text-xs text-muted ml-1">5.0 Google Rating</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex justify-center gap-6">
                    <div className="text-center">
                      <div className="font-heading text-2xl font-bold text-primary">25+</div>
                      <div className="font-body text-xs text-muted">Years Exp.</div>
                    </div>
                    <div className="w-px bg-gray-100" />
                    <div className="text-center">
                      <div className="font-heading text-2xl font-bold text-primary">5K+</div>
                      <div className="font-body text-xs text-muted">Patients</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Bottom badge */}
              <div className="bg-primary/5 px-6 py-3 flex items-center justify-between">
                <span className="font-body text-xs text-primary font-medium">Available Mon–Sat</span>
                <span className="font-body text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">9 AM – 9 PM</span>
              </div>
            </motion.div>

            {/* Floating review badge */}
            <motion.div
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 border border-accent/20 z-20"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Star size={14} className="fill-green-600 text-green-600" />
                </div>
                <div>
                  <div className="font-body text-xs font-bold text-dark">Highly Rated</div>
                  <div className="font-body text-xs text-muted">on Google Maps</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { value: '25', suffix: '+', label: 'Years Experience' },
    { value: '5000', suffix: '+', label: 'Trusted Patients' },
    { value: '6', suffix: '+', label: 'Specialised Services' },
    { value: '6', suffix: '', label: 'Days a Week' },
  ]

  return (
    <section className="bg-primary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-white">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-body text-sm text-white/70 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
function WhyChooseUs() {
  const cards = [
    {
      icon: '🏆',
      title: '25+ Years Experience',
      desc: 'Decades of proven clinical excellence serving families across Pune with consistent, compassionate care.',
    },
    {
      icon: '❤️',
      title: 'Patient-First Care',
      desc: 'Treating people, not just symptoms — we believe in holistic healing and building lasting doctor-patient relationships.',
    },
    {
      icon: '💰',
      title: 'Affordable & Accessible',
      desc: 'Quality healthcare that doesn\'t burden your finances. Transparent pricing, no hidden costs.',
    },
    {
      icon: '🔬',
      title: 'Modern Diagnostics',
      desc: 'In-house laboratory and portable X-ray for quick, accurate diagnosis without long waiting times.',
    },
  ]

  return (
    <section className="py-24 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeUp>
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-heading mt-2">Dedicated to Your <span className="text-primary">Well-Being</span></h2>
            <p className="font-body text-muted mt-4 max-w-xl mx-auto">
              At Aarti Clinic, every patient is treated like family. Here's what sets us apart.
            </p>
          </FadeUp>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <FadeUpItem key={card.title}>
              <motion.div
                className="card p-8 border-t-4 border-accent group cursor-default"
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="font-heading text-2xl font-bold text-dark mb-3 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="font-body text-muted leading-relaxed">{card.desc}</p>
              </motion.div>
            </FadeUpItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

// ─── Services Preview ─────────────────────────────────────────────────────────
function ServicesPreview() {
  const services = [
    {
      icon: '👨‍⚕️',
      title: 'Family Physician',
      desc: 'Comprehensive care for all ages — from routine check-ups to chronic disease management. Your family\'s health partner.',
    },
    {
      icon: '🏥',
      title: 'Day Care Services',
      desc: 'IV fluids, minor observations, and same-day treatments in a comfortable, professional environment.',
    },
    {
      icon: '🧪',
      title: 'Laboratory Services',
      desc: 'In-house pathology lab with fast, accurate results for blood work and diagnostic tests.',
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <FadeUp>
            <span className="section-label">Our Services</span>
            <h2 className="section-heading mt-2">Comprehensive Care <br className="hidden md:block" />Under One Roof</h2>
          </FadeUp>
          <FadeUp delay={1}>
            <Link to="/services" className="btn-outline inline-flex items-center gap-2 self-start md:self-auto">
              View All Services <ArrowRight size={16} />
            </Link>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i}>
              <motion.div
                className="card p-7 h-full flex flex-col group"
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ type: 'spring', stiffness: 280 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl mb-5 group-hover:bg-primary/20 transition-colors">
                  {s.icon}
                </div>
                <h3 className="font-heading text-2xl font-bold text-dark mb-3">{s.title}</h3>
                <p className="font-body text-muted leading-relaxed flex-1">{s.desc}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 text-primary font-body font-semibold text-sm mt-5 hover:gap-2 transition-all"
                >
                  Learn More <ChevronRight size={14} />
                </Link>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Doctor Intro Strip ───────────────────────────────────────────────────────
function DoctorStrip() {
  return (
    <section className="py-24 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <FadeUp delay={0}>
            <div className="relative flex justify-center">
              <div className="relative">
                {/* Gold ring */}
                <div className="absolute inset-0 rounded-full border-4 border-accent/40 scale-110" />
                <div className="w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl relative z-10">
                  <img
                    src="https://placehold.co/320x320/1A6B5A/white?text=Dr.+Viraj\nSonawane"
                    alt="Dr. Viraj Sonawane"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Teal bg card behind */}
                <div className="absolute -right-6 -bottom-6 w-48 h-48 bg-primary/10 rounded-3xl -z-10" />
                {/* Credential badge */}
                <motion.div
                  className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl px-4 py-3 border-l-4 border-primary z-20"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="font-body text-xs text-muted">Qualified from</div>
                  <div className="font-heading text-sm font-bold text-dark">Ruby Hall Clinic</div>
                </motion.div>
              </div>
            </div>
          </FadeUp>

          {/* Text side */}
          <div>
            <FadeUp delay={0}>
              <span className="section-label">Meet the Doctor</span>
              <h2 className="section-heading mt-2 mb-4">Dr. Viraj Sonawane</h2>
              <p className="font-body font-semibold text-primary mb-4">BAMS, DCM (Ruby Hall Clinic) | 25+ Years of Family Medicine</p>
              <p className="font-body text-muted leading-relaxed mb-4">
                With over two and a half decades of practice, Dr. Viraj Sonawane has been the trusted family physician for thousands of families across Hadapsar, Pune.
              </p>
              <p className="font-body text-muted leading-relaxed mb-8">
                His approach combines traditional Ayurvedic wisdom with modern clinical practices — offering care that is both effective and empathetic.
              </p>
              <Link to="/about" className="btn-primary inline-flex items-center gap-2">
                Read Full Profile <ArrowRight size={16} />
              </Link>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Appointment CTA Banner ───────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary-light relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5" />
        {/* Cross pattern */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute text-white/5 text-6xl font-bold"
            style={{ top: `${20 + i * 20}%`, left: `${10 + i * 25}%` }}
          >
            +
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeUp>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Visit Us?
          </h2>
          <p className="font-body text-white/80 text-lg mb-8">
            Walk in or call ahead — we're here for your family <strong className="text-accent">Mon–Sat, 9 AM to 9 PM</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+919850440424" className="btn-white">
              <Phone size={18} /> Call +91-9850440424
            </a>
            <a
              href="https://wa.me/919850440424?text=I%20would%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white/60 text-white font-body font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-all duration-300 animate-glow"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

// ─── Home Page (assembled) ────────────────────────────────────────────────────
export default function Home() {
  return (
    <PageWrapper>
      <HeroSection />
      <StatsBar />
      <WhyChooseUs />
      <ServicesPreview />
      <DoctorStrip />
      <ReviewsCarousel />
      <CTABanner />
    </PageWrapper>
  )
}
