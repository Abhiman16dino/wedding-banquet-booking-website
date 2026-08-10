import { useState, useEffect, useCallback, type CSSProperties } from 'react'

/* ─── palette ─────────────────────────────────────────────────────────────── */
const G = '#c9a96e'       // gold
const GL = '#e8d5a8'      // gold light
const D = '#070707'       // deep black
const D2 = '#0d0d0d'      // card black
const C = '#f0ece4'       // cream
const CD = '#8a8070'      // cream dim
const VIDEO_PATH = `${import.meta.env.BASE_URL}videos/`

/* ─── data ────────────────────────────────────────────────────────────────── */
const SPACES = [
  {
    name: 'The Grand Entrance',
    capacity: 'A warm welcome awaits',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiMeOoeouqYttTj_jRXjcAkSzp_UUnGbXtmvHNjZkWKg&s=10',
    desc: 'A beautifully dressed entrance to set the tone for your celebration.',
  },
  {
    name: 'The Celebration Hall',
    capacity: 'Designed for grand occasions',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzs78aBCJ3elwBfxyt0kt_cLiDCr883GBRB0QyG_Qu5A&s=10',
    desc: 'A refined indoor setting for weddings, receptions, and family celebrations.',
  },
  {
    name: 'The Evening Facade',
    capacity: 'Celebrations that shine',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTONt3Gq2b3bHme_8Js-019S6xBvfYK358C2sAaBbasyQ&s=10',
    desc: 'The Lokenath Banquet frontage illuminated for memorable evenings.',
  },
  {
    name: 'The Floral Setting',
    capacity: 'Styled for your special day',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgTsjS-MqHwRyyAG4pM1VmidwZT5D_kV9mauJgYucTg&s=10',
    desc: 'A picture-perfect backdrop for ceremonies, photos, and cherished memories.',
  },
]

const PROMOS = [
  {
    tag: 'Early Bird',
    title: 'Early Bloom Package',
    sub: 'Book 9+ months ahead',
    offer: '25% OFF',
    perks: ['Complimentary floral centrepieces', 'Champagne welcome reception', 'Dedicated wedding planner'],
    valid: 'Valid through December 2025',
  },
  {
    tag: 'Most Popular',
    title: 'Royal Weekend',
    sub: 'Saturday & Sunday bookings',
    offer: 'Free Upgrade',
    perks: ['One-tier venue upgrade', 'Live string quartet (2 hrs)', 'Custom monogrammed menus'],
    valid: 'Select 2025 dates only',
  },
  {
    tag: 'Intimate',
    title: 'Petit Château',
    sub: 'Guest list under 100',
    offer: '₹50,000 OFF',
    perks: ["Private chef's table", 'Curated wine pairing dinner', 'Complimentary bridal suite'],
    valid: 'All 2025 dates',
  },
]

const TESTIMONIALS = [
  {
    couple: 'Arjun & Priya Mehta',
    date: 'March 2025',
    venue: 'The Grand Ballroom',
    quote:
      "Every detail was a poem. Lokenath Banquet didn't merely host our wedding — they authored it. Memories borrowed from a dream.",
  },
  {
    couple: 'Sebastian & Camille Laurent',
    date: 'January 2025',
    venue: 'The Versailles Suite',
    quote:
      "We've attended weddings at the finest venues in Europe. Nothing compared to the intimacy and precision Lokenath Banquet created for our eighty guests.",
  },
  {
    couple: 'Rohan & Aisha Kapoor',
    date: 'November 2024',
    venue: 'The Mezzanine Loft',
    quote:
      'The chandelier light at golden hour made every photograph look like a painting. Our guests still speak of it months later.',
  },
]

/* ─── shared styles ───────────────────────────────────────────────────────── */
const inp: CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.03)',
  border: `1px solid ${G}38`,
  color: C,
  padding: '0.75rem 1rem',
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  fontFamily: "'Jost', sans-serif",
  boxSizing: 'border-box',
}
const lbl: CSSProperties = {
  fontSize: '0.58rem',
  letterSpacing: '0.22em',
  color: G,
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: '0.4rem',
}
const outlineBtn: CSSProperties = {
  background: 'transparent',
  border: `1px solid ${G}`,
  color: G,
  fontSize: '0.68rem',
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  cursor: 'pointer',
  transition: 'all 0.3s',
  fontFamily: "'Jost', sans-serif",
  fontWeight: 500,
  padding: '0.9rem 2rem',
}

function focus(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderColor = G
}
function blur(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderColor = `${G}38`
}

/* ─── local video background ──────────────────────────────────────────────── */
// Place your .mp4 files in public/videos/ — see public/videos/README.txt
function VideoBg({ src, fallbackImg }: { src: string; fallbackImg: string }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: D }}>
      <video
        key={src}
        autoPlay
        muted
        loop
        playsInline
        poster={fallbackImg}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          minWidth: '100%',
          minHeight: '100%',
          width: 'auto',
          height: 'auto',
          objectFit: 'cover',
        }}
      >
        <source src={src} type="video/mp4" />
        {/* Falls back to poster image if video file is missing */}
      </video>
    </div>
  )
}

/* ─── gold divider ────────────────────────────────────────────────────────── */
function Div() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.6rem 0' }}>
      <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right,transparent,${G}45)` }} />
      <div style={{ width: '5px', height: '5px', background: G, transform: 'rotate(45deg)' }} />
      <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left,transparent,${G}45)` }} />
    </div>
  )
}

/* ─── corner marks ────────────────────────────────────────────────────────── */
function Corners({ size = 18, inset = 10 }: { size?: number; inset?: number }) {
  const s: CSSProperties = { position: 'absolute', width: size, height: size }
  return (
    <>
      <div style={{ ...s, top: inset, left: inset, borderTop: `1px solid ${G}`, borderLeft: `1px solid ${G}` }} />
      <div style={{ ...s, top: inset, right: inset, borderTop: `1px solid ${G}`, borderRight: `1px solid ${G}` }} />
      <div style={{ ...s, bottom: inset, left: inset, borderBottom: `1px solid ${G}`, borderLeft: `1px solid ${G}` }} />
      <div style={{ ...s, bottom: inset, right: inset, borderBottom: `1px solid ${G}`, borderRight: `1px solid ${G}` }} />
    </>
  )
}

/* ─── image section with parallax overlay ────────────────────────────────── */
function CinematicSection({
  videoSrc,
  fallbackImg,
  height = '70vh',
  overlay = 0.6,
  children,
  id,
}: {
  videoSrc: string
  fallbackImg: string
  height?: string
  overlay?: number
  children: React.ReactNode
  id?: string
}) {
  return (
    <section
      id={id}
      style={{
        position: 'relative',
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: D,
      }}
    >
      <VideoBg src={videoSrc} fallbackImg={fallbackImg} />
      <div style={{ position: 'absolute', inset: 0, background: `rgba(7,7,7,${overlay})` }} />
      <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>{children}</div>
    </section>
  )
}

/* ─── enquiry popup ────────────────────────────────────────────────────────── */
type F = { name: string; email: string; phone: string; date: string; guests: string }
const emptyF = (): F => ({ name: '', email: '', phone: '', date: '', guests: '' })

function EnquiryPopup({ onClose }: { onClose: () => void }) {
  const [f, setF] = useState(emptyF())
  const [done, setDone] = useState(false)

  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF(p => ({ ...p, [k]: e.target.value }))

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.9)',
        backdropFilter: 'blur(14px)',
        padding: '1rem',
        animation: 'popIn 0.4s ease',
      }}
    >
      <div
        style={{
          background: D2,
          border: `1px solid ${G}30`,
          width: '100%',
          maxWidth: '540px',
          padding: 'clamp(2rem,5vw,3.5rem)',
          position: 'relative',
          maxHeight: '92vh',
          overflowY: 'auto',
        }}
      >
        <Corners />

        {/* close */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'none',
            border: `1px solid ${G}28`,
            color: CD,
            cursor: 'pointer',
            width: '30px',
            height: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.7rem',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = G
            e.currentTarget.style.color = D
            e.currentTarget.style.borderColor = G
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'none'
            e.currentTarget.style.color = CD
            e.currentTarget.style.borderColor = `${G}28`
          }}
        >
          ✕
        </button>

        {!done ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <p style={{ fontSize: '0.58rem', letterSpacing: '0.35em', color: G, textTransform: 'uppercase', margin: '0 0 0.7rem' }}>
                Begin Your Journey
              </p>
              <h2
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 'clamp(1.4rem,3vw,2rem)',
                  fontWeight: 300,
                  color: C,
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Reserve Your Celebration
              </h2>
              <Div />
              <p style={{ fontSize: '0.82rem', color: CD, lineHeight: 1.75, margin: 0 }}>
                Share a few details and our planners will reach out within 24 hours.
              </p>
            </div>

            <form
              onSubmit={e => { e.preventDefault(); setDone(true) }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={lbl}>Full Name</label>
                  <input required placeholder="Your name" style={inp} value={f.name} onChange={set('name')} onFocus={focus} onBlur={blur} />
                </div>
                <div>
                  <label style={lbl}>Phone</label>
                  <input placeholder="+91 00000 00000" style={inp} value={f.phone} onChange={set('phone')} onFocus={focus} onBlur={blur} />
                </div>
              </div>

              <div>
                <label style={lbl}>Email Address</label>
                <input required type="email" placeholder="your@email.com" style={inp} value={f.email} onChange={set('email')} onFocus={focus} onBlur={blur} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={lbl}>Wedding Date</label>
                  <input type="date" style={{ ...inp, colorScheme: 'dark' as 'dark' }} value={f.date} onChange={set('date')} onFocus={focus} onBlur={blur} />
                </div>
                <div>
                  <label style={lbl}>Guest Count</label>
                  <select style={{ ...inp, appearance: 'none' as const }} value={f.guests} onChange={set('guests')} onFocus={focus} onBlur={blur}>
                    <option value="">Select range</option>
                    <option>50 – 100</option>
                    <option>100 – 200</option>
                    <option>200 – 350</option>
                    <option>350+</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                style={{ ...outlineBtn, width: '100%', marginTop: '0.5rem' }}
                onMouseEnter={e => { e.currentTarget.style.background = G; e.currentTarget.style.color = D }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = G }}
              >
                Send Enquiry
              </button>
            </form>

            <p style={{ textAlign: 'center', fontSize: '0.72rem', color: CD, marginTop: '1.25rem' }}>
              Prefer to call? <span style={{ color: G }}>+91 98765 43210</span>
            </p>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: '3.5rem', color: G, marginBottom: '1.5rem' }}>✦</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.75rem', fontWeight: 300, color: C, marginBottom: '1rem' }}>
              Thank you, {f.name.split(' ')[0] || 'Dear Guest'}
            </h2>
            <p style={{ color: CD, lineHeight: 1.85, fontSize: '0.88rem' }}>
              Your enquiry has been received. A dedicated wedding planner will reach out within 24 hours to begin shaping your perfect day.
            </p>
            <button
              onClick={onClose}
              style={{ ...outlineBtn, marginTop: '2rem' }}
              onMouseEnter={e => { e.currentTarget.style.background = G; e.currentTarget.style.color = D }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = G }}
            >
              Explore Lokenath Banquet
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── app ──────────────────────────────────────────────────────────────────── */
type FF = F & { venue: string; message: string }
const emptyFF = (): FF => ({ name: '', email: '', phone: '', date: '', guests: '', venue: '', message: '' })

export default function App() {
  const [popup, setPopup] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoverSpace, setHoverSpace] = useState<number | null>(null)
  const [ff, setFF] = useState(emptyFF())
  const [ffDone, setFFDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setPopup(true), 3500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const ffSet = useCallback(
    (k: keyof FF) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setFF(p => ({ ...p, [k]: e.target.value })),
    [],
  )

  return (
    <div style={{ background: D, color: C, fontFamily: "'Jost', sans-serif", overflowX: 'hidden' }}>
      {popup && <EnquiryPopup onClose={() => setPopup(false)} />}
      {/* ══ NAV ══════════════════════════════════════════════════════════════ */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '1.25rem clamp(1.5rem,5vw,4rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'all 0.4s',
          background: scrolled ? 'rgba(7,7,7,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? `1px solid ${G}15` : 'none',
        }}
      >
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: '1.55rem', fontWeight: 300, color: G, letterSpacing: '0.04em' }}>
          Lokenath Banquet
        </div>
        <div className="nav-links" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {[['Our Spaces', '#spaces'], ['Experience', '#experience'], ['Promotions', '#promotions'], ['Contact', '#contact']].map(([l, h]) => (
            <a
              key={l}
              href={h}
              style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: CD, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = G)}
              onMouseLeave={e => (e.currentTarget.style.color = CD)}
            >
              {l}
            </a>
          ))}
          <button
            onClick={() => setPopup(true)}
            style={{ ...outlineBtn, padding: '0.5rem 1.3rem', fontSize: '0.6rem' }}
            onMouseEnter={e => { e.currentTarget.style.background = G; e.currentTarget.style.color = D }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = G }}
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* ══ HERO ═════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          background: D,
        }}
      >
        <VideoBg
          src={`${VIDEO_PATH}hero.mp4`}
          fallbackImg="https://images.unsplash.com/photo-1780593116478-c46838f86523?w=1920&h=1080&fit=crop&auto=format"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(7,7,7,0.45) 0%, rgba(7,7,7,0.22) 45%, rgba(7,7,7,0.78) 100%)' }} />

        {/* hero text */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            padding: '0 clamp(1.5rem,5vw,4rem)',
            maxWidth: '920px',
            animation: 'heroIn 1.4s ease both',
          }}
        >
          <p style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: G, textTransform: 'uppercase', marginBottom: '2rem' }}>
            Lokenath Banquet
          </p>

          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(2.8rem,8.5vw,7rem)',
              fontWeight: 300,
              lineHeight: 1.04,
              color: C,
              margin: '0 0 1.75rem',
              letterSpacing: '-0.01em',
            }}
          >
            Where Love<br />
            <em style={{ fontStyle: 'italic', color: GL }}>Becomes Legacy</em>
          </h1>

          <p
            style={{
              display: 'inline-block',
              fontSize: 'clamp(0.82rem,1.4vw,0.95rem)',
              color: C,
              letterSpacing: '0.12em',
              marginBottom: '3rem',
              padding: '0.55rem 0.85rem',
              lineHeight: 1.85,
              background: 'rgba(7,7,7,0.58)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
              textShadow: '0 1px 8px rgba(0,0,0,0.9)',
            }}
          >
            Bespoke wedding banquets crafted for the extraordinary
          </p>

          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setPopup(true)}
              style={{
                padding: '1rem 2.5rem',
                background: G,
                border: 'none',
                color: D,
                fontSize: '0.65rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                transition: 'background 0.3s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = GL)}
              onMouseLeave={e => (e.currentTarget.style.background = G)}
            >
              Book Your Date
            </button>
            <a
              href="#spaces"
              style={{
                ...outlineBtn,
                borderColor: `${C}40`,
                color: C,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = G; e.currentTarget.style.color = G }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = `${C}40`; e.currentTarget.style.color = C }}
            >
              Explore Spaces
            </a>
          </div>
        </div>

        {/* scroll line */}
        <div
          style={{
            position: 'absolute',
            bottom: '2.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.6rem',
            fontSize: '0.52rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: CD,
          }}
        >
          <span>Scroll</span>
          <div style={{ width: '1px', height: '44px', background: `linear-gradient(to bottom,${G},transparent)` }} />
        </div>
      </section>

      {/* ══ INTRO ════════════════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem,12vw,9rem) clamp(1.5rem,8vw,8rem)' }}>
        <div className="intro-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(3rem,8vw,7rem)', alignItems: 'center' }}>
          <blockquote
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(1.5rem,2.8vw,2.5rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.35,
              color: C,
              margin: 0,
              paddingLeft: '2rem',
              borderLeft: `2px solid ${G}`,
            }}
          >
            "Every celebration deserves a stage as extraordinary as the love it honours."
          </blockquote>

          <div>
            <p style={{ fontSize: '0.58rem', letterSpacing: '0.28em', color: G, textTransform: 'uppercase', marginBottom: '1.2rem' }}>About Lokenath Banquet</p>
            <p style={{ fontSize: '0.93rem', lineHeight: 2, color: CD, marginBottom: '2.5rem' }}>
              For over fifteen years, Lokenath Banquet has been the venue of choice for those who refuse to settle for ordinary. Our spaces don't merely host weddings — they transform them into immersive experiences layered with light, texture, and intention.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2rem', borderTop: `1px solid ${G}20`, paddingTop: '2rem' }}>
              {[['500+', 'Celebrations'], ['15', 'Years'], ['4', 'Venues']].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 300, color: G, lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: '0.58rem', letterSpacing: '0.15em', color: CD, textTransform: 'uppercase', marginTop: '0.5rem' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ EXPLORE OUR SPACES ═══════════════════════════════════════════════ */}
      <section id="spaces" style={{ paddingBottom: 'clamp(5rem,10vw,8rem)' }}>
        <div style={{ padding: '0 clamp(1.5rem,6vw,6rem)', marginBottom: '3rem' }}>
          <p style={{ fontSize: '0.58rem', letterSpacing: '0.28em', color: G, textTransform: 'uppercase', marginBottom: '0.85rem' }}>Lokenath Banquet</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 300, color: C, margin: 0 }}>
            Explore Our Spaces
          </h2>
        </div>

        <div className="spaces-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
          {SPACES.map((s, i) => (
            <div
              key={s.name}
              style={{ position: 'relative', height: '72vh', overflow: 'hidden', cursor: 'pointer', background: D }}
              onMouseEnter={() => setHoverSpace(i)}
              onMouseLeave={() => setHoverSpace(null)}
            >
              <img
                src={s.img}
                alt={s.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.8s ease',
                  transform: hoverSpace === i ? 'scale(1.08)' : 'scale(1)',
                  filter: 'brightness(0.5)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: hoverSpace === i
                    ? 'linear-gradient(to top,rgba(7,7,7,0.95) 0%,rgba(7,7,7,0.1) 55%,transparent 100%)'
                    : 'linear-gradient(to top,rgba(7,7,7,0.78) 0%,transparent 65%)',
                  transition: 'background 0.5s',
                }}
              />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem 1.5rem' }}>
                <p style={{ fontSize: '0.52rem', letterSpacing: '0.22em', color: G, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{s.capacity}</p>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.15rem', fontWeight: 300, color: C, margin: '0 0 0.6rem' }}>{s.name}</h3>
                <p
                  style={{
                    fontSize: '0.78rem',
                    color: CD,
                    lineHeight: 1.6,
                    margin: 0,
                    maxHeight: hoverSpace === i ? '5rem' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.55s ease',
                  }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ CINEMATIC EXPERIENCE ═════════════════════════════════════════════ */}
      <CinematicSection
        id="experience"
        videoSrc={`${VIDEO_PATH}experience.mp4`}
        fallbackImg="https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?w=1920&h=1080&fit=crop&auto=format"
        height="clamp(50vh,70vh,80vh)"
        overlay={0.55}
      >
        <div style={{ textAlign: 'center', padding: '0 clamp(1.5rem,5vw,4rem)', maxWidth: '700px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.58rem', letterSpacing: '0.32em', color: G, textTransform: 'uppercase', marginBottom: '1.5rem' }}>The Experience</p>
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(1.8rem,5vw,3.8rem)',
              fontWeight: 300,
              color: C,
              margin: '0 0 1.5rem',
              lineHeight: 1.15,
            }}
          >
            Every detail,{' '}
            <em style={{ fontStyle: 'italic', color: GL }}>perfected</em>
          </h2>
          <p
            style={{
              display: 'inline-block',
              fontSize: '0.9rem',
              color: C,
              lineHeight: 1.9,
              padding: '0.7rem 1rem',
              background: 'rgba(7,7,7,0.58)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
              textShadow: '0 1px 8px rgba(0,0,0,0.9)',
            }}
          >
            From the first floral arrangement to the last dance, our team orchestrates every element with the discipline of craftspeople and the soul of artists.
          </p>
        </div>
      </CinematicSection>

      {/* ══ PROMOTIONS ═══════════════════════════════════════════════════════ */}
      <section id="promotions" style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,6vw,6rem)' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ fontSize: '0.58rem', letterSpacing: '0.28em', color: G, textTransform: 'uppercase', marginBottom: '0.9rem' }}>Current Offers</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 300, color: C, margin: 0 }}>
            Exceptional Value,{' '}
            <em style={{ fontStyle: 'italic', color: GL }}>Extraordinary Memories</em>
          </h2>
        </div>

        <div className="promo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {PROMOS.map((p, i) => (
            <div
              key={p.title}
              style={{
                position: 'relative',
                background: 'rgba(255,255,255,0.018)',
                border: `1px solid ${G}25`,
                padding: '2.5rem 2rem',
                transition: 'all 0.35s',
                /* stagger the animation via inline delay */
                animation: `slideUp 0.7s ease ${i * 0.12}s both`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${G}75`
                e.currentTarget.style.background = 'rgba(201,169,110,0.05)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = `${G}25`
                e.currentTarget.style.background = 'rgba(255,255,255,0.018)'
              }}
            >
              {/* top-left accent */}
              <div style={{ position: 'absolute', top: -1, left: -1, width: '32px', height: '32px', borderTop: `2px solid ${G}`, borderLeft: `2px solid ${G}` }} />

              <span
                style={{
                  display: 'inline-block',
                  fontSize: '0.52rem',
                  letterSpacing: '0.2em',
                  color: D,
                  background: G,
                  padding: '0.26rem 0.75rem',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: '1.75rem',
                }}
              >
                {p.tag}
              </span>

              <div
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 'clamp(1.8rem,3.5vw,2.8rem)',
                  fontWeight: 300,
                  color: G,
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                {p.offer}
              </div>

              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.3rem', fontWeight: 400, color: C, margin: '0 0 0.3rem' }}>
                {p.title}
              </h3>
              <p style={{ fontSize: '0.76rem', color: CD, margin: '0 0 1.75rem' }}>{p.sub}</p>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.75rem' }}>
                {p.perks.map(pk => (
                  <li
                    key={pk}
                    style={{
                      fontSize: '0.8rem',
                      color: CD,
                      padding: '0.5rem 0',
                      borderBottom: `1px solid ${G}10`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.7rem',
                    }}
                  >
                    <span style={{ color: G, fontSize: '0.5rem', flexShrink: 0 }}>✦</span>
                    {pk}
                  </li>
                ))}
              </ul>

              <p style={{ fontSize: '0.58rem', color: `${G}75`, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>{p.valid}</p>

              <button
                onClick={() => setPopup(true)}
                style={{ ...outlineBtn, padding: '0.7rem 1.5rem', fontSize: '0.58rem', width: '100%' }}
                onMouseEnter={e => { e.currentTarget.style.background = G; e.currentTarget.style.color = D }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = G }}
              >
                Claim This Offer
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ══ QUOTE BANNER ═════════════════════════════════════════════════════ */}
      <CinematicSection
        videoSrc={`${VIDEO_PATH}quote.mp4`}
        fallbackImg="https://images.unsplash.com/photo-1763553113332-800519753e40?w=1920&h=900&fit=crop&auto=format"
        height="clamp(42vh,55vh,65vh)"
        overlay={0.65}
      >
        <div style={{ textAlign: 'center', padding: '0 clamp(1.5rem,8vw,8rem)', maxWidth: '800px', margin: '0 auto' }}>
          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(1.4rem,3.5vw,2.8rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: C,
              lineHeight: 1.4,
              marginBottom: '2rem',
            }}
          >
            "The finest day of your life deserves the finest stage."
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
            <div style={{ width: '36px', height: '1px', background: G }} />
            <span style={{ fontSize: '0.58rem', letterSpacing: '0.28em', color: G, textTransform: 'uppercase' }}>Lokenath Banquet</span>
            <div style={{ width: '36px', height: '1px', background: G }} />
          </div>
        </div>
      </CinematicSection>

      {/* ══ TESTIMONIALS ═════════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,6vw,6rem)' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ fontSize: '0.58rem', letterSpacing: '0.28em', color: G, textTransform: 'uppercase', marginBottom: '0.9rem' }}>Voices of Love</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, color: C, margin: 0 }}>
            Stories That Stay
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '3rem' }}>
          {TESTIMONIALS.map(t => (
            <div key={t.couple} style={{ borderTop: `1px solid ${G}28`, paddingTop: '2rem' }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: '4rem', color: G, lineHeight: 0.7, marginBottom: '1.5rem', opacity: 0.3 }}>"</div>
              <p style={{ fontSize: '0.88rem', color: CD, lineHeight: 1.9, fontStyle: 'italic', marginBottom: '2rem' }}>{t.quote}</p>
              <div style={{ fontSize: '0.86rem', color: C, fontWeight: 500 }}>{t.couple}</div>
              <div style={{ fontSize: '0.62rem', color: G, letterSpacing: '0.1em', marginTop: '0.3rem' }}>
                {t.venue} · {t.date}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ PERMANENT ENQUIRY ════════════════════════════════════════════════ */}
      <section
        id="contact"
        style={{
          background: `linear-gradient(160deg, rgba(201,169,110,0.05) 0%, rgba(7,7,7,0) 60%)`,
          borderTop: `1px solid ${G}15`,
          padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,6vw,6rem)',
        }}
      >
        {!ffDone ? (
          <div className="footer-form-grid" style={{ maxWidth: '980px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(3rem,8vw,7rem)', alignItems: 'start' }}>
            {/* left */}
            <div>
              <p style={{ fontSize: '0.58rem', letterSpacing: '0.28em', color: G, textTransform: 'uppercase', marginBottom: '1.2rem' }}>Book Your Celebration</p>
              <h2
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 'clamp(2rem,4vw,3rem)',
                  fontWeight: 300,
                  color: C,
                  margin: '0 0 0.25rem',
                  lineHeight: 1.2,
                }}
              >
                Begin the<br />
                <em style={{ fontStyle: 'italic', color: GL }}>Conversation</em>
              </h2>
              <Div />
              <p style={{ fontSize: '0.86rem', color: CD, lineHeight: 1.95, marginBottom: '2.5rem' }}>
                Every extraordinary wedding begins with a single conversation. Tell us about your vision and we will shape a celebration as unique as your story.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  ['Phone', '+91 98765 43210'],
                  ['Email', 'hello@elyseevenues.com'],
                  ['Address', 'Grand Promenade, Bandra West, Mumbai 400 050'],
                ].map(([label, val]) => (
                  <div key={label}>
                    <p style={{ fontSize: '0.52rem', letterSpacing: '0.22em', color: G, textTransform: 'uppercase', margin: '0 0 0.25rem' }}>{label}</p>
                    <p style={{ fontSize: '0.84rem', color: CD, margin: 0 }}>{val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* right — form */}
            <form
              onSubmit={e => { e.preventDefault(); setFFDone(true) }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
            >
              {([
                ['name', 'Full Name', 'Your name', 'text', true],
                ['email', 'Email Address', 'your@email.com', 'email', true],
                ['phone', 'Phone Number', '+91 00000 00000', 'tel', false],
              ] as const).map(([k, label, ph, type, req]) => (
                <div key={k}>
                  <label style={lbl}>{label}</label>
                  <input
                    required={req}
                    type={type}
                    placeholder={ph}
                    style={inp}
                    value={ff[k]}
                    onChange={ffSet(k)}
                    onFocus={focus}
                    onBlur={blur}
                  />
                </div>
              ))}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={lbl}>Preferred Date</label>
                  <input type="date" style={{ ...inp, colorScheme: 'dark' as 'dark' }} value={ff.date} onChange={ffSet('date')} onFocus={focus} onBlur={blur} />
                </div>
                <div>
                  <label style={lbl}>Guest Count</label>
                  <select style={{ ...inp, appearance: 'none' as const }} value={ff.guests} onChange={ffSet('guests')} onFocus={focus} onBlur={blur}>
                    <option value="">Select range</option>
                    <option>50 – 100</option>
                    <option>100 – 200</option>
                    <option>200 – 350</option>
                    <option>350+</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={lbl}>Preferred Venue</label>
                <select style={{ ...inp, appearance: 'none' as const }} value={ff.venue} onChange={ffSet('venue')} onFocus={focus} onBlur={blur}>
                  <option value="">Any venue</option>
                  {SPACES.map(s => <option key={s.name}>{s.name}</option>)}
                </select>
              </div>

              <div>
                <label style={lbl}>Your Vision</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your dream celebration..."
                  style={{ ...inp, resize: 'none' as const }}
                  value={ff.message}
                  onChange={ffSet('message')}
                  onFocus={focus}
                  onBlur={blur}
                />
              </div>

              <button
                type="submit"
                style={{ ...outlineBtn, width: '100%', marginTop: '0.5rem' }}
                onMouseEnter={e => { e.currentTarget.style.background = G; e.currentTarget.style.color = D }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = G }}
              >
                Send Your Enquiry
              </button>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: '4rem', color: G, marginBottom: '1.5rem' }}>✦</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 300, color: C, marginBottom: '1.25rem' }}>
              Your story begins here.
            </h2>
            <p style={{ color: CD, maxWidth: '480px', margin: '0 auto', lineHeight: 1.9, fontSize: '0.88rem' }}>
              Thank you for reaching out. A member of our team will contact you within 24 hours to begin shaping your perfect day.
            </p>
          </div>
        )}
      </section>

      {/* ══ FOOTER ═══════════════════════════════════════════════════════════ */}
      <footer
        className="footer-bar"
        style={{
          borderTop: `1px solid ${G}15`,
          padding: '2rem clamp(1.5rem,5vw,4rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: '1.3rem', color: G, fontWeight: 300 }}>Lokenath Banquet</div>
        <p style={{ fontSize: '0.62rem', color: CD, letterSpacing: '0.08em', margin: 0 }}>
          © 2025 Lokenath Banquet. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['Instagram', 'Facebook', 'Pinterest'].map(s => (
            <a
              key={s}
              href="#"
              style={{ fontSize: '0.58rem', letterSpacing: '0.15em', color: CD, textDecoration: 'none', textTransform: 'uppercase', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = G)}
              onMouseLeave={e => (e.currentTarget.style.color = CD)}
            >
              {s}
            </a>
          ))}
        </div>
      </footer>
    </div>
  )
}
