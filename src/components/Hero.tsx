import { useState, useEffect } from 'react'
import CompanyLogos from './CompanyLogos'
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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="fade-in">Business Analyst turned</span>
            <span className="fade-in-delay">Career Coach</span>
          </h1>
          <p className="hero-subtitle fade-in-delay-2">
            Over £2M delivered in cost savings. 1,000+ people helped into new roles. 25K followers. Real results, not theory.
          </p>
          <div className="hero-buttons fade-in-delay-3">
            <a 
              href="#contact" 
              className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            >
              Book a Consultation
            </a>
            <a 
              href="#services" 
              className="btn btn-secondary"
              onClick={(e) => { e.preventDefault(); scrollToSection('services') }}
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
      <div className="hero-logos">
        <CompanyLogos companies={companies} embedded={true} />
      </div>
    </section>
  )
}

export default Hero
