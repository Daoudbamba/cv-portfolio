import { useState, useEffect, useRef } from 'react'

const navLinks = [
  { label: 'Accueil', href: '#hero' },
  { label: 'Projets', href: '#projects' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Formation', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

// Sections that are not in the menu map to the closest menu entry.
const sectionToLink = { hero: '#hero', stack: '#hero', about: '#hero', approach: '#projects' }

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#hero')
  const progressRef = useRef(null)

  // Scroll state + reading progress, throttled to one update per frame.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
      setScrolled(window.scrollY > 20)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Highlights the menu entry of the section crossing the middle of the screen.
  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            setActive(sectionToLink[id] || `#${id}`)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.replaceState(null, '', href)
    }
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? 'bg-ink/90 backdrop-blur border-b border-white/10' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-accent focus:text-ink focus:px-4 focus:py-2 font-mono text-sm"
      >
        Aller aux projets
      </a>

      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="font-mono text-lg font-semibold tracking-tight text-paper"
          aria-label="Daouda Bamba, retour en haut"
        >
          DB<span className="text-accent">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
          {navLinks.map((link) => {
            const isActive = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-1 font-mono text-xs uppercase tracking-widest transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-accent after:transition-all after:duration-300 ${
                  isActive ? 'text-accent after:w-full' : 'text-muted hover:text-paper after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <a
          href="/cv/daouda-bamba-cv.pdf"
          download="CV_Daouda_Bamba.pdf"
          className="hidden lg:inline-flex items-center gap-2 border border-accent/50 px-3.5 py-2 font-mono text-xs text-accent hover:bg-accent hover:text-ink transition-colors"
        >
          CV ↓
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-3 -mr-3 text-muted hover:text-paper transition-colors"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-[max-height,opacity] duration-200 overflow-hidden ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 invisible'
        }`}
      >
        <nav className="bg-ink border-b border-white/10 px-6 py-3" aria-label="Navigation mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`block py-3 font-mono text-sm uppercase tracking-widest transition-colors ${
                active === link.href ? 'text-accent' : 'text-muted hover:text-paper'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/cv/daouda-bamba-cv.pdf"
            download="CV_Daouda_Bamba.pdf"
            className="mt-2 mb-2 flex items-center justify-center min-h-[48px] border border-accent/50 font-mono text-sm text-accent"
          >
            Télécharger mon CV ↓
          </a>
        </nav>
      </div>

      {/* Reading progress */}
      <div
        ref={progressRef}
        className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent via-cyan to-accent2"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />
    </header>
  )
}
