import { useEffect, useState, useRef } from 'react'
import './SocialMedia.css'

interface TikTokVideo {
  id: string
  video_url: string
  thumbnail_url: string
  title: string
  created_time: string
  view_count?: number
  like_count?: number
}

const SocialMedia = () => {
  const [videos, setVideos] = useState<TikTokVideo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const videoCardsRef = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    fetchTikTokVideos()
  }, [])

  useEffect(() => {
    if (loading || error) return

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    videoCardsRef.current.forEach(card => {
      if (card) {
        observer.observe(card)
      }
    })

    return () => {
      videoCardsRef.current.forEach(card => {
        if (card) observer.unobserve(card)
      })
    }
  }, [loading, error])

  const fetchTikTokVideos = async () => {
    try {
      setLoading(true)
      
      // TODO: Replace with actual TikTok API endpoint
      // You'll need to:
      // 1. Set up TikTok Developer account
      // 2. Get API credentials
      // 3. Implement OAuth flow
      // 4. Use TikTok Research API or Business API
      
      // Example API call structure:
      // const response = await fetch('https://open.tiktokapis.com/v2/research/video/query/', {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${TIKTOK_ACCESS_TOKEN}`,
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({
      //     query: {
      //       and: [
      //         { operation: 'EQ', field_name: 'username', field_values: ['_michaelmaz_'] }
      //       ]
      //     },
      //     max_count: 3
      //   })
      // })
      
      // For demo purposes, using placeholder data
      // In production, replace this with actual API call
      setTimeout(() => {
        const mockVideos: TikTokVideo[] = [
          {
            id: '1',
            video_url: 'https://www.tiktok.com/@_michaelmaz_/video/example1',
            thumbnail_url: 'https://via.placeholder.com/300x400/1e3a8a/ffffff?text=TikTok+Video+1',
            title: 'How to negotiate your first job offer',
            created_time: '2024-03-15T10:00:00Z',
            view_count: 12500,
            like_count: 850
          },
          {
            id: '2',
            video_url: 'https://www.tiktok.com/@_michaelmaz_/video/example2',
            thumbnail_url: 'https://via.placeholder.com/300x400/1e40af/ffffff?text=TikTok+Video+2',
            title: 'LinkedIn profile tips that get you noticed',
            created_time: '2024-03-12T14:30:00Z',
            view_count: 18900,
            like_count: 1200
          },
          {
            id: '3',
            video_url: 'https://www.tiktok.com/@_michaelmaz_/video/example3',
            thumbnail_url: 'https://via.placeholder.com/300x400/2563eb/ffffff?text=TikTok+Video+3',
            title: 'Career change at 30: What I wish I knew',
            created_time: '2024-03-10T09:15:00Z',
            view_count: 22100,
            like_count: 1650
          }
        ]
        setVideos(mockVideos)
        setLoading(false)
      }, 1000)
    } catch (err) {
      setError('Unable to load TikTok videos. Please check the API configuration.')
      setLoading(false)
      console.error('TikTok API Error:', err)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const formatCount = (count?: number) => {
    if (!count) return ''
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`
    }
    return count.toString()
  }

  return (
    <section id="social" className="social-media">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Latest on TikTok</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Follow along for daily career tips and insights</p>
        </div>

        {loading && (
          <div className="social-loading">
            <div className="loading-spinner"></div>
            <p>Loading videos...</p>
          </div>
        )}

        {error && (
          <div className="social-error">
            <p>{error}</p>
            <p className="error-note">
              To connect TikTok: Set up TikTok Developer API credentials and update the API endpoint in SocialMedia.tsx
            </p>
          </div>
        )}

        {!loading && !error && videos.length > 0 && (
          <>
            <div className="social-header">
              <a 
                href="https://www.tiktok.com/@_michaelmaz_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="tiktok-link"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="tiktok-icon">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
                Follow @_michaelmaz_ on TikTok
              </a>
            </div>

            <div className="videos-grid">
              {videos.map((video, index) => (
                <a
                  key={video.id}
                  href={video.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-card"
                  ref={(el) => videoCardsRef.current[index] = el}
                >
                  <div className="video-thumbnail">
                    <img src={video.thumbnail_url} alt={video.title} />
                    <div className="video-play-overlay">
                      <svg viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                  <div className="video-info">
                    <h3 className="video-title">{video.title}</h3>
                    <div className="video-meta">
                      <span className="video-date">{formatDate(video.created_time)}</span>
                      {video.view_count && (
                        <div className="video-stats">
                          <span className="video-views">{formatCount(video.view_count)} views</span>
                          {video.like_count && (
                            <span className="video-likes">{formatCount(video.like_count)} likes</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default SocialMedia

