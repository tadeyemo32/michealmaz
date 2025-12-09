import { useState, useEffect } from 'react'
import './AdminPanel.css'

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

const AdminPanel = () => {
  const [companies, setCompanies] = useState<Company[]>([])
  const [isEditing, setIsEditing] = useState<number | null>(null)
  const [editingCompany, setEditingCompany] = useState<Partial<Company>>({})
  const [showAddForm, setShowAddForm] = useState(false)
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('companyLogos')
    if (saved) {
      setCompanies(JSON.parse(saved))
    } else {
      const defaultCompanies: Company[] = [
        { id: 1, name: 'JPMorgan Chase', logo: 'JPM', logoSlug: 'jpmorgan-chase', website: 'https://www.jpmorganchase.com', active: true },
        { id: 2, name: 'Goldman Sachs', logo: 'GS', logoSlug: 'goldman-sachs', website: 'https://www.goldmansachs.com', active: true },
        { id: 3, name: 'Rothschild & Co', logo: 'Rothschild', logoSlug: 'rothschild', website: 'https://www.rothschild.com', active: true },
        { id: 4, name: 'Morgan Stanley', logo: 'MS', logoSlug: 'morgan-stanley', website: 'https://www.morganstanley.com', active: true },
        { id: 5, name: 'BlackRock', logo: 'BlackRock', logoSlug: 'blackrock', website: 'https://www.blackrock.com', active: true },
        { id: 6, name: 'Deutsche Bank', logo: 'DB', logoSlug: 'deutsche-bank', website: 'https://www.db.com', active: true },
        { id: 7, name: 'Credit Suisse', logo: 'CS', logoSlug: 'credit-suisse', website: 'https://www.credit-suisse.com', active: true },
        { id: 8, name: 'Barclays', logo: 'Barclays', logoSlug: 'barclays', website: 'https://www.barclays.com', active: true },
      ]
      setCompanies(defaultCompanies)
      localStorage.setItem('companyLogos', JSON.stringify(defaultCompanies))
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple password check - in production, use proper authentication
    if (password === 'admin2024') {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      alert('Incorrect password')
    }
  }

  const handleSave = () => {
    localStorage.setItem('companyLogos', JSON.stringify(companies))
    alert('Companies saved successfully!')
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const newCompany: Company = {
      id: Date.now(),
      name: editingCompany.name || '',
      logo: editingCompany.logo || '',
      logoSlug: editingCompany.logoSlug || (editingCompany.name ? getLogoSlug(editingCompany.name) : ''),
      website: editingCompany.website || '',
      active: editingCompany.active !== undefined ? editingCompany.active : true
    }
    setCompanies([...companies, newCompany])
    setEditingCompany({})
    setShowAddForm(false)
    handleSave()
  }

  const handleEdit = (company: Company) => {
    setIsEditing(company.id)
    setEditingCompany(company)
  }

  const handleUpdate = () => {
    if (isEditing) {
      setCompanies(companies.map(c => 
        c.id === isEditing ? { ...c, ...editingCompany } : c
      ))
      setIsEditing(null)
      setEditingCompany({})
      handleSave()
    }
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this company?')) {
      setCompanies(companies.filter(c => c.id !== id))
      handleSave()
    }
  }

  const toggleActive = (id: number) => {
    setCompanies(companies.map(c => 
      c.id === id ? { ...c, active: !c.active } : c
    ))
    handleSave()
  }

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="login-container">
          <h2>Admin Panel</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
          <p className="login-hint">Default password: admin2024</p>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>Company Logos Admin</h2>
        <button onClick={() => setIsAuthenticated(false)} className="logout-btn">Logout</button>
      </div>
      
      <div className="admin-actions">
        <button onClick={() => setShowAddForm(!showAddForm)} className="add-btn">
          {showAddForm ? 'Cancel' : '+ Add Company'}
        </button>
        <button onClick={handleSave} className="save-btn">Save All</button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="admin-form">
          <h3>Add New Company</h3>
          <input
            type="text"
            placeholder="Company Name"
            value={editingCompany.name || ''}
            onChange={(e) => setEditingCompany({ ...editingCompany, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Logo Text (e.g., JPM, GS) - fallback if image fails"
            value={editingCompany.logo || ''}
            onChange={(e) => setEditingCompany({ ...editingCompany, logo: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Logo Slug (e.g., jpmorgan-chase) - filename in /public/logos/"
            value={editingCompany.logoSlug || ''}
            onChange={(e) => setEditingCompany({ ...editingCompany, logoSlug: e.target.value })}
          />
          <small style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '-0.5rem', marginBottom: '1rem' }}>
            Logo file should be at: /public/logos/[slug].svg
          </small>
          <input
            type="url"
            placeholder="Website URL (optional)"
            value={editingCompany.website || ''}
            onChange={(e) => setEditingCompany({ ...editingCompany, website: e.target.value })}
          />
          <label>
            <input
              type="checkbox"
              checked={editingCompany.active !== undefined ? editingCompany.active : true}
              onChange={(e) => setEditingCompany({ ...editingCompany, active: e.target.checked })}
            />
            Active
          </label>
          <button type="submit">Add Company</button>
        </form>
      )}

      <div className="companies-list">
        {companies.map((company) => (
          <div key={company.id} className="company-item">
            {isEditing === company.id ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={editingCompany.name || ''}
                  onChange={(e) => setEditingCompany({ ...editingCompany, name: e.target.value })}
                  placeholder="Company Name"
                />
                <input
                  type="text"
                  value={editingCompany.logo || ''}
                  onChange={(e) => setEditingCompany({ ...editingCompany, logo: e.target.value })}
                  placeholder="Logo Text"
                />
                <input
                  type="text"
                  value={editingCompany.logoSlug || ''}
                  onChange={(e) => setEditingCompany({ ...editingCompany, logoSlug: e.target.value })}
                  placeholder="Logo Slug (e.g., jpmorgan-chase)"
                />
                <input
                  type="url"
                  value={editingCompany.website || ''}
                  onChange={(e) => setEditingCompany({ ...editingCompany, website: e.target.value })}
                  placeholder="Website URL"
                />
                <label>
                  <input
                    type="checkbox"
                    checked={editingCompany.active !== undefined ? editingCompany.active : true}
                    onChange={(e) => setEditingCompany({ ...editingCompany, active: e.target.checked })}
                  />
                  Active
                </label>
                <div className="edit-actions">
                  <button onClick={handleUpdate}>Save</button>
                  <button onClick={() => { setIsEditing(null); setEditingCompany({}) }}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div className="company-info">
                  <div className="company-logo-preview">
                    {company.logoSlug ? (
                      (() => {
                        // Use actual file names from assets folder
                        let fileName = company.logoSlug
                        if (company.name === 'Goldman Sachs') {
                          fileName = 'Goldman_Sachs_logo'
                        } else if (company.name === 'Rothschild & Co') {
                          fileName = 'Rothschild_logo'
                        }
                        return (
                          <img 
                            src={`/assets/logos/${fileName}.svg`} 
                            alt={`${company.name} logo`}
                            className="logo-preview-image"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                              const fallback = target.nextElementSibling as HTMLElement
                              if (fallback) fallback.style.display = 'block'
                            }}
                          />
                        )
                      })()
                    ) : null}
                    <span className="logo-preview-text" style={{ display: company.logoSlug ? 'none' : 'block' }}>
                      {company.logo}
                    </span>
                  </div>
                  <div className="company-details">
                    <h4>{company.name}</h4>
                    {company.logoSlug && (() => {
                      let fileName = company.logoSlug
                      if (company.name === 'Goldman Sachs') {
                        fileName = 'Goldman_Sachs_logo'
                      } else if (company.name === 'Rothschild & Co') {
                        fileName = 'Rothschild_logo'
                      }
                      return <p className="company-logo-url">/assets/logos/{fileName}.svg</p>
                    })()}
                    {company.website && <p className="company-website">{company.website}</p>}
                    <span className={`status-badge ${company.active ? 'active' : 'inactive'}`}>
                      {company.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
                <div className="company-actions">
                  <button onClick={() => toggleActive(company.id)} className="toggle-btn">
                    {company.active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button onClick={() => handleEdit(company)} className="edit-btn">Edit</button>
                  <button onClick={() => handleDelete(company.id)} className="delete-btn">Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminPanel

