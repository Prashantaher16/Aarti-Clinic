import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { FadeUp, StaggerContainer, FadeUpItem } from '../components/animations'

function ContactCard({ icon, title, children, color = 'bg-primary/10 text-primary' }) {
  return (
    <FadeUpItem>
      <motion.div
        className="card p-6 flex items-start gap-4 group"
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold text-dark mb-1">{title}</h3>
          <div className="font-body text-sm text-muted leading-relaxed">{children}</div>
        </div>
      </motion.div>
    </FadeUpItem>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1400)
  }

  if (submitted) {
    return (
      <motion.div
        className="card p-10 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <CheckCircle size={32} className="text-green-600" />
        </motion.div>
        <h3 className="font-heading text-2xl font-bold text-dark mb-2">Message Sent!</h3>
        <p className="font-body text-muted">
          Thank you, <strong>{form.name}</strong>! We'll get back to you shortly.<br />
          Or call us directly at <a href="tel:+919850440424" className="text-primary font-semibold">+91-9850440424</a>.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', message: '' }) }}
          className="btn-outline mt-6"
        >
          Send Another Message
        </button>
      </motion.div>
    )
  }

  return (
    <div className="card p-8">
      <h3 className="font-heading text-2xl font-bold text-dark mb-6">Send Us a Message</h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-body text-sm font-semibold text-dark mb-1.5">Your Name *</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="e.g. Ramesh Kulkarni"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-sm text-dark placeholder-muted/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
          />
        </div>
        <div>
          <label className="block font-body text-sm font-semibold text-dark mb-1.5">Phone Number *</label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="+91-XXXXXXXXXX"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-sm text-dark placeholder-muted/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
          />
        </div>
        <div>
          <label className="block font-body text-sm font-semibold text-dark mb-1.5">Message *</label>
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows={4}
            placeholder="Describe your health concern or enquiry..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-sm text-dark placeholder-muted/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
          />
        </div>
        <button
          id="contact-submit"
          type="submit"
          disabled={loading}
          className="btn-primary w-full justify-center py-3.5"
        >
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
            />
          ) : (
            <>
              <Send size={16} /> Send Message
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default function Contact() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-primary/8 via-bg to-accent/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp>
            <span className="section-label">Get In Touch</span>
            <h1 className="section-heading mt-2 mb-4">
              Visit <span className="text-primary">Aarti Clinic</span>
            </h1>
            <p className="font-body text-muted text-lg max-w-xl">
              We're located in Malwadi, Hadapsar, Pune. Walk in or call ahead — no appointment necessary.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-14 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-16">
            <ContactCard
              icon={<MapPin size={22} />}
              title="Our Address"
              color="bg-primary/10 text-primary"
            >
              Malwadi, Hadapsar,<br />Pune – 411028, Maharashtra
            </ContactCard>

            <ContactCard
              icon={<Phone size={22} />}
              title="Phone"
              color="bg-accent/15 text-accent-dark"
            >
              <a href="tel:+919850440424" className="text-primary font-semibold hover:underline">
                +91-9850440424
              </a>
              <br />Available Mon–Sat, 9 AM–9 PM
            </ContactCard>

            <ContactCard
              icon={<Mail size={22} />}
              title="Email"
              color="bg-blue-50 text-blue-600"
            >
              <a href="mailto:contact@aarticlinic.com" className="text-primary font-semibold hover:underline break-all">
                contact@aarticlinic.com
              </a>
            </ContactCard>

            <ContactCard
              icon={<Clock size={22} />}
              title="Clinic Hours"
              color="bg-green-50 text-green-600"
            >
              <span className="text-dark font-medium">Mon – Sat:</span> 9 AM – 9 PM<br />
              <span className="text-red-500 font-medium">Sunday:</span> Closed
            </ContactCard>
          </StaggerContainer>

          {/* Map + Form */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Google Map */}
            <FadeUp delay={0}>
              <div>
                <h2 className="font-heading text-2xl font-bold text-dark mb-5">Find Us on the Map</h2>
                <div className="rounded-3xl overflow-hidden shadow-card border border-primary/10" style={{ height: '380px' }}>
                  <iframe
                    title="Aarti Clinic Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.7259!2d73.9455!3d18.5100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c3f7c6b8c2d1%3A0x4a8f6c1a0b3d2e5f!2sHadapsar%2C%20Pune%2C%20Maharashtra%20411028!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                {/* Quick action buttons */}
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://maps.app.goo.gl/PCLGfrQpWVPrv8yB8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-sm py-2.5 flex-1 justify-center"
                  >
                    <MapPin size={15} /> Get Directions
                  </a>
                  <a
                    href="tel:+919850440424"
                    className="btn-outline text-sm py-2.5 flex-1 justify-center"
                  >
                    <Phone size={15} /> Call Now
                  </a>
                  <a
                    href="https://wa.me/919850440424?text=I%20would%20like%20to%20book%20an%20appointment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white font-body font-semibold px-5 py-2.5 rounded-full hover:bg-[#20b858] transition-all text-sm flex-1 justify-center animate-glow"
                  >
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                </div>
              </div>
            </FadeUp>

            {/* Contact Form */}
            <FadeUp delay={1}>
              <ContactForm />
            </FadeUp>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
