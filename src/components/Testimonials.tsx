import { useEffect, useRef, useState } from 'react'
import './Testimonials.css'

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  rating: number
  image?: string
}

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const testimonialCardsRef = useRef<(HTMLDivElement | null)[]>([])

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Software Engineer',
      company: 'Tech Startup',
      content: "Michael helped me transition from a non-technical background into software engineering. His practical advice on building a portfolio and acing technical interviews was invaluable. I landed my dream job within 3 months!",
      rating: 5,
    },
    {
      id: 2,
      name: 'James Mitchell',
      role: 'Business Analyst',
      company: 'Financial Services',
      content: "The resume review and interview prep sessions were game-changers. Michael's insights into what hiring managers actually look for helped me negotiate a 30% salary increase. Worth every penny!",
      rating: 5,
    },
    {
      id: 3,
      name: 'Emma Thompson',
      role: 'Recent Graduate',
      company: 'University of Manchester',
      content: "As a recent grad, I was struggling to stand out. Michael's guidance on LinkedIn optimization and networking strategies helped me secure multiple interviews. I'm now working at my target company!",
      rating: 5,
    },
    {
      id: 4,
      name: 'David Kumar',
      role: 'Career Changer',
      company: 'Former Teacher',
      content: "Switching careers at 35 seemed impossible until I found Michael. His structured approach to identifying transferable skills and building credibility in a new field made all the difference. I'm now thriving in my new role!",
      rating: 5,
    },
    {
      id: 5,
      name: 'Lisa Rodriguez',
      role: 'Product Manager',
      company: 'E-commerce',
      content: "Michael's salary negotiation strategies are brilliant. He helped me understand my market value and confidently ask for what I deserved. I got a 25% raise and a promotion within 6 months of our session.",
      rating: 5,
    },
  ]

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    testimonialCardsRef.current.forEach(card => {
      if (card) {
        observer.observe(card)
      }
    })

    return () => {
      testimonialCardsRef.current.forEach(card => {
        if (card) observer.unobserve(card)
      })
    }
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What People Say</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Real results from real people</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
              ref={(el) => testimonialCardsRef.current[index] = el}
            >
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <div className="avatar-initials">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="testimonial-info">
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                  <p className="testimonial-company">{testimonial.company}</p>
                </div>
              </div>
              
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="star-icon">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              <p className="testimonial-content">"{testimonial.content}"</p>
            </div>
          ))}
        </div>

        <div className="testimonials-controls">
          <button 
            className="testimonial-nav-btn prev"
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
          <button 
            className="testimonial-nav-btn next"
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

