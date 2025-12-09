import { useState, useEffect, useRef } from 'react'
import CompanyLogos from './CompanyLogos'
import ScrollReveal from './ScrollReveal'
import AnimatedBorder from './AnimatedBorder'
import './Hero.css'

const Hero = () => {
  const [companies] = useState(() => {
    const saved = localStorage.getItem('companyLogos')
    if (saved) {
      return JSON.parse(saved)
    }
    return [
      { id: 1, name: 'JPMorgan Chase', logo: 'JPM', logoSlug: 'jpmorgan-chase', website: 'https://www.jpmorganchase.com', active: true },
      { id: 2, name: 'Goldman Sachs', logo: 'GS', logoSlug: 'goldman-sachs', website: 'https://www.goldmansachs.com', active: true },
      { id: 3, name: 'Rothschild & Co', logo: 'Rothschild', logoSlug: 'rothschild', website: 'https://www.rothschild.com', active: true },
      { id: 4, name: 'Morgan Stanley', logo: 'MS', logoSlug: 'morgan-stanley', website: 'https://www.morganstanley.com', active: true },
      { id: 5, name: 'BlackRock', logo: 'BlackRock', logoSlug: 'blackrock', website: 'https://www.blackrock.com', active: true },
      { id: 6, name: 'Deutsche Bank', logo: 'DB', logoSlug: 'deutsche-bank', website: 'https://www.db.com', active: true },
      { id: 7, name: 'Credit Suisse', logo: 'CS', logoSlug: 'credit-suisse', website: 'https://www.credit-suisse.com', active: true },
      { id: 8, name: 'Barclays', logo: 'Barclays', logoSlug: 'barclays', website: 'https://www.barclays.com', active: true },
    ]
  })
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const navHeight = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - navHeight
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section 
      id="home" 
      className="hero"
      ref={heroRef}
      style={{
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`,
      } as React.CSSProperties}
    >
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <ScrollReveal delay={0} direction="up">
            <h1 className="hero-title">
              <span className="title-line-1">Business Analyst</span>
              <span className="title-line-2">Career Coach</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={200} direction="up">
            <p className="hero-description">
              Helping professionals navigate career transitions with proven strategies from 
              delivering £2M+ in business value. Real experience, real results.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={400} direction="up">
            <div className="hero-actions">
              <AnimatedBorder intensity="medium">
                <a 
                  href="#contact" 
                  className="btn-primary"
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
                >
                  Book a Consultation
                </a>
              </AnimatedBorder>
              <AnimatedBorder intensity="light">
                <a 
                  href="#services" 
                  className="btn-secondary"
                  onClick={(e) => { e.preventDefault(); scrollToSection('services') }}
                >
                  View Services
                </a>
              </AnimatedBorder>
            </div>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="hero-logos">
        <CompanyLogos companies={companies} embedded={true} />
      </div>
    </section>
  )
}

export default Hero
