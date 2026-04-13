'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

// ============================================================
// DATA
// ============================================================
const DISHES = [
  {
    id: 1,
    name: 'Royal Thali',
    desc: 'A grand platter of India — dal, sabzi, roti, rice, pickle & dessert',
    price: '₹299',
    badge: 'Best Seller',
    img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Thali.jpeg',
  },
  {
    id: 2,
    name: 'Chole Chawal',
    desc: 'Slow-cooked spiced chickpeas over fluffy basmati rice',
    price: '₹179',
    badge: 'Fan Favourite',
    img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/chole.jpeg',
  },
  {
    id: 3,
    name: 'Rajma Chawal',
    desc: 'Velvety kidney beans in tomato masala with steamed rice',
    price: '₹169',
    badge: 'Comfort Food',
    img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/rajma.jpeg',
  },
  {
    id: 4,
    name: 'Kadi Chawal',
    desc: 'Tangy yogurt curry with crispy pakodas & aromatic rice',
    price: '₹159',
    badge: 'Classic',
    img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/kadi%20chawal',
  },
  {
    id: 5,
    name: 'Matar Paneer',
    desc: 'Cottage cheese & green peas in rich spiced gravy',
    price: '₹219',
    badge: 'Chef\'s Pick',
    img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Paneer.jpeg',
  },
  {
    id: 6,
    name: 'Butter Naan',
    desc: 'Pillowy tandoor-baked bread brushed with golden butter',
    price: '₹49',
    badge: 'Popular',
    img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/butter%20naan.jpeg',
  },
]

const MENU_CATEGORIES = ['All', 'Main Course', 'Rice Bowls', 'Combos', 'Breads']

const MENU_ITEMS = [
  { cat: 'Main Course', name: 'Palak Paneer', desc: 'Creamy spinach & cottage cheese', price: '₹209', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Palak%20Paneer' },
  { cat: 'Main Course', name: 'Chana Masala', desc: 'Bold chickpea curry', price: '₹189', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Chana%20Masala' },
  { cat: 'Main Course', name: 'Aloo Gobi', desc: 'Potato & cauliflower dry sabzi', price: '₹159', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Aloo%20Gobi' },
  { cat: 'Main Course', name: 'Dal Tadka', desc: 'Lentils tempered with cumin & ghee', price: '₹149', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Dal%20Tadka' },
  { cat: 'Rice Bowls', name: 'Veg Pulao', desc: 'Fragrant basmati with seasonal veggies', price: '₹169', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Veg%20Pulao' },
  { cat: 'Rice Bowls', name: 'Jeera Rice', desc: 'Cumin-tempered fluffy basmati', price: '₹129', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Jeera%20Rice' },
  { cat: 'Rice Bowls', name: 'Curd Rice', desc: 'Cooling South Indian style', price: '₹139', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Curd%20Rice' },
  { cat: 'Combos', name: 'Full Thali Combo', desc: 'All-in-one grand platter', price: '₹349', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Full%20Thali' },
  { cat: 'Combos', name: 'Chole + Naan Combo', desc: 'Classic Punjabi favourite', price: '₹229', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/chole%20naan.png' },
  { cat: 'Breads', name: 'Butter Naan', desc: 'Tandoor-baked, brushed with butter', price: '₹49', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/butter%20naan.jpeg' },
  { cat: 'Breads', name: 'Tandoori Roti', desc: 'Whole-wheat tandoor bread', price: '₹35', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Tandoori%20roti' },
  { cat: 'Breads', name: 'Aloo Paratha', desc: 'Stuffed with spiced potato filling', price: '₹89', img: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Aloo%20Paratha' },
]

const GALLERY_IMAGES = [
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Full%20Thali', label: 'indian thali', tall: true },
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Palak%20Paneer', label: 'Palak Paneer' },
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Aloo%20Gobi', label: 'Aloo Gobi', tall: true },
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Dal%20Tadka', label: 'Dal Tadka' },
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Veg%20Pulao', label: 'Veg Pulao', tall: true },
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Jeera%20Rice', label: 'Jeera Rice' },
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Curd%20Rice', label: 'Curd Rice', tall: true },
  { src: 'https://kytjsocuyir12h7s.public.blob.vercel-storage.com/Full%20Thali', label: 'Full Thali', tall: true },
]

const TESTIMONIALS = [
  {
    name: 'Aditi Verma',
    role: 'Foodie & Blogger, Lucknow',
    text: 'Arrey bhai, Flying Flavours ka Thali toh wakai jabardast hai! Ek baar khao aur phir ghar ka khana bhi bhool jaoge. Bilkul ghar jaisa swad — ekdum mast! 🙌',
    rating: 5,
    avatar: 'https://ui-avatars.com/api/?name=Aditi+Verma&background=7A0C0C&color=fff&bold=true&rounded=true&size=100',
  },
  {
    name: 'Rahul Gupta',
    role: 'Software Engineer, Pune',
    text: 'Honestly yaar, itna sahi Chole Chawal maine pehle kabhi nahi khaya. Badi maa ke haath jaisa swad — ek dum authentic Punjabi flavour. Paisa vasool, full recommend! ⭐',
    rating: 5,
    avatar: 'https://ui-avatars.com/api/?name=Rahul+Gupta&background=8B1A1A&color=fff&bold=true&rounded=true&size=100',
  },
  {
    name: 'Priya Nair',
    role: 'Content Creator, Chennai',
    text: 'Every Sunday = Flying Flavours day for me now! The Matar Paneer aur naan combo is literally ❤️‍🔥 Presentation bhi bahut sundar hai, aur staff bhi bahut friendly. Must visit!',
    rating: 5,
    avatar: 'https://ui-avatars.com/api/?name=Priya+Nair&background=C0392B&color=fff&bold=true&rounded=true&size=100',
  },
]

const SPICE_TAGS = ['Turmeric ✦', 'Cardamom ✦', 'Saffron ✦', 'Cumin ✦', 'Coriander ✦', 'Fenugreek ✦']

// ============================================================
// HOOKS
// ============================================================
function useScrollObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = ['Menu', 'About', 'Gallery', 'Testimonials', 'Contact']

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="nav-logo">
          <div className="nav-logo-icon">🍛</div>
          <span className="nav-logo-text">Flying Flavours</span>
        </a>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta">Reserve Table</a>
          </li>
        </ul>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
            {item}
          </a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)} style={{ color: 'var(--primary)', fontWeight: 700 }}>
          Reserve Table
        </a>
      </div>
    </>
  )
}

// Fixed particle data — static so SSR and client produce identical HTML
const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  size: [6.2, 8.0, 4.5, 9.1, 5.7, 7.3, 4.2, 8.8, 6.6, 5.1, 9.4, 7.8][i],
  left: [8, 18, 32, 47, 55, 63, 72, 81, 90, 24, 42, 70][i],
  duration: [14, 11, 18, 12, 16, 10, 19, 13, 15, 17, 11, 20][i],
  delay: [0, 3, 1, 6, 2, 8, 4, 1, 7, 5, 9, 3][i],
  color: i % 2 === 0 ? 'rgba(255,153,51,0.6)' : 'rgba(122,12,12,0.4)',
}))

// ============================================================
// HERO
// ============================================================
function Hero() {
  const particles = PARTICLES

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="hero-particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className="hero-particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.left}%`,
              background: p.color,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-badge">Authentic Indian Cuisine</div>

        <h1 className="hero-title">
          Experience the Taste
          <span>That Soars</span>
        </h1>

        <p className="hero-sub">
          Authentic Indian Flavours, Served with Love. Every dish tells a story of heritage, spice, and craftsmanship passed down through generations.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="btn-primary">
            🍽 Explore Menu
          </a>
          <a href="#contact" className="btn-outline">
            📅 Book a Table
          </a>
        </div>
      </div>

      <div className="hero-stats">
        {[
          { n: '50+', l: 'Dishes' },
          { n: '4.9★', l: 'Rating' },
          { n: '10K+', l: 'Happy Guests' },
        ].map((s) => (
          <div key={s.l} className="stat-card">
            <div className="stat-number">{s.n}</div>
            <div className="stat-label">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}

// ============================================================
// FEATURED DISHES
// ============================================================
function FeaturedDishes() {
  return (
    <section className="section dishes-section" id="dishes">
      <div className="section-inner">
        <div className="section-header">
          <div>
            <span className="section-label fade-up">Our Specialities</span>
            <h2 className="section-title fade-up fade-up-delay-1">
              Dishes That Tell a <em>Story</em>
            </h2>
            <p className="section-sub fade-up fade-up-delay-2">
              Handcrafted with love, patience, and the finest spices sourced from across the Indian subcontinent.
            </p>
          </div>
          <a href="#menu" className="btn-primary fade-up" style={{ whiteSpace: 'nowrap', textDecoration: 'none' }}>
            View Full Menu →
          </a>
        </div>

        <div className="dishes-grid">
          {DISHES.map((dish, i) => (
            <div key={dish.id} className="dish-card">
              <div className="dish-img-wrap">
                <img src={dish.img} alt={dish.name} loading="lazy" />
                <span className="dish-badge">{dish.badge}</span>
              </div>
              <div className="dish-info">
                <div className="dish-name">{dish.name}</div>
                <div className="dish-desc">{dish.desc}</div>
                <div className="dish-footer">
                  <span className="dish-price">{dish.price}</span>
                  <button className="dish-order-btn" aria-label={`Add ${dish.name} to order`}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// MENU
// ============================================================
function MenuSection() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.cat === active)

  return (
    <section className="section menu-section" id="menu">
      <div className="section-inner">
        <div style={{ marginBottom: 64 }}>
          <span className="section-label fade-up">Full Menu</span>
          <h2 className="section-title fade-up fade-up-delay-1">
            A Taste for Every <em>Craving</em>
          </h2>
          <p className="section-sub fade-up fade-up-delay-2">
            From comforting classics to regional specialties — discover the full breadth of Indian culinary tradition.
          </p>
        </div>

        <div className="menu-filters fade-up fade-up-delay-2">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filtered.map((item, i) => (
            <div key={`${item.name}-${i}`} className="menu-item">
              <img src={item.img} alt={item.name} className="menu-item-img" loading="lazy" />
              <div className="menu-item-info">
                <div className="menu-item-name">{item.name}</div>
                <div className="menu-item-desc">{item.desc}</div>
              </div>
              <div className="menu-item-price">{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// GALLERY
// ============================================================
function GallerySection() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-inner">
        <div style={{ marginBottom: 64, textAlign: 'center' }}>
          <span className="section-label fade-up" style={{ color: 'var(--accent-start)' }}>Gallery</span>
          <h2 className="section-title fade-up fade-up-delay-1" style={{ color: '#fff' }}>
            A Feast for the <em style={{ color: 'var(--accent-start)' }}>Eyes</em>
          </h2>
          <p className="section-sub fade-up fade-up-delay-2" style={{ color: 'rgba(255,255,255,0.55)', margin: '0 auto' }}>
            Every frame is a love letter to India&apos;s rich culinary heritage.
          </p>
        </div>

        <div className="gallery-masonry fade-up fade-up-delay-2">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="gallery-item" onClick={() => setLightboxSrc(img.src)}>
              <img
                src={img.src}
                alt={img.label}
                loading="lazy"
                style={{ aspectRatio: img.tall ? '3/4' : '4/3', objectFit: 'cover', width: '100%' }}
              />
              <div className="gallery-item-overlay">{img.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <div className={`lightbox ${lightboxSrc ? 'open' : ''}`} onClick={() => setLightboxSrc(null)}>
        <button className="lightbox-close" aria-label="Close">✕</button>
        {lightboxSrc && (
          <img src={lightboxSrc} alt="Gallery preview" onClick={(e) => e.stopPropagation()} />
        )}
      </div>
    </section>
  )
}

// ============================================================
// EXPERIENCE
// ============================================================
function ExperienceSection() {
  return (
    <section className="section experience-section" id="about">
      <div className="section-inner">
        <div className="experience-grid">
          <div className="experience-img-wrap fade-up">
            <img
              src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80"
              alt="Indian cuisine experience"
              className="experience-img-main"
            />
            <img
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80"
              alt="Spices"
              className="experience-img-float"
            />
          </div>

          <div className="experience-content">
            <span className="section-label fade-up">Our Story</span>
            <h2 className="section-title fade-up fade-up-delay-1">
              Where <em>Tradition</em> Meets Culinary Art
            </h2>
            <p className="section-sub fade-up fade-up-delay-2" style={{ marginBottom: 20 }}>
              At Flying Flavours, every plate is a passport to India&apos;s soul. We bring together centuries-old recipes, hand-ground masalas, and the warmth of home cooking into a dining experience unlike any other.
            </p>
            <p className="section-sub fade-up fade-up-delay-3">
              From the robust curries of Punjab to the delicate aromas of Mughal cuisine, our chefs pour their heritage into every dish — crafting memories that linger long after the last bite.
            </p>

            <div className="spice-tags fade-up fade-up-delay-4">
              {SPICE_TAGS.map((tag) => (
                <span key={tag} className="spice-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================
// TESTIMONIALS
// ============================================================
function Testimonials() {
  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="section-inner">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-label fade-up">What Guests Say</span>
          <h2 className="section-title fade-up fade-up-delay-1">
            Stories of <em>Delight</em>
          </h2>
          <p className="section-sub fade-up fade-up-delay-2" style={{ margin: '0 auto' }}>
            Real experiences from guests who have let our flavours take flight.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`testimonial-card fade-up fade-up-delay-${i + 1}`}>
              <div className="stars">{'★'.repeat(t.rating)}</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <img src={t.avatar} alt={t.name} className="author-avatar" loading="lazy" />
                <div className="author-info">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// CTA
// ============================================================
function CTASection() {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-bg" />
      <div className="cta-overlay" />
      <div className="cta-content">
        <div className="section-label fade-up" style={{ color: 'var(--accent-start)', display: 'block', textAlign: 'center', paddingLeft: 0, margin: '0 auto 16px' }}>
          Come Dine With Us
        </div>
        <h2 className="cta-title fade-up fade-up-delay-1">
          Order Online or<br />Visit Us Today
        </h2>
        <p className="cta-sub fade-up fade-up-delay-2">
          Ghar baithe khana mangao ya seedha aakar khao — the choice is yours! Order on your favourite platform or walk in and let us take care of the rest. 🍛
        </p>
        <div className="cta-actions fade-up fade-up-delay-3">
          <a
            href="https://www.zomato.com/search?q=flying+flavours"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ background: 'linear-gradient(135deg, #e23744, #cb202d)' }}
          >
            🟥 Order on Zomato
          </a>
          <a
            href="https://www.swiggy.com/search?query=flying+flavours"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ background: 'linear-gradient(135deg, #fc8019, #e8700a)' }}
          >
            🛵 Order on Swiggy
          </a>
          <a
            href="https://www.magicpin.in/search/?query=flying+flavours"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            📍 Find on MagicPin
          </a>
        </div>
      </div>
    </section>
  )
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-logo">🍛 Flying Flavours</span>
          <p className="footer-tagline">
            Where every dish is crafted with the soul of India and the heart of home. Authentic flavours that truly soar.
          </p>
          <div className="social-links">
            {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
              <a key={i} href="#" className="social-link" aria-label="Social media">{icon}</a>
            ))}
          </div>
        </div>

        <div>
          <div className="footer-heading">Quick Links</div>
          <ul className="footer-links">
            {['Our Menu', 'Our Story', 'Gallery', 'Testimonials', 'Reserve Table'].map((link) => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer-heading">Opening Hours</div>
          <ul className="footer-links" style={{ gap: 8 }}>
            {[
              ['Mon – Fri', '11am – 10pm'],
              ['Saturday', '10am – 11pm'],
              ['Sunday', '10am – 10:30pm'],
            ].map(([day, time]) => (
              <li key={day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)' }}>
                <span>{day}</span>
                <span style={{ color: 'var(--accent-start)' }}>{time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer-heading">Contact</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { icon: '📍', text: '42, Spice Lane, Connaught Place, New Delhi, India' },
              { icon: '📞', text: '+91 98765 43210' },
              { icon: '✉️', text: 'hello@flyingflavours.in' },
            ].map((c) => (
              <div key={c.icon} style={{ display: 'flex', gap: 10, fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)' }}>
                <span>{c.icon}</span>
                <span>{c.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2025 Flying Flavours. All Rights Reserved.</span>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  )
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function Home() {
  useScrollObserver()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedDishes />
        <MenuSection />
        <GallerySection />
        <ExperienceSection />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
