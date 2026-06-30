import { useEffect, useState } from 'react'
import './App.css'
import thee from './assets/thee.png'

const SOLUTIONS_API =
  'https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/6700d26f-7f30-458e-a1e0-ff17612b1d96_solution.json'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Contact', href: '#contact' },
]

const heroStats = [
  { value: '20,000+', label: 'Transactions / Sec' },
  { value: '36+', label: 'Countries' },
  { value: '1M+', label: 'Trade per Day' },
]

const features = [
  {
    icon: '⚡',
    title: 'Instant Execution',
    description: 'High-speed trades and settlement across all supported networks.',
  },
  {
    icon: '🔒',
    title: 'Secure Wallet',
    description: 'Private key management and layered encryption protect every asset.',
  },
  {
    icon: '🌐',
    title: 'Cross-Chain Access',
    description: 'Navigate multiple blockchains from one unified crypto hub.',
  },
  {
    icon: '📈',
    title: 'Market Insights',
    description: 'Real-time analytics that keep your community ahead of trends.',
  },
]

const ecosystem = [
  {
    title: 'Probinár',
    description:
      'Blockchain education and research platform for community builders and learners.',
    icon: '🧠',
  },
  {
    title: 'Stake UPRO',
    description:
      'Earn rewards and strengthen network security by staking UPRO tokens.',
    icon: '⛓️',
  },
  {
    title: 'UPRO Bazaar',
    description:
      'A decentralized marketplace for digital assets, NFTs, and crypto utilities.',
    icon: '🛒',
  },
]

function App() {
  const [solutions, setSolutions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(SOLUTIONS_API)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load solutions')
        }
        return response.json()
      })
      .then((data) => {
        setSolutions(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">UPRO</span>
          <span className="brand-subtitle">Pinnacle of Crypto Communities</span>
        </div>
        <nav className="main-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="cta-button" href="#contact">
          Contact Us
        </a>
      </header>

      <main>
        <section className="hero-panel" id="home">
          <div className="hero-copy">
            <span className="eyebrow">Pinnacle of Crypto Communities</span>
            <h1>Your Gateway to Unrestricted Financial Freedom</h1>
            <p className="hero-text">
              At UPRO, we combine secure crypto infrastructure with community-first
              solutions. Experience a seamless financial journey built for the next
              generation of decentralized finance.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#solutions">
                Explore Solutions
              </a>
              <a className="btn btn-secondary" href="#ecosystem">
                Learn More
              </a>
            </div>
            <div className="hero-stats">
              {heroStats.map((item) => (
                <div key={item.label} className="hero-stat">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-frame">
              <img src={thee} alt="Crypto community illustration" />
              <div className="hero-panel-card">
                <span className="panel-title">Your community, powered by crypto innovation</span>
                <p>
                  Discover tools, wallets, and markets designed to unlock financial
                  freedom for every member of your ecosystem.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <small>Features</small>
            <h2>Built for fast, secure, and modern crypto communities</h2>
            <p>
              UPRO delivers smart finance, secure wallets, and cross-chain access in a
              polished interface for active digital communities.
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="solutions-section" id="solutions">
          <div className="section-heading">
            <small>Solutions</small>
            <h2>Discover the crypto tools that drive UPRO</h2>
            <p>Dynamic offerings loaded from the solutions API with live status labels.</p>
          </div>

          {loading ? (
            <div className="status-block">Loading solutions...</div>
          ) : error ? (
            <div className="status-block status-error">{error}</div>
          ) : (
            <div className="solutions-grid">
              {solutions.map((solution) => (
                <article key={solution.id} className="solution-card">
                  <div className="solution-top">
                    <div className="solution-pill">{solution.status}</div>
                    <span className="solution-number">{solution.id}</span>
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="ecosystem-section" id="ecosystem">
          <div className="section-heading">
            <small>Ecosystem</small>
            <h2>Empowering communities through dedicated crypto services</h2>
            <p>
              Explore UPRO’s ecosystem components that support education, staking,
              and the digital marketplace.
            </p>
          </div>
          <div className="ecosystem-grid">
            {ecosystem.map((item) => (
              <article key={item.title} className="ecosystem-card">
                <div className="ecosystem-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="footer-top">
          <div>
            <span className="footer-logo">UPRO</span>
            <p>Connecting crypto communities with secure finance, trading, and digital experiences.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Contact</h4>
              <p>hello@upro.com</p>
              <p>Dubai Silicon Oasis, UAE</p>
            </div>
            <div>
              <h4>Follow</h4>
              <div className="social-links">
                <a href="#">Twitter</a>
                <a href="#">LinkedIn</a>
                <a href="#">Instagram</a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">© 2026 UPRO. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default App
