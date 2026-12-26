import React, { useEffect } from 'react';

const projects = [
  {
    title: 'HealthPredict AI',
    badge: 'Group project · Team of 3',
    tags: ['Python', 'scikit-learn', 'Random Forest', 'Streamlit'],
    desc: 'Machine-learning app predicting diabetes and heart-disease risk with Random Forest pipelines, analysis notebooks and a Streamlit interface — AI for healthcare, built with two teammates.',
    github: 'https://github.com/sohail995320/healthpredict-ai',
  },
  {
    title: 'Sahulat سہولت',
    badge: 'Live platform',
    tags: ['JavaScript', 'Firebase', 'Firestore', 'Urdu / English'],
    desc: 'Service platform starting with doctors in Dir, Pakistan — “har sahulat, ek jagah”. Patients search doctors and book appointments; clinics register, get approved and manage live status, tokens and appointments.',
    live: 'https://sohail995320.github.io/sahulat/',
    github: 'https://github.com/sohail995320/sahulat',
  },
  {
    title: 'Mustaqim Air Services',
    badge: 'Live platform',
    tags: ['React', 'TypeScript', 'Supabase', 'Urdu / English'],
    desc: 'Bilingual travel-agency platform: public website, customer portal, role-based agency workspace, bookings, payments, khata ledger, reports and PDF/Excel exports.',
    live: 'https://mustaqim-air-services.web.app/',
    github: 'https://github.com/sohail995320/mustaqim-air-services',
  },
  {
    title: 'Smart Ledger',
    badge: 'Live SaaS',
    tags: ['React', 'TypeScript', 'Supabase', 'Row-Level Security'],
    desc: 'Bilingual English/Urdu ledger (khata) SaaS for small businesses — customers, suppliers, ledger entries with reversals, balances and printable statements.',
    live: 'https://still-feather-a923.sohailkhan995320.workers.dev/',
    github: 'https://github.com/sohail995320/smart-ledger',
  },
  {
    title: 'Bilal Field Support',
    badge: 'Client website · Saudi Arabia',
    tags: ['React', 'TypeScript', 'Firebase', 'English / Arabic RTL'],
    desc: 'Client business website for field-support services in Saudi Arabia, with English/Arabic RTL, services, request form, WhatsApp contact and KSA-focused SEO.',
    live: 'https://bilal-field-support.web.app/',
    github: 'https://github.com/sohail995320/bilal-field-support',
  },
  {
    title: 'School Management System',
    badge: 'Full-stack practice project',
    tags: ['TypeScript', 'Docker', 'Playwright', 'Postgres'],
    desc: 'Solo full-stack school management system with server, database migrations, Docker setup and automated workflow tests (36/36 passing).',
    github: 'https://github.com/sohail995320/school-management',
  },
  {
    title: 'Kygnus PK',
    badge: 'Client website',
    tags: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Client website for an engine-oil products business — product pages, banners, about, news and contact pages.',
    live: 'https://sohail995320.github.io/kygnus-pk/',
    github: 'https://github.com/sohail995320/kygnus-pk',
  },
];

export default function Projects() {
  useEffect(() => {
    const handleTilt = (e) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
      card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
      card.style.transition = 'transform 0.05s';
    };
    const resetTilt = (e) => {
      e.currentTarget.style.transform = '';
      e.currentTarget.style.transition = 'transform 0.4s cubic-bezier(0.16,1,0.3,1)';
    };
    const cards = document.querySelectorAll('.proj-tilt-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', handleTilt);
      card.addEventListener('mouseleave', resetTilt);
    });
    return () => cards.forEach((card) => {
      card.removeEventListener('mousemove', handleTilt);
      card.removeEventListener('mouseleave', resetTilt);
    });
  }, []);

  return (
    <section id="projects" className="py-[130px] relative overflow-hidden bg-[#060c16]">
      <div className="absolute top-[1px] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#1c3050] to-transparent" />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-['Fraunces'] text-[clamp(80px,14vw,200px)] font-black pointer-events-none select-none tracking-tighter text-[#ffffff]/[0.015]">PROJECTS</div>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="mb-16">
          <div className="font-['Fira_Code'] text-xs text-[#c8f547] tracking-widest mb-4">// What I've Built</div>
          <h2 className="font-['Fraunces'] text-[clamp(38px,5.5vw,64px)] font-black tracking-[-2.5px] line-height-1 mb-4">Projects</h2>
          <p className="text-[#6b8aaa] text-[17px] max-w-[640px] line-height-1.75">Real projects by Sohail Khan — AI/ML for healthcare, live platforms used in Pakistan and Saudi Arabia, and client websites. Every card links to the live site or code.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <article key={p.title} className={`proj-tilt-card bg-[#0b1726] border border-[#1c3050] rounded-2xl overflow-hidden transition-all duration-300 group hover:border-[rgba(200,245,71,0.2)] hover:shadow-2xl ${i === 0 ? 'lg:col-span-2' : ''}`}>
              <div className="p-7">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="font-['Fira_Code'] text-[11px] text-[#c8f547] bg-[rgba(200,245,71,0.12)] border border-[rgba(200,245,71,0.18)] px-2.5 py-1 rounded-full tracking-widest">{p.badge}</span>
                  <span className="font-['Fira_Code'] text-[11px] text-[#364d63]">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-['Fraunces'] font-bold tracking-tight mb-2 text-xl">{p.title}</h3>
                <p className="text-[#6b8aaa] text-sm line-height-1.7 mb-5">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.tags.map((t) => (
                    <span key={t} className="font-['Fira_Code'] text-[11px] px-2.5 py-0.5 rounded-full border bg-[rgba(200,245,71,0.07)] border-[rgba(200,245,71,0.2)] text-[#c8f547]">{t}</span>
                  ))}
                </div>
                <div className="flex gap-5 items-center">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open live site for ${p.title}`} className="text-[13px] font-semibold font-['Fira_Code'] text-[#c8f547] hover:text-[#e4ff7a]">Live Site ↗</a>}
                  <a href={p.github} target="_blank" rel="noreferrer" aria-label={`View ${p.title} code on GitHub`} className="text-[13px] font-semibold font-['Fira_Code'] text-[#6b8aaa] hover:text-[#ddeeff]">GitHub ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
