import { useRef, useEffect } from 'react'
import { Star, ExternalLink } from 'lucide-react'
import { FadeUp } from './animations'

const reviews = [
  {
    name: 'Hiraman Bankar',
    date: 'Jan 2024',
    text: 'Our family doctor since 1998. Dr. Viraj Sonawane never disappoints us for any reason. Always available, always kind, always accurate in diagnosis.',
    rating: 5,
  },
  {
    name: 'Dr. Ganesh Rakh',
    date: 'Mar 2024',
    text: 'Very good doctor and staff as well. Diagnosis and line of treatment is perfect. Highly recommend for any family health concern.',
    rating: 5,
  },
  {
    name: 'Sujata Raut',
    date: 'Feb 2024',
    text: 'Very very experienced doctor and very excellent treatment. Recovered quickly after visiting the clinic. The entire staff is courteous and professional.',
    rating: 5,
  },
  {
    name: 'Mahesh Galbe',
    date: 'Dec 2023',
    text: 'Good treatment, early relaxation, early changes feel good. Doctor listens patiently and explains the treatment clearly. Very satisfied.',
    rating: 5,
  },
  {
    name: 'Hemant Vanave',
    date: 'Nov 2023',
    text: 'Diagnosis approach khup changla ahe aani line of treatment khup bhari ahe. Experience ahe ani patient la time deto — khup chan doctor ahe.',
    rating: 5,
  },
  {
    name: 'Mahesh Dharam',
    date: 'Oct 2023',
    text: 'Very good doctor and good treatment. Have been visiting for 5 years now and have always left satisfied. Affordable and reliable.',
    rating: 5,
  },
]

function ReviewCard({ review }) {
  return (
    <div className="bg-surface rounded-2xl shadow-card p-6 flex-shrink-0 w-80 flex flex-col gap-3 border border-primary/5">
      <div className="flex items-center gap-1">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} size={14} className="fill-accent text-accent" />
        ))}
      </div>
      <p className="font-body text-sm text-dark leading-relaxed flex-1">
        "{review.text}"
      </p>
      <div className="flex items-center justify-between pt-3 border-t border-primary/5">
        <div>
          <div className="font-body font-semibold text-sm text-dark">{review.name}</div>
          <div className="font-body text-xs text-muted">{review.date}</div>
        </div>
        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
          <span className="font-heading text-sm font-bold text-primary">
            {review.name.charAt(0)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function ReviewsCarousel() {
  const trackRef = useRef(null)
  const animRef = useRef(null)
  const posRef = useRef(0)
  const pausedRef = useRef(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const SPEED = 0.5
    const clone = track.innerHTML
    track.innerHTML += clone // duplicate for seamless loop

    const animate = () => {
      if (!pausedRef.current) {
        posRef.current -= SPEED
        if (Math.abs(posRef.current) >= track.scrollWidth / 2) {
          posRef.current = 0
        }
        track.style.transform = `translateX(${posRef.current}px)`
      }
      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)

    const pauseScroll = () => { pausedRef.current = true }
    const resumeScroll = () => { pausedRef.current = false }
    track.addEventListener('mouseenter', pauseScroll)
    track.addEventListener('mouseleave', resumeScroll)

    return () => {
      cancelAnimationFrame(animRef.current)
      track.removeEventListener('mouseenter', pauseScroll)
      track.removeEventListener('mouseleave', resumeScroll)
    }
  }, [])

  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <FadeUp>
            <span className="section-label">Patient Stories</span>
            <h2 className="section-heading mt-2">Trusted by Families <span className="text-primary">in Pune</span></h2>
          </FadeUp>
          <FadeUp delay={1}>
            <a
              href="https://maps.app.goo.gl/PCLGfrQpWVPrv8yB8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-body font-semibold text-sm hover:text-primary-light transition-colors self-start"
            >
              Read All Reviews on Google Maps <ExternalLink size={14} />
            </a>
          </FadeUp>
        </div>
      </div>

      {/* Carousel track */}
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-bg/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-bg/80 to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-5 py-4 px-4"
            style={{ willChange: 'transform' }}
          >
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
