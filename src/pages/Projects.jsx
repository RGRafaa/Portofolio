import React, { useState, useEffect, useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { projectsData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';

const NAV_H = 68;
const ALL_TAGS = ['Semua', ...Array.from(new Set(projectsData.flatMap(p => p.tags)))];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [filtered, setFiltered] = useState(projectsData);
  const headerRef = useRef(null);

  useEffect(() => {
    anime({ targets: headerRef.current, translateY: [-20, 0], opacity: [0, 1], easing: 'easeOutCubic', duration: 600 });
    anime({ targets: '.filter-btn', translateY: [-12, 0], opacity: [0, 1], easing: 'easeOutCubic', duration: 400, delay: anime.stagger(40, { start: 200 }) });
  }, []);

  useEffect(() => {
    const result = activeFilter === 'Semua' ? projectsData : projectsData.filter(p => p.tags.includes(activeFilter));
    setFiltered(result);
    anime({ targets: '.proj-card-anim', opacity: [0, 1], translateY: [10, 0], easing: 'easeOutCubic', duration: 400, delay: anime.stagger(50) });
  }, [activeFilter]);

  const featured = filtered.filter(p => p.featured);
  const others   = filtered.filter(p => !p.featured);

  return (
    <>
      <style>{`
        .filter-btn:hover { color: #0d1f3c !important; border-color: #b0bdd4 !important; }
        @media (max-width: 600px) { .proj-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      <main style={{ paddingTop: NAV_H + 56, paddingBottom: 96, minHeight: '100vh', background: '#f2f4f7' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 40px' }}>

          <div ref={headerRef} style={{ opacity: 0, marginBottom: 40 }}>
            <SectionHeader tag="Karya" title="Galeri" highlight="Proyek" subtitle="Project yang telah saya kerjakan" />
          </div>

          {/* Filter pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 40 }}>
            {ALL_TAGS.map(tag => (
              <button key={tag} className="filter-btn"
                onClick={() => setActiveFilter(tag)}
                style={{
                  padding: '7px 16px', borderRadius: 6,
                  fontSize: '.75rem', fontWeight: 500, cursor: 'pointer', transition: 'all .2s',
                  background: activeFilter === tag ? '#0d1f3c' : '#ffffff',
                  color:      activeFilter === tag ? '#fff'    : '#4b5e7a',
                  border:     activeFilter === tag ? '1px solid #0d1f3c' : '1px solid #dde3ed',
                  opacity: 0,
                }}>
                {tag}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: '80px 0', textAlign: 'center', color: '#8a9bb5', fontSize: '.875rem' }}>
              Tidak ada project dengan teknologi ini.
            </div>
          ) : (
            <>
              {featured.length > 0 && (
                <div style={{ marginBottom: 48 }}>
                  <div style={{ fontSize: '.72rem', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: '#8a9bb5', marginBottom: 16 }}>Projects</div>
                  <div className="proj-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
                    {featured.map(p => <div key={p.id} className="proj-card-anim"><ProjectCard project={p}/></div>)}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default Projects;
