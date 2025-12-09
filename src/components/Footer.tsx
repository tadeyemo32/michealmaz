import './Footer.css'

const Footer = () => {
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
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <h3>Michael Maz</h3>
            <p className="footer-tagline">Business Analyst delivering £2M+ in cost savings. Career coach helping 1,000+ people secure jobs.</p>
            <div className="footer-stats">
              <div className="footer-stat">
                <span className="stat-number">1,000+</span>
                <span className="stat-label">People Helped</span>
              </div>
              <div className="footer-stat">
                <span className="stat-number">25K</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="footer-stat">
                <span className="stat-number">£2M+</span>
                <span className="stat-label">Cost Savings</span>
              </div>
            </div>
          </div>
          <div className="footer-links-grid">
            <div className="footer-column">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>Home</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>About</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Services</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                <li><a href="#blog" onClick={(e) => { e.preventDefault(); scrollToSection('blog') }}>Blog</a></li>
                <li><a href="#social" onClick={(e) => { e.preventDefault(); scrollToSection('social') }}>TikTok</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Connect</h4>
              <div className="social-links">
                <a href="https://www.linkedin.com/in/michael-maz" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a href="https://www.tiktok.com/@_michaelmaz_" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Michael Maz. All rights reserved. | michaelmaz.co.uk</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

