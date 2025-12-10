import { useEffect, useRef } from 'react'
<<<<<<< HEAD
<<<<<<< HEAD
import InteractiveCard from './InteractiveCard'
import ScrollReveal from './ScrollReveal'
import { useParallax } from '../hooks/useParallax'
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
import './About.css'

const About = () => {
  const statRefs = useRef<(HTMLDivElement | null)[]>([])
  const imageRef = useRef<HTMLDivElement>(null)
  const parallaxOffset = useParallax(0.2)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLDivElement
          const targetValue = parseInt(target.getAttribute('data-target') || '0')
          const suffix = target.getAttribute('data-suffix') || ''
          // Set initial value to prevent layout shift
          target.textContent = '0' + suffix
          animateCounter(target, targetValue)
          observer.unobserve(target)
        }
      })
    }, observerOptions)

    statRefs.current.forEach(stat => {
      if (stat) observer.observe(stat)
    })

    return () => {
      statRefs.current.forEach(stat => {
        if (stat) observer.unobserve(stat)
      })
    }
  }, [])

  const animateCounter = (element: HTMLDivElement, target: number, duration = 1500) => {
    const suffix = element.getAttribute('data-suffix') || ''
    let start = 0
    const increment = target / (duration / 16)
    let lastValue = 0
    
    const timer = setInterval(() => {
      start += increment
      const currentValue = Math.floor(start)
      
      // Only update if value changed to reduce repaints
      if (currentValue !== lastValue) {
        element.textContent = currentValue.toString() + suffix
        lastValue = currentValue
      }
      
      if (start >= target) {
        element.textContent = target.toString() + suffix
        clearInterval(timer)
      }
    }, 16)
  }

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Michael</h2>
          <div className="title-underline"></div>
        </div>
        <div className="about-content">
<<<<<<< HEAD
<<<<<<< HEAD
          <ScrollReveal delay={0} direction="left">
            <div 
              className="about-image-wrapper animate-scale"
              ref={imageRef}
              style={{
                transform: `translateY(${parallaxOffset * 0.3}px)`,
              }}
            >
              <div className="profile-picture animate-rotate">
                <img 
                  src="/1582277548837.jpeg" 
                  alt="Michael Maz"
                  className="profile-img"
                  onError={(e) => {
                    // Fallback if image fails to load
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={150} direction="right">
            <div className="about-text glass-card">
            <div className="glass-card-content">
              <p className="lead">
                I'm a Business Analyst who's delivered over £2 million in hard cost savings and £10 million in cost avoidance. But my real passion is helping people get the jobs they want.
              </p>
              <p>
                After years working at companies like Nationwide, Legal & General, and Capco, I started sharing career advice on social media. The platform grew to 25,000 followers with 150,000 weekly views. More importantly, it's helped over 1,000 people secure jobs and make career changes.
              </p>
              <p>
                I've published an FCA paper, worked on regulatory compliance projects worth millions, and built systems that keep businesses compliant. Now I use that same analytical approach to help students, job seekers, and experienced professionals navigate their careers.
              </p>
              <p>
                Based in Nottingham, UK. Master's in Mechanical Engineering, Six Sigma Black Belt. Founder of michaelmaz.co.uk since 2022.
              </p>
=======
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
          <div className="about-image-wrapper animate-scale">
            <div className="profile-picture animate-rotate">
              <img 
                src="https://via.placeholder.com/300/1e3a8a/ffffff?text=Michael+Maz" 
                alt="Michael Maz"
                className="profile-img"
                onError={(e) => {
                  // Fallback if image fails to load
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
<<<<<<< HEAD
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
=======
>>>>>>> parent of a4a3997 (nice animations and theme checkpoint)
            </div>
          </div>
          <div className="about-text">
            <p className="lead">
              I'm a Business Analyst who's delivered over £2 million in hard cost savings and £10 million in cost avoidance. But my real passion is helping people get the jobs they want.
            </p>
            <p>
              After years working at companies like Nationwide, Legal & General, and Capco, I started sharing career advice on social media. The platform grew to 25,000 followers with 150,000 weekly views. More importantly, it's helped over 1,000 people secure jobs and make career changes.
            </p>
            <p>
              I've published an FCA paper, worked on regulatory compliance projects worth millions, and built systems that keep businesses compliant. Now I use that same analytical approach to help students, job seekers, and experienced professionals navigate their careers.
            </p>
            <p>
              Based in Nottingham, UK. Master's in Mechanical Engineering, Six Sigma Black Belt. Founder of michaelmaz.co.uk since 2022.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <div 
                className="stat-number" 
                data-target="1000"
                data-suffix="+"
                ref={(el) => statRefs.current[0] = el}
              >
                0+
              </div>
              <div className="stat-label">People Helped Into Jobs</div>
            </div>
            <div className="stat-card">
              <div 
                className="stat-number" 
                data-target="25"
                data-suffix="K"
                ref={(el) => statRefs.current[1] = el}
              >
                0K
              </div>
              <div className="stat-label">Social Media Followers</div>
            </div>
            <div className="stat-card">
              <div 
                className="stat-number" 
                data-target="150"
                data-suffix="K"
                ref={(el) => statRefs.current[2] = el}
              >
                0K
              </div>
              <div className="stat-label">Weekly Post Views</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
