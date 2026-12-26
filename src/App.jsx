import { useEffect, useRef, useState } from 'react'
import photo from './photo.js'

const ROLES = ['Websites that win customers', 'Web apps & dashboards', 'AI/ML solutions', 'Booking & ledger systems', 'SEO & Google presence']
const SKILLS = ['Python', 'scikit-learn', 'pandas', 'Streamlit', 'React', 'TypeScript', 'JavaScript', 'Firebase', 'Supabase', 'Tailwind CSS', 'Git & GitHub', 'MySQL']
const PROJECTS = [
  { name: 'HealthPredict AI', tag: 'ML · Healthcare · Group project (team of 3)', desc: 'Diabetes and heart-disease prediction with Random Forest pipelines, trained in notebooks and served through a Streamlit app.', tech: ['Python', 'scikit-learn', 'Streamlit'], live: null, code: 'https://github.com/sohail995320/healthpredict-ai', featured: true },
  { name: 'Sahulat سہولت', tag: 'Health Platform · Dir, Pakistan', desc: '“Har sahulat, ek jagah” — bilingual Urdu/English doctor discovery and appointment booking with clinic dashboards, tokens and WhatsApp.', tech: ['React', 'Firebase', 'Firestore'], live: 'https://sohail995320.github.io/sahulat/', code: 'https://github.com/sohail995320/sahulat', featured: true },
  { name: 'Mustaqim Air Services', tag: 'Travel Platform · Timergara', desc: 'Bilingual travel-agency platform: bookings, customer portal, payments, ledger, reports and PDF/Excel exports.', tech: ['React', 'TypeScript', 'Supabase'], live: 'https://mustaqim-air-services.web.app/', code: 'https://github.com/sohail995320/mustaqim-air-services' },
  { name: 'Smart Ledger', tag: 'SaaS · Bilingual Khata', desc: 'English/Urdu ledger SaaS for small businesses — customers, suppliers, balances, reversals and printable statements with row-level security.', tech: ['React', 'TypeScript', 'Supabase'], live: 'https://still-feather-a923.sohailkhan995320.workers.dev/', code: 'https://github.com/sohail995320/smart-ledger' },
  { name: 'Bilal Field Support', tag: 'Client Website · Saudi Arabia', desc: 'English/Arabic RTL business website for a Saudi field-support company — 8 services, request form and WhatsApp contact.', tech: ['React', 'TypeScript', 'Firebase'], live: 'https://bilal-field-support.web.app/', code: 'https://github.com/sohail995320/bilal-field-support' },
  { name: 'School Management System', tag: 'Full-Stack Practice Project', desc: 'School administration system with tested workflows, built solo as a full-stack practice project.', tech: ['Node.js', 'PostgreSQL'], live: null, code: 'https://github.com/sohail995320/school-management' },
  { name: 'Kygnus PK', tag: 'Client Website · Engine Oils', desc: 'Product website for an engine-oil brand with catalogue pages and contact flow.', tech: ['HTML', 'CSS', 'JavaScript'], live: 'https://sohail995320.github.io/kygnus-pk/', code: 'https://github.com/sohail995320/kygnus-pk' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
}
function Counter({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null); const [v, setV] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect()
      const t0 = performance.now()
      const tick = t => { const p = Math.min(1, (t - t0) / 1400); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    if (ref.current) io.observe(ref.current); return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}

export default function App() {
  const [role, setRole] = useState(0); const [typed, setTyped] = useState('')
  const glowRef = useRef(null)
  useReveal()
  useEffect(() => { // typing roles
    const word = ROLES[role]; let i = 0, del = false, t
    const step = () => {
      if (!del) { i++; setTyped(word.slice(0, i)); if (i === word.length) { del = true; t = setTimeout(step, 1600); return } t = setTimeout(step, 65) }
      else { i--; setTyped(word.slice(0, i)); if (i === 0) { setRole((role + 1) % ROLES.length); return } t = setTimeout(step, 32) }
    }; t = setTimeout(step, 300); return () => clearTimeout(t)
  }, [role])
  useEffect(() => { // cursor glow desktop
    const move = e => { if (glowRef.current) glowRef.current.style.transform = `translate(${e.clientX - 300}px,${e.clientY - 300}px)` }
    window.addEventListener('pointermove', move); return () => window.removeEventListener('pointermove', move)
  }, [])
  const tilt = e => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)` }
  const untilt = e => { e.currentTarget.style.transform = '' }

  return (
    <div className="page">
      <div className="aurora" aria-hidden="true"><span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="gridbg" /></div>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <header className="nav">
        <a className="logo" href="#top">SK<span>.</span></a>
        <nav>{[['Services', '#services'], ['Work', '#projects'], ['About', '#about'], ['Contact', '#contact']].map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
        <a className="nav-cta" href="mailto:sohailkhan995320@gmail.com?subject=Start%20my%20project">Start your project</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="badge reveal in"><span className="dot" /> Dir, Khyber Pakhtunkhwa · Pakistan</p>
            <h1>I provide <span className="grad">digital solutions</span> for your idea or business</h1><p className="byline">— Sohail Khan, developer from Dir, Pakistan</p>
            <p className="role">{typed}<span className="caret" /></p>
            <p className="lead">Websites, web apps, AI/ML solutions and complete business systems — booking, ledger/khata, dashboards and Google presence. Built end-to-end, bilingual Urdu/English/Arabic, and proven live for clients in Pakistan and Saudi Arabia.</p>
            <div className="cta-row">
              <a className="btn primary" href="mailto:sohailkhan995320@gmail.com?subject=Start%20my%20project">Start your project →</a><a className="btn ghost" href="#projects">See proof of work</a>
              <a className="btn ghost" href="https://github.com/sohail995320" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
            <div className="stats">
              <div><strong><Counter to={3.68} decimals={2} /></strong><span>CGPA</span></div>
              <div><strong><Counter to={7} suffix="+" /></strong><span>Projects shipped</span></div>
              <div><strong><Counter to={5} /></strong><span>Live websites</span></div>
              <div><strong>2028</strong><span>Expected graduation</span></div>
            </div>
          </div>
          <div className="photo-wrap reveal in">
            <div className="photo-ring" aria-hidden="true" />
            <img src={photo} alt="Sohail Khan" width="800" height="987" />
            <div className="photo-card"><strong>COMSATS Abbottabad</strong><span>BS Software Engineering · Entering 5th semester, 1 Feb 2027</span></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true"><div className="marquee-track">{[...SKILLS, ...SKILLS].map((s, i) => <span key={i}>{s} ✦</span>)}</div></div>

        
        <section id="services" className="section reveal">
          <p className="kicker">What I can build for you</p><h2>Digital solutions,<br /><span className="grad">end to end.</span></h2>
          <div className="bento">
            <article className="card wide"><h3>🌐 Websites that win customers</h3><p>Fast, modern, mobile-first business websites in English, Urdu or Arabic — with WhatsApp contact, Google SEO and Search Console setup so customers actually find you. Proof: Bilal Field Support (Saudi Arabia), Kygnus PK.</p></article>
            <article className="card"><h3>📱 Web apps & dashboards</h3><p>Customer portals, admin panels and role-based dashboards for your team. Proof: Mustaqim Air Services, Sahulat clinic dashboard.</p></article>
            <article className="card"><h3>🧠 AI/ML solutions</h3><p>Prediction and smart-data features for your product, from health-risk models to automation. Proof: HealthPredict AI.</p></article>
            <article className="card"><h3>📒 Business systems</h3><p>Booking & appointments, ledger/khata, payments, reports and PDF/Excel exports — your whole business in one system. Proof: Smart Ledger, Mustaqim, Sahulat.</p></article>
            <article className="card wide accent"><h3>🔍 SEO & Google presence</h3><p>Google titles, schema, sitemaps and Search Console — so when people search your service in your city, they find you first. <a className="inline-cta" href="mailto:sohailkhan995320@gmail.com?subject=Start%20my%20project">Start your project →</a></p></article>
          </div>
        </section>

        <section id="about" className="section reveal">
          <p className="kicker">About me</p><h2>Building from Dir,<br />for the world.</h2>
          <div className="bento">
            <article className="card wide"><h3>🎯 The mission</h3><p>“Har sahulat, ek jagah” — every service in one place. I start where I live: Sahulat helps people in Dir find doctors and book appointments in Urdu, with zero login for patients.</p></article>
            <article className="card"><h3>🧠 Research direction</h3><p>AI/ML for healthcare — HealthPredict AI predicts diabetes and heart-disease risk with Random Forest pipelines. Goal: research internship, then a PhD.</p></article>
            <article className="card"><h3>🎓 Education</h3><p>COMSATS University Islamabad, Abbottabad Campus. CGPA 3.68, Data Structures 93/A. DigiSkills AIP301 — Artificial Intelligence using Python.</p></article>
            <article className="card"><h3>🗣 Languages</h3><p>Pashto · Urdu · English — I build bilingual products (Urdu/English, Arabic RTL) for real users, not just demos.</p></article>
            <article className="card wide accent"><h3>⚡ What I do best</h3><p>End-to-end products: database, backend, bilingual UI, deployment and SEO — shipped, live, and used by real people.</p></article>
          </div>
        </section>

        <section id="projects" className="section">
          <p className="kicker reveal">Proof of work</p><h2 className="reveal">Real projects,<br />real businesses.</h2>
          <div className="projects">
            {PROJECTS.map((p, i) => (
              <article key={p.name} className={`project reveal ${p.featured ? 'featured' : ''}`} style={{ transitionDelay: `${(i % 3) * 90}ms` }} onMouseMove={tilt} onMouseLeave={untilt}>
                <p className="ptag">{p.tag}</p><h3>{p.name}</h3><p>{p.desc}</p>
                <div className="tech">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
                <div className="plinks">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}<a href={p.code} target="_blank" rel="noreferrer">Code ↗</a></div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section reveal">
          <p className="kicker">Toolbox</p><h2>Toolbox</h2>
          <div className="skill-grid">{SKILLS.map(s => <span key={s} className="skill">{s}</span>)}</div>
        </section>

        <section id="contact" className="section contact reveal">
          <p className="kicker">Start your project</p><h2>Have an idea?<br /><span className="grad">Let's build it.</span></h2>
          <p>Tell me about your idea or business — website, app, AI solution or complete system. I reply personally. Research internships and collaboration welcome too.</p>
          <div className="cta-row center">
            <a className="btn primary" href="mailto:sohailkhan995320@gmail.com">sohailkhan995320@gmail.com</a>
            <a className="btn ghost" href="https://github.com/sohail995320" target="_blank" rel="noreferrer">github.com/sohail995320 ↗</a>
          </div>
        </section>
      </main>
      <footer><span>SK<span className="grad">.</span></span><p>© 2026 Sohail Khan · Dir, Pakistan · Built with React</p><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}
