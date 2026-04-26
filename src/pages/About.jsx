import { motion } from 'framer-motion'
import { Award, BookOpen, Heart, GraduationCap, Briefcase, Star } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { FadeUp, StaggerContainer, FadeUpItem } from '../components/animations'
import AnimatedCounter from '../components/AnimatedCounter'

// ─── Hero ─────────────────────────────────────────────────────────────────────
function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary/8 via-bg to-accent/5 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-primary/5" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-accent/5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <FadeUp delay={0}>
            <div className="relative flex justify-center">
              <div className="relative">
                {/* Decorative background card */}
                <div className="absolute -bottom-5 -right-5 w-full h-full bg-primary/10 rounded-3xl" />
                {/* Gold ring */}
                <div className="absolute -inset-3 rounded-3xl border-2 border-accent/30" />
                <div className="w-72 h-80 lg:w-80 lg:h-96 rounded-3xl overflow-hidden relative z-10 shadow-2xl">
                  <img
                    src="https://placehold.co/320x384/1A6B5A/white?text=Dr.+Viraj\nSonawane\nBAMS%2C+DCM"
                    alt="Dr. Viraj Sonawane"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating badge */}
                <motion.div
                  className="absolute -left-6 top-10 bg-white rounded-2xl shadow-xl px-4 py-3 border-l-4 border-accent z-20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <div className="font-body text-xs font-bold text-dark">Google Rated</div>
                </motion.div>
                {/* Years badge */}
                <motion.div
                  className="absolute -right-6 bottom-10 bg-primary rounded-2xl shadow-xl px-4 py-3 z-20"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                >
                  <div className="font-heading text-2xl font-bold text-white">25+</div>
                  <div className="font-body text-xs text-white/70">Years Exp.</div>
                </motion.div>
              </div>
            </div>
          </FadeUp>

          {/* Text */}
          <div>
            <FadeUp delay={0}>
              <span className="section-label">About the Doctor</span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-dark mt-2 mb-3 leading-tight">
                Dr. Viraj <span className="text-primary">Sonawane</span>
              </h1>
              <p className="font-body font-semibold text-primary text-lg mb-4">
                BAMS, DCM (Ruby Hall Clinic, Pune)
              </p>
              <p className="font-body text-muted leading-relaxed mb-4">
                Dr. Viraj Sonawane is one of Pune's most trusted family physicians with over 25 years of dedicated service to the community. Since establishing Aarti Multi Speciality Polyclinic in 1998, he has treated over 5,000 patients spanning multiple generations of Pune families.
              </p>
              <p className="font-body text-muted leading-relaxed mb-8">
                Trained at the prestigious Ruby Hall Clinic, Dr. Sonawane combines the wisdom of Ayurvedic medicine (BAMS) with modern clinical diagnostics to deliver holistic, patient-centered care.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '25', suffix: '+', label: 'Years' },
                  { value: '5000', suffix: '+', label: 'Patients' },
                  { value: '6', suffix: '', label: 'Services' },
                ].map((s) => (
                  <div key={s.label} className="bg-surface rounded-2xl p-4 text-center shadow-card border-b-2 border-primary">
                    <div className="font-heading text-3xl font-bold text-primary">
                      <AnimatedCounter target={s.value} suffix={s.suffix} />
                    </div>
                    <div className="font-body text-xs text-muted mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Timeline ─────────────────────────────────────────────────────────────────
function Timeline() {
  const milestones = [
    {
      year: '1990s',
      icon: <GraduationCap size={20} />,
      title: 'BAMS Graduation',
      desc: 'Completed Bachelor of Ayurvedic Medicine and Surgery, laying the foundation in holistic, traditional medicine.',
    },
    {
      year: 'Early 2000s',
      icon: <BookOpen size={20} />,
      title: 'DCM — Ruby Hall Clinic',
      desc: 'Pursued Diploma in Clinical Medicine (DCM) from Ruby Hall Clinic, gaining expertise in modern diagnostics and clinical procedures.',
    },
    {
      year: '1998',
      icon: <Briefcase size={20} />,
      title: 'Founded Aarti Clinic',
      desc: 'Established Aarti Multi Speciality Polyclinic in Malwadi, Hadapsar — beginning the journey of serving Pune families.',
    },
    {
      year: '2005+',
      icon: <Heart size={20} />,
      title: 'Expanded Services',
      desc: 'Introduced in-house laboratory, portable X-ray, and ECG monitoring to provide comprehensive diagnostics under one roof.',
    },
    {
      year: 'Today',
      icon: <Award size={20} />,
      title: '25+ Years, 5000+ Patients',
      desc: 'Continues to serve as the most trusted family physician across generations of Pune families with the same dedication and warmth.',
    },
  ]

  return (
    <section className="py-24 bg-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <FadeUp>
            <span className="section-label">Journey</span>
            <h2 className="section-heading mt-2">A Legacy of <span className="text-primary">Care</span></h2>
          </FadeUp>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/15 transform md:-translate-x-0.5" />

          <div className="space-y-10">
            {milestones.map((m, i) => (
              <FadeUp key={m.year} delay={i * 0.5}>
                <div className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} md:gap-0`}>
                  {/* Connector dot */}
                  <div className="relative z-10 flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
                      {m.icon}
                    </div>
                  </div>

                  {/* Card */}
                  <div className={`card p-6 flex-1 ml-6 md:ml-0 ${i % 2 === 0 ? 'md:mr-16 md:text-right' : 'md:ml-16'}`}>
                    <span className="font-body text-xs font-bold text-accent uppercase tracking-wider">{m.year}</span>
                    <h3 className="font-heading text-xl font-bold text-dark mt-1 mb-2">{m.title}</h3>
                    <p className="font-body text-sm text-muted leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Philosophy ───────────────────────────────────────────────────────────────
function Philosophy() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary-light relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute text-white/5 text-8xl font-bold" style={{ top: `${i * 20}%`, left: `${i * 25}%` }}>+</div>
        ))}
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeUp>
          <div className="text-5xl mb-6">🩺</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6 leading-snug">
            "Doctor-Patient Relationship is the<br className="hidden md:block" /> Foundation of Good Health"
          </h2>
          <p className="font-body text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
            Dr. Sonawane believes that healing begins with listening. Every patient deserves time, attention, and a clear explanation of their health. This philosophy has kept families returning to Aarti Clinic for over 25 years.
          </p>
        </FadeUp>
      </div>
    </section>
  )
}

// ─── Credentials Card ─────────────────────────────────────────────────────────
function Credentials() {
  return (
    <section className="py-24 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <FadeUp>
            <span className="section-label">Qualifications</span>
            <h2 className="section-heading mt-2">Credentials & <span className="text-primary">Expertise</span></h2>
          </FadeUp>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '🎓',
              title: 'BAMS',
              subtitle: 'Bachelor of Ayurvedic Medicine & Surgery',
              desc: 'Foundation in holistic Ayurvedic medicine, herbs, and traditional healing practices.',
            },
            {
              icon: '🏥',
              title: 'DCM',
              subtitle: 'Diploma in Clinical Medicine',
              desc: 'Advanced training in clinical diagnostics and modern medical procedures from Ruby Hall Clinic, Pune.',
              highlight: true,
            },
            {
              icon: '⏱️',
              title: '25+ Years',
              subtitle: 'Clinical Practice',
              desc: 'Two and a half decades of hands-on family medicine, managing thousands of diverse medical cases.',
            },
          ].map((c) => (
            <FadeUpItem key={c.title}>
              <motion.div
                className={`card p-8 text-center h-full ${c.highlight ? 'border-2 border-primary' : ''}`}
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ type: 'spring', stiffness: 280 }}
              >
                <div className="text-5xl mb-4">{c.icon}</div>
                <h3 className="font-heading text-3xl font-bold text-primary mb-1">{c.title}</h3>
                <p className="font-body text-sm font-semibold text-dark mb-3">{c.subtitle}</p>
                <p className="font-body text-sm text-muted leading-relaxed">{c.desc}</p>
                {c.highlight && (
                  <div className="mt-4 inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                    Ruby Hall Clinic, Pune
                  </div>
                )}
              </motion.div>
            </FadeUpItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <PageWrapper>
      <AboutHero />
      <Timeline />
      <Philosophy />
      <Credentials />
    </PageWrapper>
  )
}
