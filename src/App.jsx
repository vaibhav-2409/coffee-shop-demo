import React, { useEffect, useRef, useState } from 'react'
import {
  motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useInView, animate,
} from 'framer-motion'
import { categories, menu, signature, reviews } from './data.js'

const ease = [0.22, 1, 0.36, 1]
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: i * 0.08 } }),
}

function Cup({ liquid = '#a8693b', foam = '#f3e3cf', bake = false, size = 140, steam = true }) {
  if (bake) {
    return (
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
        <ellipse cx="60" cy="96" rx="44" ry="8" fill="#000" opacity=".18" />
        <path d="M14 78c6-30 26-46 46-46s40 16 46 46c-14 10-78 10-92 0z" fill={liquid} />
        <path d="M30 60c8-8 18-12 30-12s22 4 30 12" stroke={foam} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M24 72c10-6 22-9 36-9s26 3 36 9" stroke={foam} strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      {steam && [38, 58, 78].map((x, i) => (
        <motion.path key={x} d={`M${x} 34c-6-8 6-12 0-22`} stroke="#e9dccb" strokeWidth="3" fill="none"
          strokeLinecap="round" initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: [0, 0.8, 0], y: [6, -6, -14] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' }} />
      ))}
      <ellipse cx="58" cy="104" rx="46" ry="7" fill="#000" opacity=".18" />
      <path d="M92 58h6a12 12 0 0 1 0 24h-8" stroke="#f4ece2" strokeWidth="7" fill="none" />
      <path d="M18 44h80l-7 48a12 12 0 0 1-12 10H37a12 12 0 0 1-12-10z" fill="#f4ece2" />
      <ellipse cx="58" cy="46" rx="38" ry="8" fill={liquid} />
      <ellipse cx="58" cy="46" rx="24" ry="4.5" fill={foam} opacity=".9" />
      <path d="M50 46c4-3 12-3 16 0-4 2-12 2-16 0z" fill={liquid} opacity=".6" />
    </svg>
  )
}

function Nav({ count }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', on); return () => window.removeEventListener('scroll', on)
  }, [])
  const links = ['Menu', 'Signature', 'Story', 'Visit']
  return (
    <motion.header className={`nav ${scrolled ? 'nav--solid' : ''}`} initial={{ y: -80 }} animate={{ y: 0 }}
      transition={{ duration: 0.8, ease }}>
      <a href="#top" className="logo">Ember<span>&</span>Bean</a>
      <nav className="nav__links">
        {links.map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
      </nav>
      <div className="nav__right">
        <a href="#menu" className="bag" aria-label="Order">
          Order
          <AnimatePresence>
            {count > 0 && (
              <motion.span key={count} className="bag__count" initial={{ scale: 0 }} animate={{ scale: 1 }}
                exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 20 }}>{count}</motion.span>
            )}
          </AnimatePresence>
        </a>
        <button className="burger" onClick={() => setOpen(o => !o)} aria-label="Open menu">
          <motion.span animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} />
          <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} />
          <motion.span animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }} exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease }}>
            {links.map((l, i) => (
              <motion.a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.07 }}>
                {l}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const rot = useTransform(scrollYProgress, [0, 1], [0, -12])
  const words = ['Slow', 'roasted.', 'Thoughtfully', 'poured.']
  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero__glow" />
      {[...Array(9)].map((_, i) => (
        <motion.span key={i} className="bean" style={{ left: `${8 + i * 10}%`, top: `${15 + (i * 37) % 70}%` }}
          animate={{ y: [0, -18, 0], rotate: [0, 25, 0] }}
          transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }} />
      ))}
      <div className="hero__text">
        <motion.p className="eyebrow" variants={fadeUp} initial="hidden" animate="show">Specialty coffee · Est. 2026</motion.p>
        <h1>
          {words.map((w, i) => (
            <span className="word" key={w}>
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.12 }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="lead" variants={fadeUp} initial="hidden" animate="show" custom={6}>
          Small-batch beans from Indian estates and the world's best farms, roasted every Tuesday and brewed with care.
        </motion.p>
        <motion.div className="cta" variants={fadeUp} initial="hidden" animate="show" custom={7}>
          <a href="#menu" className="btn btn--gold">Explore the menu</a>
          <a href="#visit" className="btn btn--ghost">Find us</a>
        </motion.div>
      </div>
      <motion.div className="hero__cup" style={{ y, rotate: rot }}
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease, delay: 0.3 }}>
        <div className="hero__ring" />
        <Cup liquid="#b5733e" foam="#f6e7d2" size={380} />
      </motion.div>
      <motion.div className="scroll-hint" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>scroll</motion.div>
    </section>
  )
}

function Marquee() {
  const items = ['Chikmagalur', 'Coorg', 'Yirgacheffe', 'Huila', 'Araku Valley', 'Sidamo', 'Baba Budangiri']
  return (
    <div className="marquee">
      <motion.div className="marquee__track" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}>
        {[...items, ...items].map((t, i) => <span key={i}>{t} <i>✦</i></span>)}
      </motion.div>
    </div>
  )
}

function Menu({ onAdd }) {
  const [cat, setCat] = useState(categories[0])
  const [active, setActive] = useState(null)
  const items = menu.filter(m => m.cat === cat)
  return (
    <section id="menu" className="section">
      <motion.div className="section__head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <p className="eyebrow">The menu</p>
        <h2>Crafted cup by cup</h2>
      </motion.div>
      <div className="tabs" role="tablist">
        {categories.map(c => (
          <button key={c} role="tab" aria-selected={c === cat} className={c === cat ? 'tab tab--on' : 'tab'} onClick={() => setCat(c)}>
            {c === cat && <motion.span layoutId="pill" className="tab__pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="tab__label">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">
          {items.map((m, i) => (
            <motion.button layout key={m.id} className="card" onClick={() => setActive(m)}
              initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.45, ease, delay: i * 0.05 }}
              whileHover={{ y: -8 }}>
              {m.tag && <span className="card__tag">{m.tag}</span>}
              <motion.div layoutId={`cup-${m.id}`} className="card__art"><Cup {...m} size={120} steam={false} /></motion.div>
              <h3>{m.name}</h3>
              <p>{m.note}</p>
              <div className="card__foot"><strong>₹{m.price}</strong><span>View →</span></div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{active && <Detail item={active} onClose={() => setActive(null)} onAdd={onAdd} />}</AnimatePresence>
    </section>
  )
}

function Detail({ item, onClose, onAdd }) {
  const sizes = item.bake ? [['Single', 0], ['Box of 4', item.price * 3]] : [['Small', 0], ['Regular', 40], ['Large', 80]]
  const [size, setSize] = useState(0)
  const [added, setAdded] = useState(false)
  const price = item.price + sizes[size][1]
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <motion.div className="overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true"
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.45, ease }}>
        <button className="modal__x" onClick={onClose} aria-label="Close">×</button>
        <motion.div layoutId={`cup-${item.id}`} className="modal__art"><Cup {...item} size={200} steam={item.cat !== 'Cold'} /></motion.div>
        <div>
          <p className="eyebrow">{item.cat}</p>
          <h3>{item.name}</h3>
          <p className="muted">{item.note}</p>
          <div className="sizes">
            {sizes.map(([s], i) => (
              <button key={s} className={i === size ? 'size size--on' : 'size'} onClick={() => setSize(i)}>{s}</button>
            ))}
          </div>
          <div className="modal__foot">
            <motion.strong key={price} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>₹{price}</motion.strong>
            <motion.button className="btn btn--gold" whileTap={{ scale: 0.94 }}
              onClick={() => { onAdd(); setAdded(true); setTimeout(onClose, 700) }}>
              {added ? 'Added ✓' : 'Add to order'}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function TiltCard({ s, i }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 18 })
  return (
    <motion.article className="sig" style={{ rotateX: rx, rotateY: ry }}
      variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} custom={i}
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>
      <div className="sig__art" style={{ transform: 'translateZ(40px)' }}><Cup liquid={s.liquid} foam={s.foam} size={170} /></div>
      <h3>{s.name}</h3>
      <p>{s.desc}</p>
      <strong>₹{s.price}</strong>
    </motion.article>
  )
}

function Signature() {
  return (
    <section id="signature" className="section section--dark">
      <motion.div className="section__head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <p className="eyebrow">House signatures</p>
        <h2>Only at Ember &amp; Bean</h2>
      </motion.div>
      <div className="sigs">{signature.map((s, i) => <TiltCard key={s.name} s={s} i={i} />)}</div>
    </section>
  )
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: n => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v.toLocaleString('en-IN')}{suffix}</span>
}

function Story() {
  const [r, setR] = useState(0)
  useEffect(() => { const t = setInterval(() => setR(x => (x + 1) % reviews.length), 5000); return () => clearInterval(t) }, [])
  return (
    <section id="story" className="section story">
      <motion.div className="story__text" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <p className="eyebrow">Our story</p>
        <h2>From estate to espresso in under three weeks</h2>
        <p className="muted">We buy directly from growers in Karnataka and pay above fair-trade prices. Every bag is roasted in our own drum roaster, rested for seven days and brewed by baristas who taste every batch.</p>
        <div className="stats">
          <div><b><Counter to={12} /></b><span>partner estates</span></div>
          <div><b><Counter to={48000} suffix="+" /></b><span>cups poured</span></div>
          <div><b><Counter to={7} /></b><span>day rest per roast</span></div>
        </div>
      </motion.div>
      <div className="quotes">
        <AnimatePresence mode="wait">
          <motion.blockquote key={r} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.5, ease }}>
            <p>“{reviews[r].q}”</p>
            <footer>{reviews[r].who} · <span>{reviews[r].where}</span></footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="dots">{reviews.map((_, i) => <button key={i} aria-label={`Review ${i + 1}`} className={i === r ? 'dot dot--on' : 'dot'} onClick={() => setR(i)} />)}</div>
      </div>
    </section>
  )
}

function Visit() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')
  const submit = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (!f.get('name') || !/^\S+@\S+\.\S+$/.test(f.get('email') || '')) { setErr('Please add your name and a valid email.'); return }
    setErr(''); setSent(true)
  }
  return (
    <section id="visit" className="section visit">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <p className="eyebrow">Visit us</p>
        <h2>Pull up a chair</h2>
        <ul className="info">
          <li><b>Address</b>12 Galleria Lane, Sector 28, Gurugram</li>
          <li><b>Hours</b>Mon–Fri 7:30–22:00 · Sat–Sun 8:00–23:00</li>
          <li><b>Call</b>+91 98XXX XXXXX</li>
        </ul>
      </motion.div>
      <motion.form className="form" onSubmit={submit} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={2}>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" className="ok" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <span>☕</span><h3>Thanks! We'll get back within a day.</h3>
            </motion.div>
          ) : (
            <motion.div key="f" exit={{ opacity: 0 }}>
              <h3>Book a table or ask us anything</h3>
              <input name="name" placeholder="Your name" />
              <input name="email" placeholder="Email" />
              <textarea name="msg" rows="4" placeholder="Message" />
              {err && <p className="err">{err}</p>}
              <motion.button className="btn btn--gold" whileTap={{ scale: 0.95 }}>Send</motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </section>
  )
}

export default function App() {
  const [count, setCount] = useState(0)
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <Nav count={count} />
      <Hero />
      <Marquee />
      <Menu onAdd={() => setCount(c => c + 1)} />
      <Signature />
      <Story />
      <Visit />
      <footer className="foot">© 2026 Ember &amp; Bean · Demo site built with React + Framer Motion</footer>
    </>
  )
}
