import { useEffect, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight,
  BriefcaseBusiness, Check, ChevronDown, Code2, Download, ExternalLink,
  Facebook, Github, Globe2, GraduationCap, Instagram, Linkedin, Mail,
  MapPin, Menu, Moon, MousePointer2, Phone, Play, Send, Smartphone,
  Sparkles, Sun, X, Youtube, Terminal as TerminalIcon, Languages, Bot,
} from 'lucide-react'
import { projects as seedProjects, skillGroups, socialLinks, type Project } from './data'
import DeveloperTerminal from './components/DeveloperTerminal'
import PortfolioAssistant from './components/PortfolioAssistant'
import AdminDashboard from './components/AdminDashboard'

gsap.registerPlugin(ScrollTrigger)

const API_BASE = import.meta.env.VITE_API_URL || ''

const navigation = [
  ['Work', 'work'], ['About', 'about'], ['Experience', 'experience'], ['Skills', 'skills'],
  ['Creative', 'creative'], ['CV', 'cv'], ['Contact', 'contact'],
]

function useScrollProgress() {
  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      document.documentElement.style.setProperty('--scroll-progress', `${progress * 100}%`)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
}

function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let frame = 0
    const move = (event: globalThis.MouseEvent) => {
      x = event.clientX
      y = event.clientY
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const animate = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      frame = requestAnimationFrame(animate)
    }
    const hoverOn = () => ring.classList.add('is-hovering')
    const hoverOff = () => ring.classList.remove('is-hovering')
    document.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, .project-row, input, textarea').forEach((el) => {
      el.addEventListener('mouseenter', hoverOn)
      el.addEventListener('mouseleave', hoverOff)
    })
    frame = requestAnimationFrame(animate)
    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(frame)
      document.querySelectorAll('a, button, .project-row, input, textarea').forEach((el) => {
        el.removeEventListener('mouseenter', hoverOn)
        el.removeEventListener('mouseleave', hoverOff)
      })
    }
  }, [])

  return <><div className="cursor-dot" ref={dotRef} /><div className="cursor-ring" ref={ringRef} /></>
}

function Loader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 1250)
    return () => window.clearTimeout(timer)
  }, [onDone])
  return (
    <motion.div className="loader-screen" initial={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
      <div className="loader-inner">
        <div className="loader-brand"><img src="/assets/akash-logo.webp" alt=""/>AKASH<span>.</span>ISLAM</div>
        <div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, ease: 'easeInOut' }} /></div>
        <div className="loader-meta"><span>PORTFOLIO / 2026</span><span>LOADING EXPERIENCE</span></div>
      </div>
    </motion.div>
  )
}

function Navbar({ theme, toggleTheme, lang, setLang, onOpenTerminal }: { theme: 'light' | 'dark'; toggleTheme: () => void; lang: 'en' | 'bn'; setLang: (lang: 'en' | 'bn') => void; onOpenTerminal: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const labels = lang === 'bn' ? ['কাজ', 'আমার সম্পর্কে', 'অভিজ্ঞতা', 'দক্ষতা', 'সৃজনশীল কাজ', 'সিভি', 'যোগাযোগ'] : ['Work', 'About', 'Experience', 'Skills', 'Creative', 'CV', 'Contact']

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-35% 0px -55% 0px' })
    ;['home', 'work', 'about', 'experience', 'skills', 'creative', 'cv', 'contact'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  const closeMenu = () => setMenuOpen(false)
  return (
    <header className="site-header">
      <a className="brand-mark" href="#home" onClick={closeMenu} aria-label="Akash Islam home"><img className="brand-logo" src="/assets/akash-logo.webp" alt="Akash Islam logo"/><span className="brand-wordmark">AKASH<span>.</span>ISLAM</span></a>
      <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`}>
        {navigation.map(([label, id], index) => <a key={id} className={active === id ? 'nav-link active' : 'nav-link'} href={`#${id}`} onClick={closeMenu}>{labels[index] || label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="terminal-trigger" onClick={onOpenTerminal} aria-label="Open developer terminal" title="Developer terminal ( / )"><TerminalIcon size={16}/></button>
        <button className="language-toggle" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label="Change language"><Languages size={15}/><span>{lang === 'en' ? 'বাংলা' : 'EN'}</span></button>
        <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>{theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}</button>
        <a className="header-cta" href="/assets/cv-md-akash-islam.pdf" download>{lang === 'bn' ? 'রিজিউমে' : 'Resume'} <Download size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, number, dark = false }: { eyebrow: string; title: ReactNode; number: string; dark?: boolean }) {
  return (
    <div className={`section-heading reveal ${dark ? 'heading-dark' : ''}`}>
      <div className="section-eyebrow"><span>{number}</span><span>{eyebrow}</span></div>
      <h2>{title}</h2>
    </div>
  )
}

function SocialIcon({ label }: { label: string }) {
  const props = { size: 17, strokeWidth: 1.7 }
  if (label === 'GitHub') return <Github {...props} />
  if (label === 'LinkedIn') return <Linkedin {...props} />
  if (label === 'Instagram') return <Instagram {...props} />
  if (label === 'Facebook' || label === 'Business Page') return <Facebook {...props} />
  return <Youtube {...props} />
}

function ProjectModal({ project, onClose, lang }: { project: Project | null; onClose: () => void; lang: 'en' | 'bn' }) {
  useEffect(() => {
    if (!project) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [project, onClose])
  const bn = lang === 'bn'
  return (
    <AnimatePresence>
      {project && <motion.div className="project-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
        <motion.div className="project-modal project-case-study" initial={{ y: 36, opacity: 0, scale: .97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 22, opacity: 0, scale: .98 }} transition={{ duration: .35, ease: 'easeOut' }}>
          <button className="modal-close" onClick={onClose} aria-label="Close project details"><X size={20} /></button>
          <div className="modal-image"><img src={project.image} alt={`${project.title} preview`} /></div>
          <div className="modal-content">
            <div className="modal-meta"><span>{project.number} / CASE STUDY</span><span>{bn ? (project.categoryBn || project.category) : project.category}</span></div>
            <h3>{bn ? (project.titleBn || project.title) : project.title}</h3>
            <p className="modal-subtitle">{bn ? (project.subtitleBn || project.subtitle) : project.subtitle}</p>
            <p className="modal-description">{bn ? (project.descriptionBn || project.description) : project.description}</p>
            <div className="case-study-block"><h4>{bn ? 'সমস্যা / Challenge' : '01 / The challenge'}</h4><p>{bn ? (project.challengeBn || project.challenge) : project.challenge}</p></div>
            <div className="case-study-block"><h4>{bn ? 'সমাধান / Approach' : '02 / The approach'}</h4><p>{bn ? (project.approachBn || project.approach) : project.approach}</p></div>
            <div className="modal-columns">
              <div><h4>{bn ? 'মূল ফিচার' : 'Key features'}</h4><ul>{(bn ? (project.featuresBn?.length ? project.featuresBn : project.features) : project.features).map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
              <div><h4>{bn ? 'Technology' : 'Technology stack'}</h4><div className="tag-cloud">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><h4 className="architecture-title">{bn ? 'Architecture' : 'Architecture overview'}</h4><ul className="architecture-list">{(project.architecture || []).map(item => <li key={item}>{item}</li>)}</ul></div>
            </div>
            <div className="modal-foot"><span className="status-dot" />{bn ? (project.statusBn || project.status) : project.status}<span className="case-role">{bn ? (project.roleBn || project.role) : project.role}</span><a href={project.repository || 'https://github.com/akashcse02'} target="_blank" rel="noreferrer">{bn ? 'GitHub প্রোফাইল' : 'GitHub profile'} <ArrowUpRight size={15} /></a></div>
          </div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  )
}

function WorkSection({ onSelect, projects, lang }: { onSelect: (project: Project) => void; projects: Project[]; lang: 'en' | 'bn' }) {
  const [hovered, setHovered] = useState<Project | null>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const movePreview = (event: ReactMouseEvent<HTMLDivElement>) => {
    setPosition({ x: Math.min(event.clientX + 28, window.innerWidth - 390), y: Math.min(event.clientY + 26, window.innerHeight - 250) })
  }

  return (
    <section className="work-section section-pad" id="work">
      <div className="section-container">
        <SectionHeading number="01" eyebrow={lang === 'bn' ? 'নির্বাচিত কাজ / ২০২৩—২০২৬' : 'SELECTED WORK / 2023—2026'} title={lang === 'bn' ? <>আমি যা <em>তৈরি করেছি।</em></> : <>Things I've <em>built.</em></>} />
        <div className="work-intro reveal"><p>{lang === 'bn' ? 'বাস্তব সমস্যার সমাধানে তৈরি কিছু সফটওয়্যার প্রজেক্ট।' : 'A selection of software projects where I turn real-world needs into useful digital products.'}</p><span>{lang === 'bn' ? 'প্রিভিউ দেখতে হোভার করুন' : 'HOVER TO PREVIEW'} <ArrowDownRight size={16} /></span></div>
        <div className="project-list" onMouseLeave={() => setHovered(null)}>
          {projects.map((project) => (
            <div
              key={project.number}
              className={`project-row ${hovered?.number === project.number ? 'is-active' : ''}`}
              onMouseEnter={() => setHovered(project)}
              onMouseMove={movePreview}
              onClick={() => onSelect(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onSelect(project) }}
            >
              <span className="project-number">{project.number}</span>
              <div className="project-name-wrap"><h3>{lang === 'bn' ? (project.titleBn || project.title) : project.title}</h3><span>{lang === 'bn' ? (project.subtitleBn || project.subtitle) : project.subtitle}</span></div>
              <span className="project-category">{lang === 'bn' ? (project.categoryBn || project.category) : project.category}</span>
              <span className="project-arrow"><ArrowUpRight size={23} strokeWidth={1.3} /></span>
            </div>
          ))}
        </div>
        <div className="work-bottom reveal"><span>PREVIEW VISUALS ARE ILLUSTRATIVE</span><a href="https://github.com/akashcse02" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16} /></a></div>
      </div>
      <AnimatePresence>
        {hovered && window.matchMedia('(pointer: fine)').matches && (
          <motion.div className="project-hover-preview" style={{ left: position.x + 28, top: position.y + 26 }} initial={{ opacity: 0, scale: .86, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: .9 }} transition={{ duration: .2 }}>
            <img src={hovered.image} alt="" />
            <div><span>{hovered.number} / PROJECT</span><strong>{lang === 'bn' ? (hovered.titleBn || hovered.title) : hovered.title}</strong></div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function GithubShowcase({ lang }: { lang: 'en' | 'bn' }) {
  const [repos, setRepos] = useState<Array<{ id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number }>>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/akashcse02/repos?sort=updated&per_page=6', { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then((response) => { if (!response.ok) throw new Error('GitHub API unavailable'); return response.json() })
      .then((data) => setRepos(Array.isArray(data) ? data.filter((repo) => !repo.fork).slice(0, 6) : []))
      .catch((err) => { if (err.name !== 'AbortError') setError(true) })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [])

  return (
    <section className="github-section section-pad">
      <div className="section-container">
        <div className="github-head reveal"><div><div className="section-eyebrow"><span>06</span><span>{lang === 'bn' ? 'ওপেন সোর্স / গিটহাব' : 'OPEN SOURCE / GITHUB'}</span></div><h2>{lang === 'bn' ? <>সবার জন্য <em>কোড।</em></> : <>Code in the <em>open.</em></>}</h2></div><a className="circle-link" href="https://github.com/akashcse02" target="_blank" rel="noreferrer" aria-label="Open GitHub profile"><ArrowUpRight /></a></div>
        <div className="github-profile reveal"><div className="github-avatar"><Github size={27} /></div><div><strong>akashcse02</strong><span>{lang === 'bn' ? 'GitHub থেকে সরাসরি Public Repository' : 'Public repositories from GitHub · Live data'}</span></div><a href="https://github.com/akashcse02" target="_blank" rel="noreferrer">View profile <ExternalLink size={14} /></a></div>
        {loading && <div className="github-state">{lang === 'bn' ? 'Public repository লোড হচ্ছে…' : 'Fetching public repositories…'}</div>}
        {!loading && error && <div className="github-state">{lang === 'bn' ? 'GitHub data এখন পাওয়া যাচ্ছে না। সর্বশেষ repository দেখতে profile দেখুন।' : 'GitHub data is temporarily unavailable. Visit the profile to see the latest repositories.'}</div>}
        {!loading && !error && repos.length === 0 && <div className="github-state">{lang === 'bn' ? 'GitHub থেকে কোনো public repository পাওয়া যায়নি। উপরের profile link ব্যবহার করুন।' : 'No public repositories were returned by GitHub. The profile link is available above.'}</div>}
        {!loading && !error && repos.length > 0 && <div className="repo-grid">{repos.map((repo) => <a className="repo-card" href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer"><div className="repo-top"><Code2 size={17} /><ArrowUpRight size={16} /></div><h3>{repo.name.replace(/-/g, ' ')}</h3><p>{repo.description || 'Public repository by Md. Akash Islam.'}</p><div className="repo-meta"><span>{repo.language || 'Source code'}</span><span>★ {repo.stargazers_count}</span></div></a>)}</div>}
        <p className="github-note">Repository information is loaded from the public GitHub API. Contribution activity is not displayed because authenticated contribution data is not available here.</p>
      </div>
    </section>
  )
}

function App() {
  const [loaded, setLoaded] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [lang, setLang] = useState<'en' | 'bn'>('en')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showCV, setShowCV] = useState(true)
  const [formStatus, setFormStatus] = useState('')
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [portfolioProjects, setPortfolioProjects] = useState<Project[]>(seedProjects)
  const heroSceneRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useScrollProgress()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('akash_portfolio_language', lang) } catch { /* storage may be unavailable */ }
  }, [lang])
  useEffect(() => {
    try {
      const saved = localStorage.getItem('akash_portfolio_language')
      if (saved === 'bn' || saved === 'en') setLang(saved)
    } catch { /* storage may be unavailable */ }
  }, [])
  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_BASE}/api/projects`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('API unavailable'); return response.json() })
      .then(data => { if (Array.isArray(data.projects) && data.projects.length) setPortfolioProjects(data.projects) })
      .catch(() => { /* Keep the bundled portfolio data as a graceful fallback. */ })
    return () => controller.abort()
  }, [])
  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = target && (['INPUT', 'TEXTAREA'].includes(target.tagName) || target.isContentEditable)
      if ((event.key === '/' && !typing) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault()
        setTerminalOpen(value => !value)
      }
    }
    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])

  useEffect(() => {
    if (!loaded) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.fromTo(element, { y: 42, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.95, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
      gsap.fromTo('.hero-reveal', { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, stagger: 0.13, delay: 0.15, ease: 'power4.out' })
      gsap.to('.hero-orb.orb-one', { y: -22, x: 14, rotate: 12, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.hero-orb.orb-two', { y: 18, x: -12, rotate: -15, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.hero-image-wrap', { y: 82, scale: .96, ease: 'none', scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: .8 } })
      gsap.fromTo('.project-row', { x: -26, opacity: .35 }, { x: 0, opacity: 1, stagger: .09, duration: .75, ease: 'power3.out', scrollTrigger: { trigger: '.project-list', start: 'top 82%', once: true } })
    }, rootRef)
    return () => ctx.revert()
  }, [loaded])

  const handleHeroPointer = (event: ReactMouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - .5) * 2
    const y = ((event.clientY - rect.top) / rect.height - .5) * 2
    if (heroSceneRef.current) heroSceneRef.current.style.transform = `rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`
  }
  const resetHeroPointer = () => { if (heroSceneRef.current) heroSceneRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)' }

  const handleContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const currentForm = event.currentTarget
    const form = new FormData(currentForm)
    const payload = {
      name: String(form.get('name') || '').trim(),
      email: String(form.get('email') || '').trim(),
      subject: String(form.get('subject') || '').trim(),
      message: String(form.get('message') || '').trim(),
    }
    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setFormStatus(lang === 'bn' ? 'পাঠানোর আগে সব ঘর পূরণ করুন।' : 'Please complete every field before sending.')
      return
    }
    setFormStatus(lang === 'bn' ? 'বার্তা পাঠানো হচ্ছে…' : 'Sending your message…')
    try {
      const response = await fetch(`${API_BASE}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        if (response.status < 500) { setFormStatus(data.message || 'Please check the form and try again.'); return }
        throw new Error(data.message || 'The message service is unavailable.')
      }
      setFormStatus(data.message || (lang === 'bn' ? 'বার্তা সংরক্ষণ করা হয়েছে।' : 'Your message has been received.'))
      currentForm.reset()
    } catch (error) {
      const body = `Hi Akash,\n\n${payload.message}\n\nFrom: ${payload.name}\nEmail: ${payload.email}`
      const mailto = `mailto:akashislamcse6644@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`
      window.location.href = mailto
      setFormStatus(lang === 'bn' ? 'সার্ভার সংযোগ পাওয়া যায়নি। আপনার ইমেইল অ্যাপে বার্তাটি প্রস্তুত করা হয়েছে—সেখান থেকে Send করুন।' : 'The message server is unavailable. Your email app has been opened with the message ready; please send it there.')
      console.warn('Contact API fallback:', error)
    }
  }

  const bn = lang === 'bn'

  return (
    <div className="app-shell" ref={rootRef}>
      <AnimatePresence>{!loaded && <Loader onDone={() => setLoaded(true)} />}</AnimatePresence>
      <div className="scroll-progress" />
      <CustomCursor />
      <Navbar theme={theme} toggleTheme={() => setTheme(current => current === 'light' ? 'dark' : 'light')} lang={lang} setLang={setLang} onOpenTerminal={() => setTerminalOpen(true)} />

      <main>
        <section className="hero-section" id="home" onMouseMove={handleHeroPointer} onMouseLeave={resetHeroPointer}>
          <div className="hero-grain" />
          <div className="hero-topline"><span className="hero-reveal">{bn ? 'হ্যালো, আমি মোঃ আকাশ ইসলাম' : "HI, I'M MD. AKASH ISLAM"}</span><span className="hero-reveal">PORTFOLIO / BANGLADESH</span></div>
          <div className="hero-location hero-reveal"><span>{bn ? 'অবস্থান' : 'BASED IN'}</span><strong>{bn ? 'বাংলাদেশ' : 'Bangladesh'}</strong><Globe2 size={22} /></div>
          <div className="hero-image-wrap hero-reveal"><div className="hero-image-glow" /><img src="/assets/akash-profile.webp" alt="Md. Akash Islam wearing a cobalt blue suit" fetchPriority="high" decoding="async"/><div className="image-index">FIG. 01 — AKASH ISLAM</div></div>
          <div className="hero-role hero-reveal"><span className="tiny-arrow"><ArrowDownRight size={18} /></span><p>{bn ? <>ফুল-স্ট্যাক ওয়েব ডেভেলপার<br/>React & Node.js · Android</> : <>Full-Stack Web Developer<br/>React & Node.js · Android</>}</p></div>
          <div className="hero-3d-scene" ref={heroSceneRef} aria-hidden="true"><div className="hero-3d-ring ring-a"/><div className="hero-3d-ring ring-b"/><div className="hero-3d-core"><img src="/assets/akash-logo.webp" alt=""/></div><span className="hero-3d-dot dot-a"/><span className="hero-3d-dot dot-b"/></div>
          <div className="hero-orb orb-one" aria-hidden="true"><Code2 size={22} /></div>
          <div className="hero-orb orb-two" aria-hidden="true"><Sparkles size={19} /></div>
          <div className="hero-title-wrap" aria-label="Md. Akash Islam"><h1 className="hero-title hero-title-marquee"><span className="hero-title-marquee-text" data-text="MD. AKASH ISLAM">MD. AKASH ISLAM</span></h1></div>
          <div className="hero-bottomline"><span className="hero-reveal">{bn ? 'ডিজিটাল অভিজ্ঞতা তৈরি করি।' : 'BUILDING DIGITAL EXPERIENCES.'}</span><a className="hero-scroll hero-reveal" href="#work">{bn ? 'ঘুরে দেখুন' : 'SCROLL TO EXPLORE'} <ArrowDown size={15} /></a><span className="hero-reveal">CODE. CREATE. INNOVATE.</span></div>
          <div className="hero-shortcut"><TerminalIcon size={13}/> {bn ? 'টার্মিনাল খুলতে / চাপুন' : 'PRESS / TO OPEN TERMINAL'}</div>
        </section>

        <section className="intro-strip section-pad"><div className="section-container intro-grid reveal"><span className="intro-label">{bn ? 'সংক্ষিপ্ত পরিচয়' : 'A LITTLE INTRO'}</span><p>{bn ? <>ডিজিটাল অভিজ্ঞতা তৈরি করি। <em>ভাবনাকে বাস্তবে রূপ দিই।</em> ওয়েব অ্যাপ, Android অ্যাপ ও connected systems তৈরি করতে ভালোবাসি।</> : <>Building digital experiences. <em>Turning ideas into reality.</em> I enjoy turning complex ideas into clear, useful and human digital products — from full-stack platforms to Android apps and connected systems.</>}</p><a href="#about" className="text-link">{bn ? 'আমার সম্পর্কে' : 'More about me'} <ArrowDownRight size={16} /></a></div></section>

        <WorkSection onSelect={setSelectedProject} projects={portfolioProjects} lang={lang} />

        <section className="about-section section-pad" id="about">
          <div className="section-container">
            <SectionHeading number="02" eyebrow={bn ? 'পেছনের মানুষটি' : 'THE PERSON BEHIND THE PIXELS'} title={bn ? <>কৌতূহল থেকে শুরু।<br/><em>ডেভেলপার</em> হওয়ার পথে।</> : <>Curious by nature.<br /><em>Developer</em> by choice.</>} dark />
            <div className="about-grid">
              <div className="about-aside reveal"><div className="about-photo"><img src="/assets/akash-profile.webp" alt="Md. Akash Islam wearing a cobalt blue suit" loading="lazy" decoding="async"/><span>MIRPUR-6, DHAKA<br />BANGLADESH</span></div><div className="about-signature">Akash<span>.</span></div></div>
              <div className="about-copy reveal"><p className="about-lead">{bn ? 'আমি মোঃ আকাশ ইসলাম, Computer Science & Engineering-এর শিক্ষার্থী এবং ব্যবহারবান্ধব ডিজিটাল পণ্য তৈরিতে আগ্রহী একজন ডেভেলপার।' : 'I’m Md. Akash Islam, a Computer Science & Engineering student with a passion for building thoughtful digital products.'}</p><p>{bn ? 'আমার কাজ ওয়েব অ্যাপ্লিকেশন, Android development এবং real-time systems নিয়ে। একটি আইডিয়া থেকে কার্যকর অভিজ্ঞতা তৈরি—interface, backend এবং ছোটখাটো detail—সবকিছুতেই আগ্রহী।' : 'My work moves between web applications, Android development and real-time systems. I enjoy taking a project from its first idea to a working experience — shaping the interface, connecting the backend and making sure the details feel right.'}</p><p>{bn ? 'বিশেষ আগ্রহ: দ্বিভাষিক পণ্য, GPS-based systems, practical AI integration এবং creative technology।' : "I'm especially interested in bilingual products, GPS-based systems, practical AI integrations and creative technology."}</p>
                <div className="about-facts"><div><span>{bn ? 'শিক্ষা' : 'EDUCATION'}</span><strong>B.Sc. in Computer Science & Engineering</strong><small>Pundra University of Science and Technology · 2023–2026</small></div><div><span>CGPA</span><strong>3.38</strong><small>Gokul, Bogura</small></div><div><span>{bn ? 'কাজের ক্ষেত্র' : 'FOCUS'}</span><strong>Web · Android · IoT</strong><small>Full-stack product development</small></div></div>
                <a className="outline-link" href="/assets/cv-md-akash-islam.pdf" download>{bn ? 'সম্পূর্ণ CV ডাউনলোড' : 'Download full CV'} <Download size={16} /></a>
              </div>
            </div>
            <div className="journey reveal"><div className="journey-heading"><span>{bn ? 'শিক্ষাজীবন' : 'EDUCATION JOURNEY'}</span><span>2017 — 2026</span></div><div className="journey-line"><div className="journey-item"><span className="journey-year">2017</span><strong>SSC · Science</strong><small>Gobindaganj High School</small><small>GPA 4.55</small></div><div className="journey-item"><span className="journey-year">2019</span><strong>HSC</strong><small>Gobindaganj College</small><small>GPA 3.33</small></div><div className="journey-item"><span className="journey-year">2023–26</span><strong>B.Sc. · CSE</strong><small>Pundra University of Science & Technology</small><small>CGPA 3.38</small></div></div></div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience"><div className="section-container"><SectionHeading number="03" eyebrow={bn ? 'যেভাবে শিখছি ও তৈরি করছি' : 'HOW I\'VE BEEN BUILDING'} title={bn ? <>তৈরি করতে করতেই <em>শিখছি।</em></> : <>Learning by <em>making.</em></>} /><div className="experience-intro reveal"><p>{bn ? 'আমার অভিজ্ঞতা একাডেমিক কাজ, নিজস্ব প্রজেক্ট এবং creative কাজের মাধ্যমে গড়ে উঠেছে—যাচাইহীন চাকরির পদবি দিয়ে নয়।' : 'My experience is built through academic work, independent product development and creative projects — not a list of unverified job titles.'}</p><span>PROJECT-BASED EXPERIENCE</span></div><div className="experience-list"><article className="experience-item reveal"><span className="experience-date">2023 — 2026</span><div><h3>Computer Science & Engineering</h3><p>Pundra University of Science and Technology · Academic journey</p><small>Built practical experience through full-stack coursework, Android development and the PUB Bus Tracer final-year project.</small></div><span className="experience-kind"><GraduationCap size={17} /> EDUCATION</span></article><article className="experience-item reveal"><span className="experience-date">PROJECT WORK</span><div><h3>Full-Stack & Android Development</h3><p>Independent and academic software projects</p><small>Worked across React, Node.js, Express, MongoDB, Kotlin, Jetpack Compose and real-time GPS tracking workflows.</small></div><span className="experience-kind"><Code2 size={17} /> DEVELOPMENT</span></article><article className="experience-item reveal"><span className="experience-date">ONGOING</span><div><h3>Creative Content Production</h3><p>Bangla animated storytelling & video production</p><small>Planned scene-by-scene stories, storyboards, AI image/video prompts and consistent character design.</small></div><span className="experience-kind"><Sparkles size={17} /> CREATIVE</span></article></div></div></section>

        <section className="skills-section section-pad" id="skills"><div className="section-container"><SectionHeading number="04" eyebrow={bn ? 'যেসব প্রযুক্তি ব্যবহার করি' : 'TOOLS I WORK WITH'} title={bn ? <>আমার ডিজিটাল <em>টুলকিট।</em></> : <>My digital <em>toolkit.</em></>} /><div className="skills-intro reveal"><p>{bn ? 'ডিজিটাল পণ্য তৈরি ও সংযুক্ত করতে যেসব প্রযুক্তি ব্যবহার করি। কোনো বানানো proficiency percentage নেই—শুধু ব্যবহৃত tools।' : 'Technologies I use to design, build and connect digital products. No made-up percentages — just the tools I work with.'}</p><span><Code2 size={18} /> BUILD / SHIP / IMPROVE</span></div><div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-card reveal" key={group.title}><div className="skill-card-top"><span>0{index + 1}</span><ArrowUpRight size={17} /></div><h3>{group.title}</h3><p>{group.note}</p><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div><div className="skills-foot reveal"><span>ALWAYS LEARNING</span><p>{bn ? 'প্রযুক্তি বদলায়। কৌতূহল থেকে যায়।' : 'Technology changes. Curiosity stays.'}</p><Sparkles size={20} /></div></div></section>

        <section className="creative-section section-pad" id="creative"><div className="section-container"><SectionHeading number="05" eyebrow={bn ? 'কোডের বাইরেও' : 'BEYOND CODE'} title={bn ? <>আমি <em>গল্পও তৈরি করি।</em></> : <>I also create <em>stories.</em></>} dark /><div className="creative-intro reveal"><p>{bn ? 'AI-assisted visuals, scene planning এবং video production দিয়ে গল্পকে দৃশ্যমান করার চেষ্টা করি।' : 'Storytelling is another way I explore technology — using AI-assisted visuals, scene planning and video production to bring ideas to life.'}</p><a href="https://www.youtube.com/@akash_islam_Am" target="_blank" rel="noreferrer">Visit YouTube <ArrowUpRight size={16} /></a></div><div className="creative-grid"><article className="creative-card creative-card-large reveal"><div className="creative-art kungfu-art"><img className="creative-cover-image" src="/assets/creative/kung-fu-hostel.svg" alt="Concept artwork for Kung Fu Hostel, a scene-by-scene animated story" loading="lazy" decoding="async"/><div className="art-title"><small>ANIMATED STORY / 60 SCENES</small><strong>KUNG FU<br/>HOSTEL</strong></div><span className="art-stamp">01</span><span className="art-credit">CONCEPT ART</span></div><div className="creative-card-meta"><div><span>01 / ANIMATED STORY</span><h3>Kung Fu Hostel</h3><p>Scene-by-scene story planning · Character consistency</p></div><ArrowUpRight size={20}/></div></article><article className="creative-card reveal"><div className="creative-art mystery-art"><img className="creative-cover-image" src="/assets/creative/mystery-black-magic.svg" alt="Concept artwork for The Mystery of Black Magic storytelling project" loading="lazy" decoding="async"/><div className="mystery-title"><small>VISUAL STORYTELLING</small><strong>THE MYSTERY<br/>OF BLACK MAGIC</strong></div><span className="art-stamp">02</span><span className="art-credit">CONCEPT ART</span></div><div className="creative-card-meta"><div><span>02 / HORROR DOCUMENTARY</span><h3>The Mystery of Black Magic</h3><p>AI image/video prompts · Storyboarding</p></div><ArrowUpRight size={20}/></div></article></div><div className="creative-skills reveal"><span>CREATIVE PROCESS</span><div><b>01</b> Story & script</div><div><b>02</b> Storyboarding</div><div><b>03</b> AI visual prompts</div><div><b>04</b> Scene consistency</div><div><b>05</b> Video production</div></div><div className="creative-gallery-strip reveal"><div><span>CREATIVE STUDIO / PROCESS ARCHIVE</span><h3>{bn ? 'আইডিয়া থেকে দৃশ্য—প্রতিটি ধাপ।' : 'From an idea to a visual story.'}</h3></div><div className="gallery-step"><b>01</b><span>Script</span></div><div className="gallery-step"><b>02</b><span>Storyboard</span></div><div className="gallery-step"><b>03</b><span>AI Visuals</span></div><div className="gallery-step"><b>04</b><span>Video Edit</span></div></div></div></section>

        <GithubShowcase lang={lang} />

        <section className="cv-section section-pad" id="cv"><div className="section-container"><div className="cv-heading reveal"><div><div className="section-eyebrow"><span>07</span><span>THE FULL STORY / PDF</span></div><h2>{bn ? <>আমার যাত্রার<br/><em>বিস্তারিত পরিচয়।</em></> : <>A closer look at<br /><em>my journey.</em></>}</h2></div><div className="cv-actions"><button className="dark-pill" onClick={() => setShowCV(!showCV)}>{showCV ? (bn ? 'CV লুকান' : 'Hide CV') : (bn ? 'CV দেখুন' : 'Show CV')} <ChevronDown size={15} className={showCV ? 'rotate' : ''} /></button><a className="light-pill" href="/assets/cv-md-akash-islam.pdf" download><Download size={15} /> {bn ? 'CV ডাউনলোড' : 'Download CV'}</a></div></div><AnimatePresence initial={false}>{showCV && <motion.div className="cv-viewer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .45, ease: 'easeInOut' }}><iframe src="/assets/cv-md-akash-islam.pdf#toolbar=0&navpanes=0" title="Md. Akash Islam CV" loading="lazy" /></motion.div>}</AnimatePresence><div className="cv-note reveal"><span>PDF · 2 PAGES</span><span>Updated from the CV provided for this portfolio</span></div></div></section>

        <section className="contact-section section-pad" id="contact"><div className="section-container"><div className="contact-top reveal"><div className="section-eyebrow"><span>08</span><span>{bn ? 'যোগাযোগ করুন' : 'LET\'S CONNECT'}</span></div><span className="contact-availability"><i/> {bn ? 'নতুন সুযোগের জন্য উন্মুক্ত' : 'OPEN TO OPPORTUNITIES'}</span></div><h2 className="contact-title reveal">{bn ? <>কোনো আইডিয়া আছে?<br/><em>চলুন তৈরি করি।</em></> : <>Have an idea?<br /><em>Let's make it real.</em></>}</h2><div className="contact-grid"><div className="contact-details reveal"><p>{bn ? 'কোনো প্রজেক্ট, collaboration বা opportunity থাকলে যোগাযোগ করুন। আপনার পরিকল্পনা সম্পর্কে জানতে ভালো লাগবে।' : "Have a project, collaboration or opportunity in mind? Send a note. I'd be happy to hear what you're building."}</p><a className="contact-email" href="mailto:akashislamcse6644@gmail.com">akashislamcse6644@gmail.com <ArrowUpRight size={18}/></a><div className="contact-info"><div><MapPin size={16}/><span>Bogura / Dhaka, Bangladesh</span></div><div><Phone size={16}/><a href="https://wa.me/8801785039400" target="_blank" rel="noreferrer">+880 1785-039400</a></div></div><div className="social-row">{socialLinks.map(link => <a href={link.href} key={link.label} target="_blank" rel="noreferrer" aria-label={link.label}><SocialIcon label={link.label}/></a>)}</div></div><form className="contact-form reveal" onSubmit={handleContact}><div className="form-row"><label>{bn ? 'আপনার নাম' : 'Your name'}<input name="name" placeholder="John Doe" required maxLength={100}/></label><label>{bn ? 'ইমেইল ঠিকানা' : 'Email address'}<input name="email" type="email" placeholder="john@example.com" required maxLength={180}/></label></div><label>{bn ? 'বিষয়' : 'Subject'}<input name="subject" placeholder={bn ? 'প্রজেক্ট / সহযোগিতা / সুযোগ' : 'Project / Collaboration / Opportunity'} required maxLength={180}/></label><label>{bn ? 'আপনার বার্তা' : 'Your message'}<textarea name="message" rows={4} placeholder={bn ? 'আপনার পরিকল্পনা সম্পর্কে লিখুন…' : 'Tell me a little about your idea...'} required maxLength={5000}/></label><div className="form-bottom"><button className="send-button" type="submit">{bn ? 'বার্তা পাঠান' : 'Send message'} <Send size={16}/></button><span>{bn ? 'সার্ভার কনফিগার না থাকলে ইমেইল অ্যাপ খুলবে।' : 'Server delivery with email notification when configured.'}</span></div>{formStatus && <p className="form-status" role="status">{formStatus}</p>}</form></div><div className="contact-bottom"><a className="footer-brand" href="#home"><img src="/assets/akash-logo.webp" alt=""/>AKASH<span>.</span>ISLAM</a><span>© 2026 MD. AKASH ISLAM · BUILT WITH CURIOSITY.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUp size={15}/></a></div><div className="footer-admin-link"><a href="/admin">Admin dashboard <ArrowUpRight size={13}/></a></div></div></section>
      </main>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} lang={lang}/>
      <DeveloperTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} projects={portfolioProjects} lang={lang}/>
      <PortfolioAssistant lang={lang}/>
      <button className="back-to-top-floating" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18}/></button>
    </div>
  )
}

function PortfolioRoot() {
  if (window.location.pathname.startsWith('/admin')) return <AdminDashboard />
  return <App />
}

export default PortfolioRoot
