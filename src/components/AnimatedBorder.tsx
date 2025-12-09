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
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        })
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove)
      return () => container.removeEventListener('mousemove', handleMouseMove)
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

