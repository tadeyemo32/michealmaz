import { useEffect, useRef, useState } from 'react'
import './AnimatedBorder.css'

interface AnimatedBorderProps {
  children: React.ReactNode
  className?: string
  intensity?: 'light' | 'medium' | 'strong'
}

const AnimatedBorder = ({ children, className = '', intensity = 'medium' }: AnimatedBorderProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let rafId: number | null = null
    let lastUpdate = 0
    const throttleMs = 32 // ~30fps for border animation

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastUpdate < throttleMs) return
      lastUpdate = now

      if (rafId) cancelAnimationFrame(rafId)
      
      rafId = requestAnimationFrame(() => {
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect()
          setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
          })
        }
      })
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove, { passive: true })
      return () => {
        container.removeEventListener('mousemove', handleMouseMove)
        if (rafId) cancelAnimationFrame(rafId)
      }
    }
  }, [])

  const intensityClass = `intensity-${intensity}`

  return (
    <div
      ref={containerRef}
      className={`animated-border-container ${className} ${intensityClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        '--mouse-x': `${mousePosition.x}px`,
        '--mouse-y': `${mousePosition.y}px`,
      } as React.CSSProperties}
    >
      <div className="animated-border-gradient"></div>
      <div className="animated-border-content">
        {children}
      </div>
    </div>
  )
}

export default AnimatedBorder

