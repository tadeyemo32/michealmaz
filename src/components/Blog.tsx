import { useState, useEffect, useRef } from 'react'
import InteractiveCard from './InteractiveCard'
import ScrollReveal from './ScrollReveal'
import './Blog.css'

interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  date: string
  category: string
  readTime: string
  slug?: string
}

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const blogCardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (selectedPost) return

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

    blogCardsRef.current.forEach(card => {
      if (card) {
        observer.observe(card)
      }
    })

    return () => {
      blogCardsRef.current.forEach(card => {
        if (card) observer.unobserve(card)
      })
    }
  }, [selectedPost])

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Didn't Do Computer Science at Imperial? No Problem, I've Got You",
      excerpt: "You don't need a degree from a top university to land great roles. Here's how to compete when your background looks different.",
      content: "I see this all the time: students and job seekers who think they're at a disadvantage because they didn't go to a 'target' university. But here's what I've learned from delivering £2M+ in cost savings and helping 1,000+ people get jobs: your degree matters less than what you do with it. I'll show you how to reframe your experience and compete with anyone, regardless of where you studied.",
      date: "March 20, 2024",
      category: "Career Advice",
      readTime: "6 min read",
      slug: "didnt-do-computer-science-imperial-no-problem"
    },
    {
      id: 2,
      title: "Externships: The Work Experience Hack Most Students Don't Know About",
      excerpt: "Still struggling to get internships? Externships might be your best option—especially with the current 12-month offer.",
      content: "If you're still struggling to get work experience, internships, or placements, you might want to consider getting an EXTERNSHIP. I've partnered with Extern and they have a great offer that's not to be missed. Maybe the best gift to give this Christmas? Or best gift to ask for. They have a great 12 month offer at the moment that could be exactly what you need to break into your industry.",
      date: "March 18, 2024",
      category: "Students",
      readTime: "5 min read",
      slug: "externships-work-experience-hack-students"
    },
    {
      id: 3,
      title: "How I Delivered £10M in Cost Avoidance (And What It Teaches About Career Strategy)",
      excerpt: "The SMCR compliance project that saved a building society millions. The same principles apply to your career decisions.",
      content: "When I delivered the SMCR application that ensured compliance—avoiding a potential £10 million cost—I wasn't just following a process. I was thinking strategically about risk, requirements, and long-term impact. The same analytical approach I use in business analysis is exactly what I teach my career coaching clients. Here's how to apply business strategy thinking to your career.",
      date: "March 12, 2024",
      category: "Career Strategy",
      readTime: "7 min read",
      slug: "delivered-10m-cost-avoidance-career-strategy"
    },
    {
      id: 4,
      title: "From Mechanical Engineering to Business Analysis: How I Pivoted (And How You Can Too)",
      excerpt: "My Master's is in Mechanical Engineering. Now I'm a Business Analyst who's published FCA papers. Here's the path I took.",
      content: "People ask me all the time: 'How did you go from Mechanical Engineering to Business Analysis?' The truth is, the skills transfer more than you think. Lean, Six Sigma, process management—these are all business analysis skills. I'll walk you through how I made the transition and how you can apply the same framework to your own career change, whether you're switching industries or just starting out.",
      date: "March 5, 2024",
      category: "Career Transition",
      readTime: "8 min read",
      slug: "mechanical-engineering-business-analysis-pivot"
    },
    {
      id: 5,
      title: "The LinkedIn Post That Got 150K Views: What I Learned About Career Content",
      excerpt: "Building a platform to 25K followers taught me what actually works in career content. Here's what resonates.",
      content: "My platform has grown to 25,000 followers with 150,000 weekly views. But more importantly, it's helped over 1,000 people secure jobs and make career changes. I've learned what content actually moves the needle—and it's not what you think. Here's what works, what doesn't, and how to create career content that gets results.",
      date: "February 28, 2024",
      category: "Career Content",
      readTime: "6 min read",
      slug: "linkedin-post-150k-views-career-content"
    }
  ]

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post)
    // Update URL for sharing
    const slug = post.slug || `post-${post.id}`
    window.history.pushState({}, '', `#blog/${slug}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    updateMetaTags(post)
  }

  const handleBackToList = () => {
    setSelectedPost(null)
    window.history.pushState({}, '', '#blog')
    resetMetaTags()
  }

  const getShareUrl = (post: BlogPost) => {
    const slug = post.slug || `post-${post.id}`
    return `${window.location.origin}${window.location.pathname}#blog/${slug}`
  }

  const shareToTwitter = (post: BlogPost) => {
    const url = getShareUrl(post)
    const text = encodeURIComponent(`${post.title} by @_michaelmaz_`)
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`, '_blank', 'width=550,height=420')
  }

  const shareToLinkedIn = (post: BlogPost) => {
    const url = getShareUrl(post)
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank', 'width=550,height=420')
  }

  const shareToFacebook = (post: BlogPost) => {
    const url = getShareUrl(post)
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'width=550,height=420')
  }

  const copyLink = async (post: BlogPost) => {
    const url = getShareUrl(post)
    try {
      await navigator.clipboard.writeText(url)
      // Show temporary feedback
      const button = document.querySelector('.share-copy-button') as HTMLElement
      if (button) {
        const originalText = button.textContent
        button.textContent = 'Copied!'
        setTimeout(() => {
          if (button) button.textContent = originalText
        }, 2000)
      }
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const updateMetaTags = (post: BlogPost) => {
    // Update document title
    document.title = `${post.title} | Michael Maz - Career Consultant`
    
    // Update or create meta tags
    const updateMetaTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('property', property)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    }

    const url = getShareUrl(post)
    const description = post.excerpt
    const image = `${window.location.origin}/og-image.jpg` // You can add a default OG image

    updateMetaTag('og:title', post.title)
    updateMetaTag('og:description', description)
    updateMetaTag('og:url', url)
    updateMetaTag('og:type', 'article')
    updateMetaTag('og:image', image)
    
    updateMetaTag('twitter:card', 'summary_large_image')
    updateMetaTag('twitter:title', post.title)
    updateMetaTag('twitter:description', description)
    updateMetaTag('twitter:image', image)
    updateMetaTag('twitter:site', '@_michaelmaz_')
  }

  const resetMetaTags = () => {
    document.title = 'Michael Maz - Career Consultant'
  }

  useEffect(() => {
    // Handle browser back/forward buttons and initial load
    const handlePopState = () => {
      const hash = window.location.hash
      if (hash.startsWith('#blog/')) {
        const slug = hash.replace('#blog/', '')
        const post = blogPosts.find(p => (p.slug || `post-${p.id}`) === slug)
        if (post) {
          setSelectedPost(post)
          updateMetaTags(post)
        }
      } else if (hash === '#blog') {
        setSelectedPost(null)
        resetMetaTags()
      }
    }

    // Check initial hash on load
    handlePopState()

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [blogPosts])

  if (selectedPost) {
    return (
      <div className="blog-post-fullscreen">
        <div className="blog-post-container">
          <button className="back-button-fullscreen" onClick={handleBackToList}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            <span>Back to Blog</span>
          </button>
          <article className="blog-article-fullscreen">
            <div className="article-header">
              <span className="article-category">{selectedPost.category}</span>
              <h1 className="article-title">{selectedPost.title}</h1>
              <div className="article-meta">
                <span className="article-date">{selectedPost.date}</span>
                <span className="article-read-time">{selectedPost.readTime}</span>
              </div>
            </div>
            <div className="article-content">
              <p className="article-lead">{selectedPost.excerpt}</p>
              
              {/* Share Buttons */}
              <div className="article-share">
                <span className="share-label">Share this article:</span>
                <div className="share-buttons">
                  <button 
                    className="share-button share-twitter"
                    onClick={() => shareToTwitter(selectedPost)}
                    aria-label="Share on Twitter"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    Twitter
                  </button>
                  <button 
                    className="share-button share-linkedin"
                    onClick={() => shareToLinkedIn(selectedPost)}
                    aria-label="Share on LinkedIn"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    LinkedIn
                  </button>
                  <button 
                    className="share-button share-facebook"
                    onClick={() => shareToFacebook(selectedPost)}
                    aria-label="Share on Facebook"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </button>
                  <button 
                    className="share-button share-copy-button"
                    onClick={() => copyLink(selectedPost)}
                    aria-label="Copy link"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                    Copy Link
                  </button>
                </div>
              </div>

              <div className="article-body">
                <p>{selectedPost.content}</p>
                <p>This is where the full article content would go. In a real implementation, you'd fetch this from a CMS or markdown files. The content would be much longer and include multiple paragraphs, headings, lists, and other formatting.</p>
                <h2>Key Takeaways</h2>
                <ul>
                  <li>Practical advice you can implement immediately</li>
                  <li>Real examples from actual career transitions</li>
                  <li>Actionable frameworks you can use right away</li>
                </ul>
                <p>Want to dive deeper? Book a consultation to discuss your specific situation.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    )
  }

  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Career Insights</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Practical advice on job searching, salary negotiation, and career growth</p>
        </div>
            <div className="blog-grid">
              {blogPosts.map((post, index) => (
                <ScrollReveal key={post.id} delay={index * 100} direction="up">
                  <InteractiveCard borderIntensity="medium" glowOnHover={true}>
                    <article 
                      className="blog-card"
                      ref={(el) => blogCardsRef.current[index] = el}
                      onClick={() => handlePostClick(post)}
                    >
                      <div className="blog-card-header">
                        <span className="blog-category">{post.category}</span>
                        <span className="blog-read-time">{post.readTime}</span>
                      </div>
                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                      <div className="blog-card-footer">
                        <span className="blog-date">{post.date}</span>
                        <span className="blog-read-more">Read more →</span>
                      </div>
                    </article>
                  </InteractiveCard>
                </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog

