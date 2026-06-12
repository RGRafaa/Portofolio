import React, { useEffect, useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { educationData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import { LuGraduationCap, LuSchool, LuLaptop } from 'react-icons/lu';

const Education = () => {
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);
  const EDU_ICONS = {
  graduation: LuGraduationCap,
  school: LuSchool,
  laptop: LuLaptop,
};

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animatedRef.current) {
        animatedRef.current = true;
        anime({
          targets: '.edu-row',
          opacity: [0, 1], translateY: [14, 0],
          easing: 'easeOutCubic', duration: 600,
          delay: anime.stagger(110, { start: 100 }),
        });
      }
    }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .edu-row:hover { background: #fafbfc; }
        @media (max-width: 600px) { .edu-row { grid-template-columns: 1fr !important; gap: 8px !important; } }
      `}</style>

      <section id="education" ref={sectionRef} style={{ padding: '96px 0', background: '#ffffff' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 40px' }}>
          <SectionHeader tag="Latar Belakang" title="Riwayat" highlight="Pendidikan" subtitle="Perjalanan akademik dan pelatihan formal" />

          <div>
            {educationData.map((edu, i) => (
              <div key={edu.id} className="edu-row" style={{
                display: 'grid', gridTemplateColumns: '110px 1fr',
                gap: 32, padding: '32px 0', borderRadius: 8,
                borderBottom: i < educationData.length - 1 ? '1px solid #dde3ed' : 'none',
                transition: 'background .2s',
                opacity: 0,
                paddingTop: i === 0 ? 0 : 32,
              }}>
                {/* Left */}
                <div>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: '#f2f4f7', border: '1px solid #dde3ed',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '.9rem', marginBottom: 8,
                  }}> {(() => { const Icon = EDU_ICONS[edu.icon]; return <Icon size={18} color="#0d1f3c" />; })()}</div>
                  <div style={{ fontSize: '.75rem', color: '#8a9bb5', fontWeight: 500 }}>{edu.period}</div>
                </div>

                {/* Right */}
                <div>
                  <div style={{ fontSize: '.95rem', fontWeight: 600, color: '#0d1f3c', marginBottom: 4 }}>{edu.degree}</div>
                  <div style={{ fontSize: '.82rem', color: '#2563eb', fontWeight: 500, marginBottom: 8 }}>{edu.institution}</div>
                  <div style={{ fontSize: '.82rem', color: '#4b5e7a', lineHeight: 1.7 }}>{edu.description}</div>
                  {edu.gpa && (
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 10,
                      padding: '4px 10px', background: 'rgba(22,163,74,.08)',
                      border: '1px solid rgba(22,163,74,.2)', borderRadius: 5,
                      fontSize: '.72rem', fontWeight: 600, color: '#16a34a',
                    }}>GPA {edu.gpa}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Education;
