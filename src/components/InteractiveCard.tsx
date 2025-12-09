import { useState, useRef, useEffect } from 'react'
import AnimatedBorder from './AnimatedBorder'
import './InteractiveCard.css'

interface InteractiveCardProps {
  children: React.ReactNode
  className?: string
  borderIntensity?: 'light' | 'medium' | 'strong'
  glowOnHover?: boolean
}

const InteractiveCard = ({ 
  children, 
  className = '', 
  borderIntensity = 'medium',
  glowOnHover = true 
}: InteractiveCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cardRef.current && isHovered) {
        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / 10
        const rotateY = (centerX - x) / 10
        
        setTilt({ x: rotateX, y: rotateY })
      }
    }

    const handleMouseLeave = () => {
      setIsHovered(false)
      setTilt({ x: 0, y: 0 })
    }

    if (isHovered) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isHovered])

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

