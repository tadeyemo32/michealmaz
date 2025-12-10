import { useState, useEffect, useRef } from 'react'
import CompanyLogos from './CompanyLogos'
import AnimatedBorder from './AnimatedBorder'
import { useParallax } from '../hooks/useParallax'
import './GlassHeroSection.css'

interface GlassHeroSectionProps {
  companies?: Array<{
    id: number
    name: string
    logo: string
    logoSlug: string
    website: string
    active: boolean
  }>
}

const GlassHeroSection = ({ companies: propCompanies }: GlassHeroSectionProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const ringsRef = useRef<HTMLDivElement>(null)
  
  // Parallax scrolling
  const parallaxOffset = useParallax(0.3)
  
  const [companies] = useState(() => {
    if (propCompanies) return propCompanies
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

  useEffect(() => {
    let rafId: number | null = null
    let lastUpdate = 0
    const throttleMs = 16 // ~60fps

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastUpdate < throttleMs) return
      lastUpdate = now

      if (rafId) cancelAnimationFrame(rafId)
      
      rafId = requestAnimationFrame(() => {
        if (heroRef.current && cardRef.current) {
          const heroRect = heroRef.current.getBoundingClientRect()
          const cardRect = cardRef.current.getBoundingClientRect()
          
          // Calculate mouse position relative to hero
          const x = ((e.clientX - heroRect.left) / heroRect.width) * 100
          const y = ((e.clientY - heroRect.top) / heroRect.height) * 100
          
          // Calculate rotation based on mouse position relative to card center
          const cardCenterX = cardRect.left + cardRect.width / 2
          const cardCenterY = cardRect.top + cardRect.height / 2
          const rotateX = ((e.clientY - cardCenterY) / cardRect.height) * 3
          const rotateY = ((cardCenterX - e.clientX) / cardRect.width) * 3
          
          setMousePosition({ x, y, rotateX, rotateY })
        }
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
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

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
    { label: 'Insights', href: '#blog' },
  ]

  return (
    <section 
      id="home" 
      className="glass-hero"
      ref={heroRef}
      style={{
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`,
      } as React.CSSProperties}
    >
      {/* Deep Velvet Black Gradient Background - Parallax */}
      <div 
        className="glass-hero-background"
        ref={backgroundRef}
        style={{
          transform: `translateY(${parallaxOffset * 0.2}px)`,
        }}
      ></div>

      {/* Ambient Light Glow Sources - Parallax */}
      <div 
        className="ambient-lights"
        style={{
          transform: `translateY(${parallaxOffset * 0.4}px)`,
        }}
      >
        <div className="circle-glow glow-purple-blue"></div>
        <div className="circle-glow glow-rose-gold"></div>
        <div className="circle-glow glow-cyan"></div>
      </div>

      {/* 3D Orb + Halo Elements - Parallax */}
      <div 
        className="orb-halos"
        ref={ringsRef}
        style={{
          transform: `translateY(${parallaxOffset * 0.3}px)`,
        }}
      >
        <div className="orb-halo orb-1"></div>
        <div className="orb-halo orb-2"></div>
        <div className="orb-halo orb-3"></div>
      </div>

      {/* Main Container */}
      <div className="glass-hero-container">
        {/* Apple VisionOS Glass Card */}
        <div 
          className="glass-hero-card"
          ref={cardRef}
          style={{
            transform: `scale(1.02) rotateX(${mousePosition.rotateX || 0}deg) rotateY(${mousePosition.rotateY || 0}deg)`,
          }}
        >
          {/* Glass Enhancement Layers */}
          <div className="glass-reflection"></div>
          <div className="glass-refraction"></div>
          
          {/* Gloss Sweep */}
          <div className="gloss"></div>

          {/* Navigation Links - Top Right */}
          <nav className="glass-hero-nav" aria-label="Main navigation">
            <ul className="glass-hero-nav-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href.substring(1))
                    }}
                    className="glass-hero-nav-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Card Content */}
          <div className="glass-hero-content">
            <h1 className="glass-hero-title">
              <span className="glass-hero-title-line-1">Business Analyst</span>
              <span className="glass-hero-title-line-2">Career Coach</span>
            </h1>
            
            <p className="glass-hero-subtext">
              Helping professionals navigate career transitions with proven strategies from 
              delivering £2M+ in business value. Real experience, real results.
            </p>

            <div className="glass-hero-actions">
              <AnimatedBorder intensity="medium">
                <a 
                  href="#contact" 
                  className="glass-hero-btn glass-hero-btn-primary"
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
                >
                  Book a Consultation
                </a>
              </AnimatedBorder>
              <AnimatedBorder intensity="light">
                <a 
                  href="#services" 
                  className="glass-hero-btn glass-hero-btn-secondary"
                  onClick={(e) => { e.preventDefault(); scrollToSection('services') }}
                >
                  View Services
                </a>
              </AnimatedBorder>
            </div>
          </div>
        </div>
      </div>

      {/* Company Logos Section */}
      <div className="glass-hero-logos">
        <CompanyLogos companies={companies} embedded={true} />
      </div>
    </section>
  )
}

export default GlassHeroSection
