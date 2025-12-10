import { useState, useEffect, useRef } from 'react'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const navRef = useRef<HTMLElement>(null)

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ]

  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY
          setScrolled(currentScrollY > 20)
          
          // Detect active section - throttled
          if (currentScrollY % 100 < 50) { // Only check every ~100px scroll
            const sections = navItems.map(item => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
            const navHeight = navRef.current?.offsetHeight || 80
            
            sections.forEach(section => {
              const rect = section.getBoundingClientRect()
              if (rect.top <= navHeight + 100 && rect.bottom >= navHeight) {
                setActiveSection(section.id)
              }
            })
          }
          
          lastScrollY = currentScrollY
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check on mount
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const navHeight = navRef.current?.offsetHeight || 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - navHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
      setIsMenuOpen(false)
      setActiveSection(id)
    }
  }

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="nav-brand">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
            <span className="brand-name">Michael Maz</span>
            <span className="brand-tagline">Career Consultant</span>
          </a>
        </div>
        
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id) }}
                className={activeSection === item.id ? 'active' : ''}
              >
                <span className="nav-label">{item.label}</span>
                <span className="nav-indicator"></span>
              </a>
            </li>
          ))}
        </ul>
        
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
