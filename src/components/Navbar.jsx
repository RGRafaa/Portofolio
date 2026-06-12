import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profileData } from '../data/portfolioData';

const NAV_H = 68;

const s = {
  nav: (scrolled) => ({
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    height: NAV_H,
    background: 'rgba(242,244,247,0.88)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    borderBottom: scrolled ? '1px solid #dde3ed' : '1px solid transparent',
    transition: 'border-color .2s',
  }),
  inner: {
    maxWidth: 1080, margin: '0 auto', padding: '0 40px',
    height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  logo: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.15rem', fontWeight: 700,
    color: '#0d1f3c', textDecoration: 'none',
    letterSpacing: '.01em', cursor: 'pointer',
  },
  ul: (open) => ({
    display: 'flex', alignItems: 'center', gap: 32,
    listStyle: 'none', margin: 0, padding: 0,
  }),
  link: (active) => ({
    fontSize: '.78rem', fontWeight: 500, letterSpacing: '.05em',
    textTransform: 'uppercase', color: active ? '#0d1f3c' : '#4b5e7a',
    cursor: 'pointer', textDecoration: 'none',
    borderBottom: active ? '1.5px solid #2563eb' : '1.5px solid transparent',
    paddingBottom: 2, transition: 'color .2s',
  }),
  cta: {
    padding: '8px 20px', borderRadius: 6,
    fontSize: '.78rem', fontWeight: 600, letterSpacing: '.03em',
    background: '#0d1f3c', color: '#fff',
    border: 'none', cursor: 'pointer', textDecoration: 'none',
    transition: 'background .2s',
  },
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const goHash = (hash) => {
    setMenuOpen(false);
    if (location.pathname === '/') {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Profil',     type: 'route', to: '/' },
    { label: 'Skills',     type: 'hash',  hash: 'skills' },
    { label: 'Pendidikan', type: 'hash',  hash: 'education' },
    { label: 'Sertifikat',  type: 'hash', hash: 'certificates' },
    { label: 'Proyek',     type: 'route', to: '/projects' },
  ];

  const mobileMenuStyle = {
    position: 'fixed', top: NAV_H, left: 0, right: 0,
    background: 'rgba(242,244,247,.97)', backdropFilter: 'blur(14px)',
    flexDirection: 'column', gap: 0, padding: '8px 0 16px',
    listStyle: 'none', margin: 0,
    transform: menuOpen ? 'translateY(0)' : 'translateY(-110%)',
    opacity: menuOpen ? 1 : 0,
    transition: 'transform .3s, opacity .3s',
    borderBottom: '1px solid #dde3ed',
    display: 'flex',
  };

  return (
    <>
      <style>{`
        @media (max-width: 740px) {
          .nav-desktop { display: none !important; }
          .nav-burger  { display: flex !important; }
          .nav-mobile  { display: flex !important; }
        }
        @media (min-width: 741px) {
          .nav-mobile  { display: none !important; }
          .nav-burger  { display: none !important; }
        }
        .nav-link-el:hover { color: #0d1f3c !important; }
        .nav-cta:hover     { background: #1a3358 !important; }
      `}</style>

      <nav style={s.nav(scrolled)}>
        <div style={s.inner}>
          <Link to="/" style={s.logo}>{profileData.name.split(' ')[0]}</Link>

          {/* Desktop */}
          <ul className="nav-desktop" style={s.ul(false)}>
            {navLinks.map(link => (
              <li key={link.label}>
                {link.type === 'hash' ? (
                  <Link to="/" className="nav-link-el"
                    style={s.link(false)}
                    onClick={(e) => { e.preventDefault(); goHash(link.hash); }}>
                    {link.label}
                  </Link>
                ) : (
                  <Link to={link.to} className="nav-link-el"
                    style={s.link(location.pathname === link.to)}>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Burger */}
          <button className="nav-burger"
            style={{ display: 'none', flexDirection: 'column', gap: 5, padding: 4, border: 'none', background: 'none', cursor: 'pointer' }}
            onClick={() => setMenuOpen(!menuOpen)}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: 'block', width: 21, height: 1.5, background: '#0d1f3c',
                borderRadius: 2, transition: 'all .25s', transformOrigin: 'center',
                transform: menuOpen
                  ? i===0 ? 'translateY(6.5px) rotate(45deg)'
                  : i===2 ? 'translateY(-6.5px) rotate(-45deg)' : 'scaleX(0)'
                  : 'none',
                opacity: menuOpen && i===1 ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>

        {/* Mobile menu */}
        <ul className="nav-mobile" style={mobileMenuStyle}>
          {navLinks.map(link => (
            <li key={link.label} style={{ width: '100%', textAlign: 'center', padding: 12 }}>
              {link.type === 'hash' ? (
                <Link to="/" style={{ ...s.link(false), fontSize: '.9rem' }}
                  onClick={(e) => { e.preventDefault(); goHash(link.hash); }}>
                  {link.label}
                </Link>
              ) : (
                <Link to={link.to} style={{ ...s.link(location.pathname === link.to), fontSize: '.9rem' }}
                  onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
