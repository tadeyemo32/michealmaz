import { useState, useRef, useEffect } from 'react'
import AnimatedBorder from './AnimatedBorder'
import './InteractiveCard.css'

interface InteractiveCardProps {
  children: React.ReactNode
  className?: string
  borderIntensity?: 'light' | 'medium' | 'strong'
  glowOnHover?: boolean
  maxTilt?: number
}

const InteractiveCard = ({ 
  children, 
  className = '', 
  borderIntensity = 'medium',
  glowOnHover = true,
  maxTilt = 15
}: InteractiveCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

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
        if (cardRef.current && isHovered) {
          const rect = cardRef.current.getBoundingClientRect()
          const x = e.clientX - rect.left
          const y = e.clientY - rect.top
          const centerX = rect.width / 2
          const centerY = rect.height / 2
          const rotateX = (y - centerY) / 10
          const rotateY = (centerX - x) / 10
          
          // Clamp rotation values to maxTilt
          const clampedX = Math.max(-maxTilt, Math.min(maxTilt, rotateX))
          const clampedY = Math.max(-maxTilt, Math.min(maxTilt, rotateY))
          
          setTilt({ x: clampedX, y: clampedY })
        }
      })
    }

    const handleMouseLeave = () => {
      setIsHovered(false)
      setTilt({ x: 0, y: 0 })
    }

    if (isHovered) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      window.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [isHovered, maxTilt])

  return (
    <AnimatedBorder intensity={borderIntensity}>
      <div
        ref={cardRef}
        className={`interactive-card ${className} ${isHovered ? 'hovered' : ''} ${glowOnHover ? 'glow-enabled' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {children}
      </div>
    </AnimatedBorder>
  )
}

export default InteractiveCard

