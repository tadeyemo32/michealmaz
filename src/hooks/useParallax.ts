import { useEffect, useState } from 'react'

export const useParallax = (speed: number = 0.5) => {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let rafId: number | null = null
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      
      rafId = requestAnimationFrame(() => {
        const currentScrollY = window.scrollY
        const scrollDelta = currentScrollY - lastScrollY
        
        if (Math.abs(scrollDelta) > 0) {
          setOffset(currentScrollY * speed)
          lastScrollY = currentScrollY
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial call
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [speed])

  return offset
}

export const useParallaxElement = (elementRef: React.RefObject<HTMLElement>, speed: number = 0.5) => {
  useEffect(() => {
    if (!elementRef.current) return

    let rafId: number | null = null
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      
      rafId = requestAnimationFrame(() => {
        const currentScrollY = window.scrollY
        const scrollDelta = currentScrollY - lastScrollY
        
        if (Math.abs(scrollDelta) > 0 && elementRef.current) {
          const offset = currentScrollY * speed
          elementRef.current.style.transform = `translateY(${offset}px)`
          lastScrollY = currentScrollY
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [elementRef, speed])
}

