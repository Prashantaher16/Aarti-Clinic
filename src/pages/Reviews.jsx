import { motion } from 'framer-motion'
import { Star, ThumbsUp, ExternalLink, Quote } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { FadeUp, StaggerContainer, FadeUpItem } from '../components/animations'

const reviews = [
  {
    name: 'Hiraman Bankar',
    date: 'January 2024',
    text: 'Our family doctor since 1998. Dr. Viraj Sonawane never disappoints us for any reason. Always available, always kind, always accurate in diagnosis. Generations of our family have been treated here.',
    rating: 5,
    initials: 'HB',
    color: 'bg-teal-500',
  },
  {
    name: 'Dr. Ganesh Rakh',
    date: 'March 2024',
    text: 'Very good doctor and staff as well. Diagnosis and line of treatment is perfect. As a fellow medical professional, I can say Dr. Sonawane\'s clinical acumen is outstanding. Highly recommend.',
    rating: 5,
    initials: 'GR',
    color: 'bg-blue-500',
  },
  {
    name: 'Sujata Raut',
    date: 'February 2024',
    text: 'Very very experienced doctor and excellent treatment. My entire family has been visiting for over a decade. He takes time to explain everything and never rushes through the consultation.',
    rating: 5,
    initials: 'SR',
    color: 'bg-purple-500',
  },
  {
    name: 'Mahesh Galbe',
    date: 'December 2023',
    text: 'Good treatment, early relaxation, early changes feel good. Within two days of the prescribed treatment, my condition improved significantly. Affordable pricing and no unnecessary tests.',
    rating: 5,
    initials: 'MG',
    color: 'bg-orange-500',
  },
  {
    name: 'Hemant Vanave',
    date: 'November 2023',
    text: 'Diagnosis approach khup changla ahe aani line of treatment khup bhari ahe. Experience ahe ani patient la time deto — khup chan doctor ahe. Sarv family members yethech yetaat.',
    rating: 5,
    initials: 'HV',
    color: 'bg-green-500',
  },
  {
    name: 'Mahesh Dharam',
    date: 'October 2023',
    text: 'Very good doctor and good treatment. Have been visiting for 5 years now and have always left satisfied. Affordable and reliable. The clinic is clean and well-maintained.',
    rating: 5,
    initials: 'MD',
    color: 'bg-red-500',
  },
  {
    name: 'Priya Sharma',
    date: 'September 2023',
    text: 'Best family doctor in Hadapsar. Always gives time to understand the patient\'s problem thoroughly. Never prescribes unnecessary medicines. Very trustworthy and knowledgeable.',
    rating: 5,
    initials: 'PS',
    color: 'bg-pink-500',
  },
  {
    name: 'Ramesh Kulkarni',
    date: 'August 2023',
    text: 'We have been going to Dr. Viraj for 10+ years. He is like a family member. His clinic has modern facilities and he keeps himself updated with the latest medical knowledge.',
    rating: 5,
    initials: 'RK',
    color: 'bg-indigo-500',
  },
]

function ReviewCard({ review }) {
  return (
    <FadeUpItem>
      <motion.div
        className="card p-7 h-full flex flex-col"
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ type: 'spring', stiffness: 280 }}
      >
        {/* Stars */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} size={15} className="fill-accent text-accent" />
          ))}
          <span className="font-body text-xs text-muted ml-1">on Google</span>
        </div>

        {/* Quote icon */}
        <Quote size={28} className="text-primary/20 mb-3" />

        <p className="font-body text-sm text-dark leading-relaxed flex-1 italic">
          "{review.text}"
        </p>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-primary/5">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-body font-bold text-sm`}>
              {review.initials}
            </div>
            <div>
              <div className="font-body font-semibold text-sm text-dark">{review.name}</div>
              <div className="font-body text-xs text-muted">{review.date}</div>
            </div>
          </div>
          <ThumbsUp size={16} className="text-primary/40" />
        </div>
      </motion.div>
    </FadeUpItem>
  )
}

export default function Reviews() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-primary/8 via-bg to-accent/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp>
            <span className="section-label">Patient Stories</span>
            <h1 className="section-heading mt-2 mb-4">
              Trusted by Families <span className="text-primary">in Pune</span>
            </h1>
            <p className="font-body text-muted text-lg max-w-2xl">
              Over 25 years of care, thousands of families have placed their trust in Dr. Viraj Sonawane. Here's what they have to say.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-primary py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: '5.0', label: 'Google Rating' },
              { value: '100+', label: 'Google Reviews' },
              { value: '5000+', label: 'Patients Treated' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-heading text-4xl font-bold text-white">{s.value}</div>
                <div className="font-body text-sm text-white/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </StaggerContainer>

          {/* Google Maps link */}
          <FadeUp>
            <div className="text-center mt-14">
              <a
                href="https://maps.app.goo.gl/PCLGfrQpWVPrv8yB8"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 text-base"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                  <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
                </svg>
                Read All Reviews on Google Maps
                <ExternalLink size={14} />
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Leave a review CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-light">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="font-heading text-3xl font-bold text-white mb-3">
              Visited Us Recently?
            </h2>
            <p className="font-body text-white/80 mb-6">
              Your feedback helps other families make informed healthcare decisions. Share your experience on Google.
            </p>
            <a
              href="https://maps.app.goo.gl/PCLGfrQpWVPrv8yB8"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white"
            >
              Leave a Google Review ⭐
            </a>
          </FadeUp>
        </div>
      </section>
    </PageWrapper>
  )
}
