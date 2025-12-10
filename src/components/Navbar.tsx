import { useState, useEffect } from 'react'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
<<<<<<< HEAD
<<<<<<< HEAD
  const [activeSection, setActiveSection] = useState('home')
  const navRef = useRef<HTMLElement>(null)
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
<<<<<<< HEAD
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
    
=======
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
=======

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
      setIsMenuOpen(false)
      setActiveSection(id)
    }
  }

  return (
<<<<<<< HEAD
<<<<<<< HEAD
    <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
=======
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
        <div className="nav-brand">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
            <span className="brand-name">Michael Maz</span>
            <span className="brand-tagline">Career Consultant</span>
          </a>
        </div>
        
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
<<<<<<< HEAD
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
=======
          <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>Home</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>About</a></li>
          <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Services</a></li>
          <li><a href="#blog" onClick={(e) => { e.preventDefault(); scrollToSection('blog') }}>Blog</a></li>
          <li><a href="#social" onClick={(e) => { e.preventDefault(); scrollToSection('social') }}>TikTok</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a></li>
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
        </ul>
        
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
<<<<<<< HEAD
<<<<<<< HEAD
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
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
