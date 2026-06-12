import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import anime from 'animejs/lib/anime.es.js';
import { profileData } from '../data/portfolioData';
import Button from '../components/Button';
import { LuMapPin } from 'react-icons/lu';

const NAV_H = 68;

const Hero = () => {
  useEffect(() => {
    anime({
      targets: '.hero-reveal',
      translateY: [20, 0], opacity: [0, 1],
      easing: 'easeOutCubic', duration: 700,
      delay: anime.stagger(90, { start: 200 }),
    });
    anime({
      targets: '.hero-photo-col',
      opacity: [0, 1], translateX: [30, 0],
      easing: 'easeOutCubic', duration: 800, delay: 300,
    });
    anime({
      targets: '.hero-badge',
      opacity: [0, 1], translateY: [10, 0],
      easing: 'easeOutBack', duration: 600, delay: 950,
    });
  }, []);

  const nameParts = profileData.name.split(' ');

  return (
    <>
      <style>{`
        .hero-section::before {
          content: '';
          position: absolute; bottom: 0; left: 0; right: 0; height: 180px;
          background: #ffffff;
          clip-path: ellipse(120% 100% at 50% 100%);
          z-index: 0;
        }
        @media (max-width: 860px) {
          .hero-inner { grid-template-columns: 1fr !important; padding: 40px 20px 0 !important; }
          .hero-copy  { justify-content: flex-start !important; padding-top: 32px !important; padding-bottom: 0 !important; text-align: center !important; }
          .hero-actions-row { justify-content: center !important; }
          .hero-stats { justify-content: center !important; }
          .hero-eyebrow-row { justify-content: center !important; }
          .hero-bio-p { margin-left: auto !important; margin-right: auto !important; }
          .hero-photo-col { max-width: 280px !important; margin: 0 auto !important; align-self: flex-end !important; }
          .hero-badge { left: 0 !important; bottom: 12px !important; }
        }
      `}</style>

      <section className="hero-section" style={{
        height: '100vh',
        paddingTop: NAV_H,
        display: 'flex',
        alignItems: 'stretch',
        position: 'relative',
        overflow: 'hidden',
        background: '#f2f4f7',
      }}>
        <div className="hero-inner" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          alignItems: 'stretch',
          gap: 0,
          width: '100%',
          maxWidth: 1080,
          margin: '0 auto',
          padding: '0 40px',
          position: 'relative',
          zIndex: 1,
        }}>

          {/* Left copy */}
          <div className="hero-copy" style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            paddingBottom: 60,
          }}>
            <div className="hero-reveal hero-eyebrow-row" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontSize: '.72rem', fontWeight: 600, letterSpacing: '.12em',
              textTransform: 'uppercase', color: '#2563eb', marginBottom: 20,
              opacity: 0,
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: '50%',
                border: '1.5px solid #2563eb',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2563eb' }}/>
              </div>
              Made With React.js & Anime.js
            </div>

            <h1 className="hero-reveal" style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              fontWeight: 800, lineHeight: 1.1,
              letterSpacing: '-.02em', color: '#0d1f3c',
              marginBottom: 10, opacity: 0,
            }}>
              Halo, Saya<br/>
              <em style={{ fontStyle: 'italic', color: '#4b5e7a' }}>
                {nameParts.slice(1).join(' ') || nameParts[0]}
              </em>
            </h1>

            <p className="hero-reveal" style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
              fontStyle: 'italic', fontWeight: 700,
              color: '#4b5e7a', marginBottom: 20, opacity: 0,
            }}>
              {profileData.title}
            </p>

            <p className="hero-reveal hero-bio-p" style={{
              fontSize: '.9rem', color: '#4b5e7a', lineHeight: 1.85,
              maxWidth: 460, marginBottom: 36, opacity: 0,
            }}>
              {profileData.bio}
            </p>

            <div className="hero-reveal hero-actions-row" style={{
              display: 'flex', gap: 14, flexWrap: 'wrap',
              marginBottom: 40, opacity: 0,
            }}>
              <Link to="/projects"><Button variant="primary" size="md">Lihat Proyek</Button></Link>
            </div>

            {profileData.stats && (
              <div className="hero-reveal hero-stats" style={{
                display: 'flex', gap: 32, flexWrap: 'wrap',
                paddingTop: 28, borderTop: '1px solid #dde3ed', opacity: 0,
              }}>
                {profileData.stats.map(s => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, color: '#0d1f3c', lineHeight: 1, marginBottom: 3 }}>{s.num}</div>
                    <div style={{ fontSize: '.7rem', color: '#8a9bb5', fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right photo */}
          <div className="hero-photo-col" style={{
            position: 'relative', alignSelf: 'flex-end',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
            opacity: 0,
          }}>
            {profileData.avatar
              ? <img src={profileData.avatar} alt={profileData.name} style={{
                  width: '100%', maxWidth: 380,
                  maxHeight: 'calc(100vh - 100px)',
                  objectFit: 'cover', objectPosition: 'top center',
                  borderRadius: '14px 14px 0 0',
                }}/>
              : <div style={{
                  width: '100%', maxWidth: 340,
                  height: 'calc(100vh - 140px)',
                  maxHeight: 520,
                  background: 'linear-gradient(160deg,#dde3ed,#c8d2e0)',
                  borderRadius: '14px 14px 0 0',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  gap: 12, color: '#8a9bb5',
                }}>
                  <div style={{ fontSize: '4rem', opacity: .35 }}>👤</div>
                  <div style={{ fontSize: '.72rem', letterSpacing: '.06em', textTransform: 'uppercase', opacity: .6, textAlign: 'center', padding: '0 24px', lineHeight: 1.6 }}>
                    Foto
                  </div>
                </div>
            }

            <div className="hero-badge" style={{
              position: 'absolute', bottom: 48, left: -20,
              background: '#fff', border: '1px solid #dde3ed',
              borderRadius: 10, padding: '12px 16px',
              boxShadow: '0 4px 20px rgba(0,0,0,.08)',
              display: 'flex', alignItems: 'center', gap: 10,
              zIndex: 2, whiteSpace: 'nowrap', opacity: 0,
            }}>
              <LuMapPin size={16} color="#0d1f3c" />
              <div>
                <div style={{ fontSize: '.75rem', fontWeight: 600, color: '#0d1f3c' }}>{profileData.location}</div>
                <div style={{ fontSize: '.65rem', color: '#8a9bb5' }}>Open to work</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Hero;