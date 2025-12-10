import { useEffect, useRef } from 'react'
import InteractiveCard from './InteractiveCard'
import ScrollReveal from './ScrollReveal'
import { useParallax } from '../hooks/useParallax'
import './Services.css'

interface Service {
  icon: string
  title: string
  description: string
  features: string[]
}

const Services = () => {
  const serviceCardsRef = useRef<(HTMLDivElement | null)[]>([])
  const parallaxOffset = useParallax(0.15)

  const services: Service[] = [
    {
      icon: 'users',
      title: 'Career Development Coaching',
      description: 'One-on-one sessions for students, job seekers, and experienced professionals. Get personalized help with resume reviews, interview preparation, salary negotiation, and career transitions.',
      features: [
        'Resume & LinkedIn optimization',
        'Interview preparation & mock sessions',
        'Salary negotiation strategies',
        'Career transition planning'
      ]
    },
    {
      icon: 'layers',
      title: 'Business Consulting',
      description: 'Leverage my experience delivering £2M+ in cost savings. Business analysis, process improvement, regulatory compliance, and transformational change projects for organizations.',
      features: [
        'Business analysis & requirements gathering',
        'Process mapping & optimization',
        'Regulatory compliance (SMCR, MiFID II, Basel III)',
        'ERP implementation (Oracle, SAP, PostgreSQL)'
      ]
    },
    {
      icon: 'instagram',
      title: 'Corporate Training & Public Speaking',
      description: 'Training sessions on business analysis, career development, and professional skills. Available for workshops, conferences, and team development programs.',
      features: [
        'Business analysis training',
        'Career development workshops',
        'Professional skills development',
        'Team coaching & mentoring'
      ]
    }
  ]

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    serviceCardsRef.current.forEach(card => {
      if (card) {
        card.classList.add('fade-in-on-scroll')
        observer.observe(card)
      }
    })

    return () => {
      serviceCardsRef.current.forEach(card => {
        if (card) observer.unobserve(card)
      })
    }
  }, [])

  const getIconSVG = (iconName: string) => {
    switch (iconName) {
      case 'users':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        )
      case 'instagram':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        )
      case 'layers':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Services</h2>
          <div className="title-underline"></div>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <ScrollReveal key={index} delay={index * 100} direction="up">
              <InteractiveCard borderIntensity="medium" glowOnHover={true}>
                <div 
                  className="service-card"
                  ref={(el) => serviceCardsRef.current[index] = el}
                >
                  <div className="service-icon">
                    {getIconSVG(service.icon)}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
              </InteractiveCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
