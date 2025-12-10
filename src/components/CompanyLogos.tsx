import { useState, useEffect } from 'react'
import './CompanyLogos.css'

interface Company {
  id: number
  name: string
  logo: string
  logoImageUrl?: string
  logoSlug?: string
  website?: string
  active: boolean
}

// Map company names to logo file slugs
const getLogoSlug = (companyName: string): string => {
  const slugMap: { [key: string]: string } = {
    'JPMorgan Chase': 'jpmorgan-chase',
    'Goldman Sachs': 'goldman-sachs',
    'Rothschild & Co': 'rothschild',
    'Morgan Stanley': 'morgan-stanley',
    'BlackRock': 'blackrock',
    'Deutsche Bank': 'deutsche-bank',
    'Credit Suisse': 'credit-suisse',
    'Barclays': 'barclays',
  }
  return slugMap[companyName] || companyName.toLowerCase().replace(/\s+/g, '-')
}

interface CompanyLogosProps {
  companies?: Company[]
  isAdmin?: boolean
  onUpdate?: (companies: Company[]) => void
  embedded?: boolean
}

const CompanyLogos = ({ companies: propCompanies, isAdmin = false, onUpdate, embedded = false }: CompanyLogosProps) => {
  const [companies, setCompanies] = useState<Company[]>([])

  useEffect(() => {
    if (propCompanies) {
      setCompanies(propCompanies)
    } else {
      // Load from localStorage or use default
      const saved = localStorage.getItem('companyLogos')
      if (saved) {
        setCompanies(JSON.parse(saved))
      } else {
        // Default companies with local SVG logos
        const defaultCompanies: Company[] = [
          { 
            id: 1, 
            name: 'JPMorgan Chase', 
            logo: 'JPM', 
            logoSlug: 'jpmorgan-chase',
            website: 'https://www.jpmorganchase.com', 
            active: true 
          },
          { 
            id: 2, 
            name: 'Goldman Sachs', 
            logo: 'GS', 
            logoSlug: 'goldman-sachs',
            website: 'https://www.goldmansachs.com', 
            active: true 
          },
          { 
            id: 3, 
            name: 'Rothschild & Co', 
            logo: 'Rothschild', 
            logoSlug: 'rothschild',
            website: 'https://www.rothschild.com', 
            active: true 
          },
          { 
            id: 4, 
            name: 'Morgan Stanley', 
            logo: 'MS', 
            logoSlug: 'morgan-stanley',
            website: 'https://www.morganstanley.com', 
            active: true 
          },
          { 
            id: 5, 
            name: 'BlackRock', 
            logo: 'BlackRock', 
            logoSlug: 'blackrock',
            website: 'https://www.blackrock.com', 
            active: true 
          },
          { 
            id: 6, 
            name: 'Deutsche Bank', 
            logo: 'DB', 
            logoSlug: 'deutsche-bank',
            website: 'https://www.db.com', 
            active: true 
          },
          { 
            id: 7, 
            name: 'Credit Suisse', 
            logo: 'CS', 
            logoSlug: 'credit-suisse',
            website: 'https://www.credit-suisse.com', 
            active: true 
          },
          { 
            id: 8, 
            name: 'Barclays', 
            logo: 'Barclays', 
            logoSlug: 'barclays',
            website: 'https://www.barclays.com', 
            active: true 
          },
        ]
        setCompanies(defaultCompanies)
        localStorage.setItem('companyLogos', JSON.stringify(defaultCompanies))
      }
    }
  }, [propCompanies])

  const activeCompanies = companies.filter(c => c.active)

  const content = (
    <>
      {!embedded && (
        <div className="logos-header">
          <p className="logos-subtitle">Trusted by professionals at leading firms</p>
        </div>
      )}
      <div className="logos-container">
          <div className="logos-scroll">
            {activeCompanies.map((company) => {
              const logoSlug = company.logoSlug || getLogoSlug(company.name)
              // Use actual file names from assets folder
              let fileName = logoSlug
              if (company.name === 'Goldman Sachs') {
                fileName = 'Goldman_Sachs_logo'
              } else if (company.name === 'Rothschild & Co') {
                fileName = 'Rothschild_logo'
              }
              const logoPath = `/assets/logos/${fileName}.svg`
              
              return (
                <div key={company.id} className="logo-item">
                  {company.website ? (
                    <a 
                      href={company.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="logo-link"
                    >
                      <img 
                        src={logoPath} 
                        alt={`${company.name} logo`}
                        className="logo-image"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const fallback = target.nextElementSibling as HTMLElement
                          if (fallback) fallback.style.display = 'block'
                        }}
                      />
                      <span className="logo-text" style={{ display: 'none' }}>
                        {company.logo}
                      </span>
                    </a>
                  ) : (
                    <div className="logo-link">
                      <img 
                        src={logoPath} 
                        alt={`${company.name} logo`}
                        className="logo-image"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const fallback = target.nextElementSibling as HTMLElement
                          if (fallback) fallback.style.display = 'block'
                        }}
                      />
                      <span className="logo-text" style={{ display: 'none' }}>
                        {company.logo}
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
            {/* Duplicate for seamless loop */}
            {activeCompanies.map((company) => {
              const logoSlug = company.logoSlug || getLogoSlug(company.name)
              // Use actual file names from assets folder
              let fileName = logoSlug
              if (company.name === 'Goldman Sachs') {
                fileName = 'Goldman_Sachs_logo'
              } else if (company.name === 'Rothschild & Co') {
                fileName = 'Rothschild_logo'
              }
              const logoPath = `/assets/logos/${fileName}.svg`
              
              return (
                <div key={`duplicate-${company.id}`} className="logo-item">
                  {company.website ? (
                    <a 
                      href={company.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="logo-link"
                    >
                      <img 
                        src={logoPath} 
                        alt={`${company.name} logo`}
                        className="logo-image"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const fallback = target.nextElementSibling as HTMLElement
                          if (fallback) fallback.style.display = 'block'
                        }}
                      />
                      <span className="logo-text" style={{ display: 'none' }}>
                        {company.logo}
                      </span>
                    </a>
                  ) : (
                    <div className="logo-link">
                      <img 
                        src={logoPath} 
                        alt={`${company.name} logo`}
                        className="logo-image"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const fallback = target.nextElementSibling as HTMLElement
                          if (fallback) fallback.style.display = 'block'
                        }}
                      />
                      <span className="logo-text" style={{ display: 'none' }}>
                        {company.logo}
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
    </>
  )

  if (embedded) {
    return <div className="company-logos-embedded">{content}</div>
  }

  return (
    <section id="companies" className="company-logos-section">
      <div className="container">
        {content}
      </div>
    </section>
  )
}

export default CompanyLogos

