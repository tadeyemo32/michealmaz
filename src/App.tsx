import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import GlassHeroSection from './components/GlassHeroSection'
import About from './components/About'
import Services from './components/Services'
import CompanyLogos from './components/CompanyLogos'
import Blog from './components/Blog'
import SocialMedia from './components/SocialMedia'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminPanel from './components/AdminPanel'
import './App.css'

function App() {
  const [showAdmin, setShowAdmin] = useState(false)

  useEffect(() => {
    // Check for admin parameter in URL
    const params = new URLSearchParams(window.location.search)
    if (params.get('admin') === 'true') {
      setShowAdmin(true)
    }

    // Handle smooth scrolling manually for better control
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href^="#"]')
      if (anchor) {
        e.preventDefault()
        const href = anchor.getAttribute('href')
        if (href) {
          const targetId = href.substring(1)
          const targetElement = document.getElementById(targetId)
          if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            })
          }
        }
      }
    }

    document.addEventListener('click', handleSmoothScroll)
    return () => document.removeEventListener('click', handleSmoothScroll)
  }, [])

  if (showAdmin) {
    return <AdminPanel />
  }

  return (
    <div className="App">
      <Navbar />
      <GlassHeroSection />
      <About />
      <Services />
      <Blog />
      <SocialMedia />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
