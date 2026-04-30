import { useEffect, useRef, useState } from 'react';
import './index.css';
import './App.css';
import DATA from './data.js';
import profileImg from './assets/profileImg.png';
import projectcard1 from './assets/projectcard1.png';
import projectcard2 from './assets/projectcard2.png';
import projectcard3 from './assets/projectcard3.png';

const projectImages = [projectcard1, projectcard2, projectcard3];

/* ─── ICONS ───────────────────────────────────────────────── */
const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 6.1 18 6.4 18 6.4c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM3.56 20.45h3.55V9H3.56v11.45z" />
  </svg>
);
const EmailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);
const WhatsappIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35z" />
    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.07L2 22l5.05-1.35A9.96 9.96 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.69 0-3.26-.49-4.58-1.33l-.32-.2-3 .8.82-2.93-.22-.34A7.95 7.95 0 0 1 4 12c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8z" />
  </svg>
);
const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

/* ─── CURSOR (white overlay, system cursor kept) ──────────── */
function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const visible = useRef(false);

  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) return;
    const dot = dotRef.current;
    const dotEl = dotRef.current;
    const ringEl = ringRef.current;

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!visible.current) {
        visible.current = true;
        dot.classList.add('visible');
        ringEl.classList.add('visible');
      }
    };
    const onEnter = (e) => {
      if (e.target.closest('a,button,[role="button"],.skill-card,.testi-card,.project-img,.photo-card')) {
        dot.classList.add('hovered');
        ringEl.classList.add('hovered');
      }
    };
    const onLeave = () => {
      dot.classList.remove('hovered');
      ringEl.classList.remove('hovered');
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      dotPos.current.x = lerp(dotPos.current.x, mouse.current.x, 0.10);
      dotPos.current.y = lerp(dotPos.current.y, mouse.current.y, 0.10);
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.03);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.03);
      dotEl.style.left = dotPos.current.x + 'px';
      dotEl.style.top = dotPos.current.y + 'px';
      ringEl.style.left = ring.current.x + 'px';
      ringEl.style.top = ring.current.y + 'px';
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}

/* ─── HIRE ME MODAL ──────────────────────────────────────── */
const FORMSPREE_URL = "https://formspree.io/f/xjglvrjn";
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbz-iFOiNcK-6yZttEqrjILZuXVpeGNetvE6uSIwXSFUofTv2Ac51VymXvD0N1TFF6bN5g/exec";

const EMPTY_FORM = { name:'', email:'', phone:'', projectType:'', budget:'', message:'', timeline:'', source:'' };

function HireModal({ onClose }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle');
  const [closing, setClosing] = useState(false);

  const close = () => {
    setClosing(true);
    setTimeout(() => { onClose(); }, 280);
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, []);

  const handleChange = (e) => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const payload = { ...formData, _subject: 'New Hire Me Request — Shani Kumar Portfolio', submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) };
    try {
      const [res] = await Promise.all([
        fetch(FORMSPREE_URL, { method:'POST', headers:{ 'Content-Type':'application/json', Accept:'application/json' }, body: JSON.stringify(payload) }),
        fetch(GOOGLE_SHEET_URL, { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(payload), mode:'no-cors' }),
      ]);
      if (res.ok) { setStatus('success'); setFormData(EMPTY_FORM); }
      else setStatus('error');
    } catch { setStatus('error'); }
  };

  return (
    <>
      <div className={`modal-overlay${closing ? ' closing' : ''}`} onClick={close} />
      <div className={`modal-card${closing ? ' closing' : ''}${status === 'sending' ? ' modal-sending' : ''}`} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={close} aria-label="Close">✕</button>

        {status === 'success' ? (
          <div className="modal-success">
            <div className="success-check">✓</div>
            <p className="success-title">Message Sent!</p>
            <p className="success-text">Thanks for reaching out! I'll review your project and get back to you within 24 hours.</p>
            <p className="success-by">— Shani Kumar</p>
            <button className="success-close" onClick={close}>Close</button>
          </div>
        ) : (
          <>
            <span className="modal-tag">Let's Work Together</span>
            <p className="modal-title">Tell me about your project</p>
            <p className="modal-sub">I'll get back to you within 24 hours 🚀</p>
            <div className="modal-divider" />

            {status === 'error' && (
              <div className="modal-error">Something went wrong. Please try again or email me directly at shani2405sk@gmail.com</div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" type="text" name="name" required placeholder="e.g. Rahul Sharma" value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input className="form-input" type="email" name="email" required placeholder="your@email.com" value={formData.email} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Phone / WhatsApp</label>
                    <input className="form-input" type="tel" name="phone" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">What are you looking for? *</label>
                    <select className="form-select" name="projectType" required value={formData.projectType} onChange={handleChange}>
                      <option value="">Select an option</option>
                      {['Freelance Project','Full-time Opportunity','Part-time / Contract','Internship','Open Source Collaboration','Just want to connect'].map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Project Description *</label>
                  <textarea className="form-textarea" name="message" required rows={5} placeholder="Tell me what you want to build — the more detail the better..." value={formData.message} onChange={handleChange} />
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Budget Range</label>
                    <select className="form-select" name="budget" value={formData.budget} onChange={handleChange}>
                      <option value="">Select budget</option>
                      {['Under ₹10,000','₹10,000–₹25,000','₹25,000–₹50,000','₹50,000–₹1,00,000','Above ₹1,00,000','Open to discuss'].map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Expected Timeline</label>
                    <select className="form-select" name="timeline" value={formData.timeline} onChange={handleChange}>
                      <option value="">Select timeline</option>
                      {['As soon as possible','Within 2 weeks','Within 1 month','1–3 months','3+ months','Flexible / No rush'].map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">How did you find me?</label>
                  <select className="form-select" name="source" value={formData.source} onChange={handleChange}>
                    <option value="">Select source</option>
                    {['LinkedIn','GitHub','Google Search','Friend / Referral','Other'].map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <input type="text" name="_gotcha" style={{display:'none'}} />
              </div>
              <button className="form-submit" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? (<><div className="form-spinner" />Sending...</>) : 'Send Message →'}
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
}

/* ─── NAVBAR ──────────────────────────────────────────────── */
function Navbar({ navReady, onHireClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const scrollTo = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}
        style={{ opacity: navReady ? 1 : 0, transform: navReady ? 'translateY(0)' : 'translateY(-20px)', transition: 'opacity .5s ease, transform .5s ease, background .3s, border-color .3s' }}>
        <a className="navbar-logo" href="#">SK.</a>
        <div className="navbar-links">
          {['work', 'skills', 'experience', 'contact'].map(s => (
            <button key={s} className="nav-link" onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</button>
          ))}
          <button className="hire-btn" onClick={onHireClick}>Hire Me</button>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {['work', 'skills', 'experience', 'contact'].map(s => (
          <button key={s} className="nav-link" onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</button>
        ))}
        <button className="hire-btn" onClick={() => { setMenuOpen(false); onHireClick(); }}>Hire Me</button>
      </div>
    </>
  );
}

/* ─── HERO ────────────────────────────────────────────────── */
function Hero({ ready }) {
  const words = `Hello, I'm Shani Kumar`.split(' ');
  const photoRef = useRef(null);

  useEffect(() => {
    const card = photoRef.current;
    if (!card) return;
    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 14;
      card.style.transform = `perspective(900px) rotateY(${dx}deg) rotateX(${-dy}deg)`;
    };
    const onLeave = () => { card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'; };
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
    return () => { card.removeEventListener('mousemove', onMove); card.removeEventListener('mouseleave', onLeave); };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-divider" />
      <div className="hero-left">
        <h1 className="hero-greeting">
          {words.map((w, i) => (
            <span key={i} className="word"
              style={{ opacity: ready ? 1 : 0, transform: ready ? 'translateY(0)' : 'translateY(50px)', transition: `opacity .5s var(--ease) ${i * 80 + 300}ms, transform .5s var(--ease) ${i * 80 + 300}ms` }}>
              {w}
            </span>
          ))}
        </h1>
        <p className="hero-tagline" style={{ opacity: ready ? 1 : 0, transition: 'opacity .5s var(--ease) 700ms' }}>{DATA.tagline}</p>
        <p className="hero-bio" style={{ opacity: ready ? 1 : 0, transition: 'opacity .5s var(--ease) 850ms' }}>{DATA.bio}</p>
        <div className="hero-ctas" style={{ opacity: ready ? 1 : 0, transition: 'opacity .5s var(--ease) 950ms' }}>
          <a className="btn-primary" href="#work" onClick={e => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); }}>View My Work</a>
          <a className="btn-outline" href="/resume.pdf" download="Shani_Kumar_Resume.pdf">Download Resume</a>
        </div>
        <div className="hero-badges" style={{ opacity: ready ? 1 : 0, transition: 'opacity .5s var(--ease) 1050ms' }}>
          {DATA.techBadges.slice(0, 6).map((b, i) => (
            <span key={b} className="tech-badge" style={{ animationDelay: `${i * 0.35}s` }}>{b}</span>
          ))}
        </div>
        <div className="hero-socials" style={{ opacity: ready ? 1 : 0, transition: 'opacity .5s var(--ease) 1100ms' }}>
          <a className="social-link" href={DATA.github} target="_blank" rel="noreferrer" title="GitHub"><GithubIcon /></a>
          <a className="social-link" href={DATA.linkedin} target="_blank" rel="noreferrer" title="LinkedIn"><LinkedinIcon /></a>
          <a className="social-link" href={`mailto:${DATA.email}`} title="Email"><EmailIcon /></a>
          <a className="social-link" href={DATA.whatsapp} target="_blank" rel="noreferrer" title="WhatsApp"><WhatsappIcon /></a>
        </div>
      </div>

      <div className="hero-right" style={{ opacity: ready ? 1 : 0, transform: ready ? 'scale(1)' : 'scale(0.94)', transition: 'opacity .7s ease-out 800ms, transform .7s ease-out 800ms' }}>
        <div className="photo-card" ref={photoRef}>
          <img src={profileImg} alt={DATA.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', position: 'absolute', top: 0, left: 0 }} />
        </div>
      </div>
    </section>
  );
}

/* ─── SKILLS ──────────────────────────────────────────────── */
function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-head">
        <span className="section-label">What I Do</span>
        <h2 className="section-title">What I Work With</h2>
        <p className="section-subtitle">A battle-tested toolkit built through real projects and real clients.</p>
      </div>
      <div className="skills-grid">
        {DATA.skills.map((s, i) => (
          <div key={s.category} className="skill-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
            <div className="skill-card-header">
              <span className="skill-icon">{s.icon}</span>
              <span className="skill-category">{s.category}</span>
            </div>
            <div className="skill-tags">
              {s.items.map(item => <span key={item} className="skill-tag">{item}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── PROJECTS ────────────────────────────────────────────── */
function Projects() {
  return (
    <section className="projects-section" id="work">
      <div className="section-head">
        <span className="section-label">Selected Work</span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Real products shipped for real users — built end-to-end.</p>
      </div>
      <div className="projects-list">
        {DATA.projects.map((p, i) => (
          <div key={p.title} className={`project-row reveal ${i % 2 !== 0 ? 'reverse' : ''}`} style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="project-img">
              {projectImages[i] ? (
                <img src={projectImages[i]} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, transform: 'scale(1.05)' }} />
              ) : (
                <>
                  <div className="project-img-inner">🖥️</div>
                  <div className="project-img-label">Project Screenshot</div>
                </>
              )}
              <div className="project-view-label">View Project →</div>
            </div>
            <div className="project-content">
              <p className="project-number">PROJECT 0{i + 1}</p>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-subtitle">{p.subtitle}</p>
              <p className="project-desc">{p.description}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
              </div>
              <div className="project-links">
                <a className="btn-code" href={p.github}><GithubIcon /> Code</a>
                <a className="btn-demo" href={p.live}><ExternalIcon /> Live Demo</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS (infinite marquee) ─────────────────────── */
function Testimonials() {
  const cards = DATA.testimonials;
  return (
    <section className="testimonials-section">
      <div className="section-head" style={{ textAlign: 'center', maxWidth: 1300, margin: '0 auto 72px' }}>
        <span className="section-label">Social Proof</span>
        <h2 className="section-title">What People Say</h2>
      </div>
      <div className="marquee-outer">
        <div className="marquee-track">
          {[...cards, ...cards].map((t, i) => (
            <div key={i} className="testi-card">
              <p className="testi-quote">{t.quote}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initials}</div>
                <div>
                  <p className="testi-name">{t.name}</p>
                  <p className="testi-role">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── EXPERIENCE ──────────────────────────────────────────── */
function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-head">
        <span className="section-label">Journey</span>
        <h2 className="section-title">Experience</h2>
      </div>
      <div className="experience-inner">
        <div className="exp-left reveal-left">
          <p>{DATA.about}</p>
          <div className="exp-stat">
            <div className="exp-stat-item"><span className="exp-stat-num">1+</span><span className="exp-stat-label">Years of Experience</span></div>
            <div className="exp-stat-item"><span className="exp-stat-num">5+</span><span className="exp-stat-label">Projects Shipped</span></div>
            <div className="exp-stat-item"><span className="exp-stat-num">15+</span><span className="exp-stat-label">Happy Clients</span></div>
          </div>
        </div>
        <div className="exp-timeline">
          {DATA.experience.map((e, i) => (
            <div key={i} className="exp-row reveal-left" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="exp-row-top">
                <div>
                  <p className="exp-company">{e.company}</p>
                  <p className="exp-accent">{e.role}</p>
                </div>
                <p className="exp-period">{e.period}</p>
              </div>
              <p className="exp-desc">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="exp-resume-wrap">
        <a className="btn-outline" href="/resume.pdf" download="Shani_Kumar_Resume.pdf">Download Resume ↓</a>
      </div>
    </section>
  );
}

/* ─── FOOTER ──────────────────────────────────────────────── */
function Footer({ onHireClick }) {
  const linkRef = useRef(null);
  useEffect(() => {
    const el = linkRef.current;
    if (!el) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      el.style.transform = dist < 80 ? `translate(${dx * 0.15}px,${dy * 0.15}px)` : 'translate(0,0)';
    };
    const onLeave = () => { el.style.transform = 'translate(0,0)'; };
    window.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => { window.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); };
  }, []);
  return (
    <footer className="footer" id="contact">
      <span className="footer-cta-sub reveal">Ready to Collaborate?</span>
      <p className="footer-cta-big reveal">Have a project in mind?</p>
      <button className="footer-cta-link reveal" onClick={onHireClick} ref={linkRef}>
        Let's build something great 🚀
      </button>
      <p className="footer-secondary reveal">And ship it fast — no excuses, just clean code!</p>
      <div className="footer-social-block reveal">
        <a className="footer-social" href={`mailto:${DATA.email}`} title="Email"><EmailIcon /></a>
        <a className="footer-social" href={DATA.github} target="_blank" rel="noreferrer" title="GitHub"><GithubIcon /></a>
        <a className="footer-social" href={DATA.linkedin} target="_blank" rel="noreferrer" title="LinkedIn"><LinkedinIcon /></a>
        <a className="footer-social" href={DATA.whatsapp} target="_blank" rel="noreferrer" title="WhatsApp"><WhatsappIcon /></a>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">Built with ❤️ and lots of ☕ by {DATA.name}</p>
        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
      </div>
    </footer>
  );
}

/* ─── APP ─────────────────────────────────────────────────── */
export default function App() {
  const [curtainGone, setCurtainGone] = useState(false);
  const [navReady, setNavReady] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setCurtainGone(true), 800);
    const t2 = setTimeout(() => setNavReady(true), 600);
    const t3 = setTimeout(() => setHeroReady(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.07 });
    document.querySelectorAll('.reveal, .reveal-left').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [heroReady]);

  return (
    <>
      <div className={`curtain ${curtainGone ? 'gone' : ''}`} />
      <Cursor />
      <Navbar navReady={navReady} onHireClick={() => setModalOpen(true)} />
      {modalOpen && <HireModal onClose={() => setModalOpen(false)} />}
      <main>
        <Hero ready={heroReady} />
        <div className="section-divider" />
        <Skills />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <Testimonials />
        <div className="section-divider" />
        <Experience />
      </main>
      <Footer onHireClick={() => setModalOpen(true)} />
    </>
  );
}
