import { useEffect, useRef, useState } from 'react'
import photo from './photo.js'
import PREVIEWS from './previews.js'

const WA_LINK = 'https://wa.me/923209351474?text=Assalamualaikum%20Sohail%2C%20I%20want%20to%20start%20a%20project'
const EMAIL_LINK = 'mailto:sohailkhan995320@gmail.com?subject=Start%20my%20project'
const ROLES = ['Websites that win customers', 'Web apps & dashboards', 'AI/ML solutions', 'Booking & ledger systems', 'SEO & Google presence']
const TOOLBOX = [
  ['Languages', ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS']],
  ['Frontend', ['React', 'Tailwind CSS', 'Vite', 'Streamlit']],
  ['Backend & Data', ['Node.js', 'Firebase', 'Supabase', 'PostgreSQL', 'MySQL', 'scikit-learn', 'pandas']],
  ['Tools', ['Git & GitHub', 'GitHub Actions', 'Docker']],
]
const PROJECTS = [
  { name: 'HealthPredict AI', icon: 'pulse', cat: 'AI / ML · Healthcare', tag: 'ML · Healthcare · Group project (team of 3)', hue: 160, desc: 'Diabetes and heart-disease prediction with Random Forest pipelines, trained in notebooks and now running live in your browser — move the sliders, risk updates instantly.', tech: ['Python', 'scikit-learn', 'Random Forest'], url: 'https://sohail995320.github.io/healthpredict-ai/', code: 'https://github.com/sohail995320/healthpredict-ai', featured: true, outcome: 'Two disease-risk models, live in the browser' },
  { name: 'Sahulat سہولت', icon: 'calendar', cat: 'Health Platform · Dir', tag: 'Health Platform · Dir, Pakistan', hue: 190, desc: '“Har sahulat, ek jagah” — bilingual Urdu/English doctor discovery and appointment booking with clinic dashboards, tokens and WhatsApp. Live demo — doctor listings are sample data until real clinics onboard.', tech: ['React', 'Firebase', 'Firestore'], url: 'https://sohail995320.github.io/sahulat/', code: 'https://github.com/sohail995320/sahulat', featured: true, outcome: 'Demo: patients book in Urdu, clinics manage tokens' },
  { name: 'Mustaqim Air Services', icon: 'plane', cat: 'Travel Platform · Timergara', tag: 'Travel Platform · Timergara', hue: 210, desc: 'Bilingual travel-agency platform: bookings, customer portal, payments, ledger, reports and PDF/Excel exports.', tech: ['React', 'TypeScript', 'Supabase'], url: 'https://mustaqim-air-services.web.app/', code: 'https://github.com/sohail995320/mustaqim-air-services', outcome: 'Indexed on Google, bookings to ledger in one system' },
  { name: 'Smart Ledger', icon: 'ledger', cat: 'SaaS · Bilingual Khata', tag: 'SaaS · Bilingual Khata', hue: 150, desc: 'English/Urdu ledger SaaS for small businesses — customers, suppliers, balances, reversals and printable statements with row-level security.', tech: ['React', 'TypeScript', 'Supabase'], url: 'https://still-feather-a923.sohailkhan995320.workers.dev/', code: 'https://github.com/sohail995320/smart-ledger', outcome: 'Khata, balances and statements without paper registers' },
  { name: 'Bilal Field Support', icon: 'shield', cat: 'Client Website · Saudi Arabia', tag: 'Client Website · Saudi Arabia', hue: 35, desc: 'English/Arabic RTL business website for a Saudi field-support company — 8 services, request form and WhatsApp contact.', tech: ['React', 'TypeScript', 'Firebase'], url: 'https://bilal-field-support.web.app/', code: 'https://github.com/sohail995320/bilal-field-support', outcome: 'Saudi client live on Google with Arabic RTL site' },
  { name: 'School Management System', icon: 'school', cat: 'Full-Stack System', tag: 'Full-Stack Practice Project', hue: 260, desc: 'School administration system with tested workflows, built solo as a full-stack practice project — try the interactive demo.', tech: ['Node.js', 'PostgreSQL', 'React'], url: 'https://sohail995320.github.io/school-management/', code: 'https://github.com/sohail995320/school-management', outcome: '36/36 workflow tests passing' },
  { name: 'Kygnus PK', icon: 'droplet', cat: 'Client Website · Engine Oils', tag: 'Client Website · Engine Oils', hue: 20, desc: 'Product website for an engine-oil brand with catalogue pages and contact flow.', tech: ['HTML', 'CSS', 'JavaScript'], url: 'https://sohail995320.github.io/kygnus-pk/', code: 'https://github.com/sohail995320/kygnus-pk', outcome: 'Client product catalogue live on GitHub Pages' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
}
function Counter({ to, decimals = 0, suffix = '' }) {
  return <span>{to.toFixed(decimals)}{suffix}</span>
}



const I = ({ d }) => (<svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>)
const ICONS = {
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z',
  app: 'M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Zm0 4h16M8 15h4m-4 3h7',
  brain: 'M12 3v18M8 5a3 3 0 0 0-3 3c-1.7.6-2.5 2-2 3.5-.5 1.6.3 3 2 3.5a3 3 0 0 0 3 3m8-13a3 3 0 0 1 3 3c1.7.6 2.5 2 2 3.5.5 1.6-.3 3-2 3.5a3 3 0 0 1-3 3',
  ledger: 'M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 15h13M9 8h6m-6 4h4',
  search: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm4.5 10.5L21 21',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-3.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1Z',
  grad: 'M2 9l10-5 10 5-10 5L2 9Zm4 2.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v6',
  lang: 'M4 6h9M8.5 4v2c0 4-2.5 7.5-5.5 9.5M6 9c1.2 2.8 3.6 5.4 6.5 6.8M13 20l4.5-9L22 20m-7.8-3h6.6',
  pulse: 'M3 12h4l2.5-6 4 12 2.5-6H21M12 21s-7-4.6-9.3-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 6C19 16.4 12 21 12 21Z',
  calendar: 'M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 5h16M8 3v4m8-4v4m-8 7h3m2 0h3',
  plane: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7Z',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Zm-3.5 9l2.5 2.5 4.5-5',
  school: 'M4 21V8l8-5 8 5v13M2 21h20M12 21v-6m-5 6v-9m10 9v-9',
  droplet: 'M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Zm-3 11a3 3 0 0 0 3 3',
  bolt: 'M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z',
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    if (reduced()) return
    const cv = ref.current, ctx = cv.getContext('2d')
    let w, h, pts = [], raf, mouse = { x: -999, y: -999 }
    const resize = () => {
      const dpr = 1
      w = innerWidth; h = innerHeight
      cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = w < 768 ? 22 : Math.min(45, Math.floor(w * h / 32000))
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.8 + .6 }))
    }
    let last = 0
    const draw = (ts = 0) => {
      raf = requestAnimationFrame(draw)
      if (ts - last < 33 || scrollY > innerHeight * 1.4) return
      last = ts
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < 14400) { const d = Math.sqrt(d2) || 1; p.x += dx / d * 1.6; p.y += dy / d * 1.6 }
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = 'rgba(52,211,153,.75)'; ctx.fill()
      }
      for (let i = 0; w >= 768 && i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy
        if (d2 < 12100) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = `rgba(45,212,191,${(1 - d2 / 12100) * .28})`; ctx.stroke() }
      }
    }
    const move = e => { const t = e.touches ? e.touches[0] : e; mouse = { x: t.clientX, y: t.clientY } }
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) draw() }
    resize(); draw()
    addEventListener('resize', resize); addEventListener('pointermove', move, { passive: true }); addEventListener('touchmove', move, { passive: true }); document.addEventListener('visibilitychange', vis)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move); removeEventListener('touchmove', move); document.removeEventListener('visibilitychange', vis) }
  }, [])
  return <canvas ref={ref} className="particles" aria-hidden="true" />
}

function Magnetic({ children, className, href, target }) {
  const ref = useRef(null)
  const move = e => {
    if (!matchMedia('(pointer:fine)').matches || reduced()) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .32}px)`
  }
  return <a ref={ref} className={className + ' magnetic'} href={href} target={target} rel={target ? 'noreferrer' : undefined} onMouseMove={move} onMouseLeave={() => ref.current.style.transform = ''}>{children}</a>
}

function ProjectCover({ p, onPlay, index = 0 }) {
  const shot = PREVIEWS[p.name]
  const ref = useRef(null)
  useEffect(() => {
    if (!shot || !ref.current || reduced()) return
    const el = ref.current
    const io = new IntersectionObserver(([e]) => el.classList.toggle('inview', e.isIntersecting), { threshold: 0.35 })
    io.observe(el); return () => io.disconnect()
  }, [shot])
  return (
    <button ref={ref} type="button" className={'cover' + (shot ? ' has-shot' : '')} style={{ '--shot-delay': `${index * 1.4}s` }} onClick={() => onPlay(p)} aria-label={`Open live preview of ${p.name}`}>
      {shot ? (
        <><img className="cover-shot" src={shot} alt={`${p.name} website front page`} loading="lazy" decoding="async" /><span className="cover-hover-label" aria-hidden="true">Open live preview ↗</span></>
      ) : (<>
      <span className="cover-orb a" aria-hidden="true" /><span className="cover-orb b" aria-hidden="true" />
      <span className="cover-ring" aria-hidden="true" />
      <span className="cover-inner">
        <span className="cover-icon"><I d={ICONS[p.icon]} /></span>
        <strong className="cover-name">{p.name}</strong>
        <span className="cover-cat">{p.cat}</span>
      </span>
      </>)}
    </button>
  )
}

function DemoPanel({ p }) {
  if (p.icon === 'pulse') return (
    <div className="demo demo-health">
      <p className="demo-label">HEALTHPREDICT AI · LIVE DEMO</p>
      <svg viewBox="0 0 320 90" className="ecg" aria-hidden="true"><path d="M0 45 H70 L85 20 L100 70 L112 45 H180 L195 15 L210 75 L222 45 H320" /></svg>
      <div className="demo-metrics"><span>Diabetes risk <strong className="count-a">Low</strong></span><span>Heart risk <strong>Low</strong></span><span>Model <strong>Random Forest</strong></span></div>
      <p className="demo-note">Two disease-risk models — notebook to Streamlit app. Code on GitHub.</p>
    </div>
  )
  return (
    <div className="demo demo-school">
      <p className="demo-label">SCHOOL MANAGEMENT · LIVE DEMO</p>
      {[['Class 9-B', 92], ['Class 10-A', 88], ['Class 8-C', 95]].map(([c, v], i) => (
        <div key={c} className="demo-row"><span>{c}</span><i><b style={{ '--w': v + '%', animationDelay: `${i * .35}s` }} /></i><strong>{v}%</strong></div>
      ))}
      <p className="demo-note">Attendance & workflows — 36/36 tests passing. Code on GitHub.</p>
    </div>
  )
}

function PreviewModal({ p, onClose }) {
  const modalRef = useRef(null); const closeRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [slow, setSlow] = useState(false)
  const frameSrc = p.url && p.url.includes('sohail995320.github.io/sahulat')
    ? 'https://sohail995320.github.io/sahulat/?preview=1'
    : p.url
  useEffect(() => {
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    const onKey = e => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab' || !modalRef.current) return
      const els = [...modalRef.current.querySelectorAll('a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null || el === document.activeElement)
      if (!els.length) return
      const first = els[0], last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'
    const t = setTimeout(() => setSlow(true), 4000)
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; clearTimeout(t); prevFocus?.focus?.() }
  }, [onClose])
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${p.name} live preview`}>
      <div ref={modalRef} className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-bar">
          <span className="modal-dots" aria-hidden="true"><i /><i /><i /></span>
          <strong>{p.name}</strong>
          <span className="modal-url">{p.url ? p.url.replace('https://', '') : 'animated demo'}</span>
          {p.url && <a className="modal-open" href={p.url} target="_blank" rel="noreferrer" aria-label={`Open full site: ${p.name}`}>Open full site ↗</a>}
          {!p.url && <a className="modal-open" href={p.code} target="_blank" rel="noreferrer">GitHub ↗</a>}
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label={`Close ${p.name} preview`}>✕</button>
        </div>
        {p.url
          ? (
            <div className="modal-frame-wrap">
              {!loaded && (
                <div className="modal-loading" role="status">
                  <span className="modal-spinner" aria-hidden="true" />
                  <p>Loading {p.name}…</p>
                  {slow && <a className="modal-fallback-open" href={p.url} target="_blank" rel="noreferrer" aria-label={`Open full site: ${p.name}`}>Preview slow? Open full site ↗</a>}
                </div>
              )}
              <iframe
                className="modal-frame"
                src={frameSrc}
                title={`${p.name} live website`}
                loading="eager"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setLoaded(true)}
              />
            </div>
          )
          : <DemoPanel p={p} />}
      </div>
    </div>
  )
}

const TERM = ['$ sohail build --for your-business', '✓ website + SEO ... live on Google', '✓ booking/ledger .. tokens + balances', '✓ AI/ML ........... predictions ready', '→ digital solution shipped']
function Terminal() {
  const [lines, setLines] = useState(0)
  useEffect(() => {
    if (reduced()) { setLines(TERM.length); return }
    const id = setInterval(() => setLines(v => v >= TERM.length ? TERM.length : v + 1), 620)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="terminal reveal" aria-label="Terminal showing services being built">
      <div className="term-bar"><span /><span /><span /><em>sohail@dir: ~/your-idea</em></div>
      <pre>{TERM.slice(0, lines).join('\n')}{lines < TERM.length ? '\n▌' : ''}</pre>
    </div>
  )
}

export default function App() {
  const [role, setRole] = useState(0); const [typed, setTyped] = useState(''); const [loading, setLoading] = useState(true); const [preview, setPreview] = useState(null)
  const glowRef = useRef(null); const progRef = useRef(null)
  useReveal()
  useEffect(() => { const t = setTimeout(() => setLoading(false), reduced() ? 50 : 450); return () => clearTimeout(t) }, [])
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return; ticking = true
      requestAnimationFrame(() => { ticking = false; const max = document.documentElement.scrollHeight - innerHeight; if (progRef.current) progRef.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})` })
    }
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); return () => removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { // typing roles
    const word = ROLES[role]; let i = 0, del = false, t
    const step = () => {
      if (!del) { i++; setTyped(word.slice(0, i)); if (i === word.length) { del = true; t = setTimeout(step, 3400); return } t = setTimeout(step, 92) }
      else { i--; setTyped(word.slice(0, i)); if (i === 0) { setRole((role + 1) % ROLES.length); return } t = setTimeout(step, 52) }
    }; t = setTimeout(step, 300); return () => clearTimeout(t)
  }, [role])
  useEffect(() => { // cursor glow desktop
    const move = e => {
      if (glowRef.current) glowRef.current.style.transform = `translate(${e.clientX - 300}px,${e.clientY - 300}px)`
      const card = e.target.closest && e.target.closest('.card,.project,.skill')
      if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%') }
    }
    if (!matchMedia('(pointer:fine)').matches) return; window.addEventListener('pointermove', move, { passive: true }); return () => window.removeEventListener('pointermove', move)
  }, [])
  const tilt = e => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-5px) scale(1.015)`; e.currentTarget.style.setProperty('--mx', ((x + .5) * 100) + '%'); e.currentTarget.style.setProperty('--my', ((y + .5) * 100) + '%') }
  const untilt = e => { e.currentTarget.style.transform = '' }

  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to content</a>
      {loading && <div className="preloader" aria-hidden="true"><div className="pre-logo">SK<span>.</span></div><div className="pre-bar"><i /></div><p>SOHAIL KHAN · DIGITAL SOLUTIONS</p></div>}
      <div className="scroll-progress" ref={progRef} aria-hidden="true" />
      <Particles />
      <div className="aurora" aria-hidden="true"><span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="gridbg" /></div>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <header className="nav">
        <a className="logo" href="#top">SK<span>.</span></a>
        <nav>{[['Services', '#services'], ['About', '#about'], ['Work', '#projects'], ['Toolbox', '#skills'], ['Contact', '#contact']].map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
        <a className="nav-cta" href={WA_LINK} target="_blank" rel="noreferrer">Start your project</a>
      </header>

      <main id="main"><span id="top" />
        <section className="hero">
          <svg className="route-line" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true"><path className="route-path" d="M-20 430 C 220 430, 300 150, 560 150 S 940 360, 1220 120" fill="none"/><circle className="route-dot" r="7"><animateMotion dur="9s" repeatCount="indefinite" path="M-20 430 C 220 430, 300 150, 560 150 S 940 360, 1220 120"/></circle><circle className="route-pin" cx="560" cy="150" r="5"/><circle className="route-pin" cx="940" cy="300" r="5"/></svg>
          <div className="hero-text">
            <p className="badge reveal in"><span className="dot" /> Available for new projects · Dir, Pakistan</p>
            <h1>I provide <span className="grad">digital solutions</span> for your idea or business</h1><p className="byline">— Sohail Khan</p>
            <p className="role"><span className="sr-only">Services: {ROLES.join(', ')}</span><span aria-hidden="true">{typed}</span><span className="caret" aria-hidden="true" /></p>
            <p className="lead">Websites, web apps, AI/ML solutions and complete business systems — booking, ledger/khata, dashboards and Google presence. Built end-to-end, bilingual Urdu/English/Arabic, and proven live for clients in Pakistan and Saudi Arabia.</p>
            <div className="cta-row">
              <Magnetic className="btn primary" href={WA_LINK} target="_blank">Start your project →</Magnetic><a className="btn ghost" href="#projects">See proof of work</a>
              <a className="btn ghost" href={EMAIL_LINK}>Email me</a>
              <a className="btn ghost" href="https://github.com/sohail995320" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
            <div className="stats">
              <div><strong><Counter to={3.68} decimals={2} /></strong><span>CGPA</span></div>
              <div><strong><Counter to={3} /></strong><span>Languages · Urdu / English / Arabic RTL</span></div>
              <div><strong><Counter to={7} /></strong><span>Live websites</span></div>
              <div><strong>2028</strong><span>Expected graduation</span></div>
            </div>
          </div>
          <figure className="photo-wrap reveal in tilt-glare" onMouseMove={tilt} onMouseLeave={untilt}>
            <div className="photo-ring" aria-hidden="true" />
            <div className="photo-frame"><img src={photo} alt="Sohail Khan, website developer from Dir, Pakistan" width="800" height="1000" fetchPriority="high" decoding="async" /></div>
            <figcaption className="photo-card"><strong>BS Software Engineering · COMSATS</strong><span>Entering 5th semester · 1 Feb 2027</span></figcaption>
          </figure>
        </section>
        <div className="big-marquee" aria-hidden="true"><div className="big-track">{[0,1].map(k => <span key={k}>DIGITAL SOLUTIONS <b>✦</b> WEBSITES <b>✦</b> AI/ML <b>✦</b> BUSINESS SYSTEMS <b>✦</b> </span>)}</div></div>

        <section id="services" className="section reveal">
          <p className="kicker">What I can build for you</p><h2>Digital solutions,<br /><span className="grad">end to end.</span></h2><p className="section-lead">I am a website developer from Dir, Khyber Pakhtunkhwa, building digital products for businesses in Timergara, Lower Dir and across Pakistan — and for clients abroad.</p>
          <div className="services-grid">
            <article className="card"><h3><I d={ICONS.globe} /> Websites that win customers</h3><p>Fast, modern, mobile-first business websites — including bilingual Urdu websites for Pakistan and Arabic RTL sites — with WhatsApp contact, Google SEO and Search Console setup so customers actually find you. Proof: Bilal Field Support (Saudi Arabia), Kygnus PK.</p></article>
            <article className="card"><h3><I d={ICONS.app} /> Web apps & dashboards</h3><p>Customer portals, admin panels and role-based dashboards for your team — like a clinic booking website for patients in Pakistan, or a travel agency website with bookings and payments. Proof: Mustaqim Air Services, Sahulat clinic dashboard.</p></article>
            <article className="card"><h3><I d={ICONS.brain} /> AI/ML solutions</h3><p>Prediction and smart-data features for your product, from health-risk models to automation. Proof: HealthPredict AI.</p></article>
            <article className="card"><h3><I d={ICONS.ledger} /> Business systems</h3><p>Booking & appointments, ledger khata software, payments, reports and PDF/Excel exports — your whole business in one system, in Urdu and English. Proof: Smart Ledger, Mustaqim, Sahulat.</p></article>
            <article className="card service-seo"><h3><I d={ICONS.search} /> SEO & Google presence</h3><p>Google titles, schema, sitemaps and Search Console — so when people search your service in your city, they find you first. <a className="inline-cta" href={WA_LINK} target="_blank" rel="noreferrer">Start your project →</a></p></article>
          </div>
        </section>

        <section id="about" className="section reveal">
          <p className="kicker">About me</p><h2>Building from Dir,<br />for the world.</h2>
          <div className="bento">
            <article className="card wide"><h3><I d={ICONS.target} /> The mission</h3><p>“Har sahulat, ek jagah” — every service in one place. I start where I live: Sahulat helps people in Dir find doctors and book appointments in Urdu, with zero login for patients.</p></article>
            <article className="card"><h3><I d={ICONS.brain} /> Research direction</h3><p>AI/ML for healthcare — HealthPredict AI predicts diabetes and heart-disease risk with Random Forest pipelines. Goal: research internship, then a PhD.</p></article>
            <article className="card"><h3><I d={ICONS.grad} /> Education</h3><p>COMSATS University Islamabad, Abbottabad Campus. CGPA 3.68, Data Structures 93/A. DigiSkills AIP301 — Artificial Intelligence using Python.</p></article>
            <article className="card"><h3><I d={ICONS.lang} /> Languages</h3><p>Pashto · Urdu · English — I build bilingual products (Urdu/English, Arabic RTL) for real users, not just demos.</p></article>
            <article className="card wide accent"><h3><I d={ICONS.bolt} /> What I do best</h3><p>End-to-end products: database, backend, bilingual UI, deployment and SEO — shipped, live, and used by real people.</p></article>
          </div>
          <Terminal />
        </section>

        <section id="projects" className="section">
          <p className="kicker reveal">Proof of work</p><h2 className="reveal">Real projects,<br />real businesses.</h2>
          <div className="projects">
            {PROJECTS.map((p, i) => (
              <article key={p.name} className={`project reveal tilt-glare ${p.featured ? 'featured' : ''}`} style={{ transitionDelay: `${(i % 3) * 90}ms` }} onMouseMove={tilt} onMouseLeave={untilt}>
                <div className="part" style={{ '--hue': p.hue }}><ProjectCover p={p} onPlay={setPreview} index={i} /></div>
                <p className="ptag">{p.tag}</p><h3>{p.name}</h3><p>{p.desc}</p>
                <p className="outcome">{p.outcome}</p><div className="tech">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
                <div className="plinks"><button type="button" className="preview-link" onClick={() => setPreview(p)} aria-label={`Live preview: ${p.name}`}>Live preview ↗</button>{p.url && <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Live site: ${p.name}`}>Live site ↗</a>}<a href={p.code} target="_blank" rel="noreferrer" aria-label={`Code: ${p.name}`}>Code ↗</a></div>
              </article>
            ))}
            <article className="project cta-card reveal tilt-glare" onMouseMove={tilt} onMouseLeave={untilt}>
              <span className="cta-plus" aria-hidden="true">+</span>
              <h3>Your idea here</h3>
              <p>Website, app, AI solution or complete business system — let's build it together.</p>
              <ol className="cta-steps"><li><b>1</b> Tell me your idea</li><li><b>2</b> I build &amp; show you live</li><li><b>3</b> We launch it together</li></ol>
              <a className="cta-go" href={WA_LINK} target="_blank" rel="noreferrer">Start your project →</a>
            </article>
          </div>
        </section>

        <section id="skills" className="section reveal">
          <p className="kicker">Toolbox</p><h2>Toolbox</h2>
          <div className="toolbox-grid">{TOOLBOX.map(([group, items]) => (
            <div key={group} className="toolbox-group"><h3>{group}</h3><div className="skill-grid">{items.map(s => <span key={s} className="skill">{s}</span>)}</div></div>
          ))}</div>
        </section>

        <section id="process" className="section reveal">
          <p className="kicker">How we work</p><h2>Simple process,<br /><span className="grad">no confusion.</span></h2>
          <div className="process-grid">
            {[['1 · Understand','We talk about your idea, your customers and what success looks like — in Urdu or English.'],
              ['2 · Build','I design and build it step by step, and you see real progress on a live link, not promises.'],
              ['3 · Launch','We deploy it, connect your domain/WhatsApp, and set up Google so customers find you.'],
              ['4 · Support','After launch I stay available for fixes, small changes and guidance as you grow.']].map(([t,d])=>(
              <article key={t} className="card process-card"><h3>{t}</h3><p>{d}</p></article>))}
          </div>
        </section>

        <section id="faq" className="section reveal">
          <p className="kicker">Questions</p><h2>Before you ask</h2>
          <div className="faq-list">
            {[['How long does a website take?','A business website is usually ready in days, not months. Bigger systems (booking, ledger, dashboards) take longer — I give you a clear timeline before we start, and you watch progress on a live link.'],
              ['How much will my project cost, and how do I pay?','Every project is different, so I do not quote a fixed price before understanding your needs. First we discuss your idea and scope, then I give you a clear quote before any work starts — no hidden surprises. The payment schedule is also agreed upfront, in stages for bigger projects.'],
              ['What do you need from me, and can I ask for changes?','Just your idea to begin. If you have a logo, photos, services list or text, share them; if not, I help you structure everything. You review progress on a live link and can request reasonable revisions during the build — bigger scope changes are discussed clearly before any extra work.'],
              ['Which languages can my site use?','English, Urdu and Arabic — including full right-to-left layout. My live work includes Urdu/English platforms for Pakistan and an Arabic RTL site for a Saudi client.'],
              ['Will customers find me on Google?','Yes — SEO is built in: proper titles, schema, sitemap and Google Search Console setup, like I did for Mustaqim Air Services and Bilal Field Support.'],
              ['What support do I get after launch?','I stay available for fixes and small changes, and I explain everything in simple language. You own your website, data and accounts.']].map(([q,a])=>(
              <details key={q} className="faq-item"><summary>{q}</summary><p>{a}</p></details>))}
          </div>
        </section>

        <section id="contact" className="section contact reveal">
          <p className="kicker">Start your project</p><h2>Have an idea?<br /><span className="grad">Let's build it.</span></h2>
          <p>Tell me about your idea or business — website, app, AI solution or complete system. I reply personally. Research internships and collaboration welcome too.</p>
          <p className="badge"><span className="dot" /> Now booking new projects</p>
          <div className="cta-row center">
            <Magnetic className="btn primary" href={WA_LINK} target="_blank">Start your project on WhatsApp →</Magnetic>
            <a className="btn ghost" href={EMAIL_LINK}>sohailkhan995320@gmail.com</a>
            <a className="btn ghost" href="https://github.com/sohail995320" target="_blank" rel="noreferrer">github.com/sohail995320 ↗</a>
          </div>
        </section>
      </main>
      <a className="wa-float" href={WA_LINK} aria-label="Chat with Sohail on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>
        <span>WhatsApp</span>
      </a>
      <footer><span>SK<span className="grad">.</span></span><p>© 2026 Sohail Khan · Website developer, Dir, Pakistan · Built with React</p><nav aria-label="Footer"><a href="#services">Services</a><a href="#projects">Work</a><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="https://sohail995320.github.io/sahulat/" target="_blank" rel="noreferrer">Sahulat سہولت ↗</a></nav><a href="#top">Back to top ↑</a></footer>
      {preview && <PreviewModal p={preview} onClose={() => setPreview(null)} />}
    </div>
  )
}
