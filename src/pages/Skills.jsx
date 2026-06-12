import React, { useEffect, useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { skillsData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import { LuPuzzle, LuMessageCircle, LuUsers, LuRefreshCw, LuSparkles, LuClock } from 'react-icons/lu';

const Skills = () => {
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);
  
  const SOFT_ICONS = {
  puzzle: LuPuzzle,
  message: LuMessageCircle,
  users: LuUsers,
  refresh: LuRefreshCw,
  sparkles: LuSparkles,
  clock: LuClock,
};

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animatedRef.current) {
        animatedRef.current = true;

        anime({
          targets: '.skill-name',
          opacity: [0, 1], translateX: [-8, 0],
          easing: 'easeOutCubic', duration: 500,
          delay: anime.stagger(45, { start: 100 }),
        });
        document.querySelectorAll('.skill-fill').forEach((bar, i) => {
          anime({ targets: bar, width: ['0%', `${bar.dataset.level}%`], easing: 'easeOutExpo', duration: 900, delay: i * 55 + 200 });
        });
        document.querySelectorAll('.skill-pct').forEach((el, i) => {
          const target = parseInt(el.dataset.target);
          const obj = { val: 0 };
          anime({
            targets: obj,
            val: target,
            round: 1,
            easing: 'easeOutExpo', duration: 900,
            delay: i * 55 + 200,
            update: () => { el.innerHTML = Math.round(obj.val) + '%'; },
          });
        });
        anime({
          targets: '.soft-card',
          opacity: [0, 1], translateY: [8, 0],
          easing: 'easeOutCubic', duration: 400,
          delay: anime.stagger(50, { start: 300 }),
        });
      }
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @media (max-width: 700px) { .skills-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
        .soft-card:hover { border-color: #b0bdd4 !important; }
      `}</style>

      <section id="skills" ref={sectionRef} style={{ padding: '96px 0', background: '#f2f4f7' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 40px' }}>
          <SectionHeader tag="Kemampuan" title="Skills" highlight="& Tools" subtitle="Teknologi dan kompetensi yang gue kuasai" />

          <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64 }}>

            {/* Hard Skills */}
            <div>
              <div style={{ fontSize: '.72rem', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: '#8a9bb5', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #dde3ed' }}>
                Hard Skills
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {skillsData.hard.map((skill, i) => (
                  <div key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, alignItems: 'baseline' }}>
                      <span className="skill-name" style={{ fontSize: '.85rem', fontWeight: 500, color: '#0d1f3c', opacity: 0 }}>{skill.name}</span>
                      <span className="skill-pct" data-target={skill.level} style={{ fontSize: '.72rem', color: '#8a9bb5', fontVariantNumeric: 'tabular-nums' }}>0%</span>
                    </div>
                    <div style={{ height: 3, background: '#dde3ed', borderRadius: 3, overflow: 'hidden' }}>
                      <div className="skill-fill" data-level={skill.level} style={{ height: '100%', width: '0%', background: 'linear-gradient(90deg,#2563eb,#60a5fa)', borderRadius: 3 }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <div style={{ fontSize: '.72rem', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: '#8a9bb5', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #dde3ed' }}>
                Soft Skills
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {skillsData.soft.map(skill => (
                  <div key={skill.name} className="soft-card" style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '13px 16px', background: '#fff',
                    border: '1px solid #dde3ed', borderRadius: 8,
                    transition: 'border-color .2s', cursor: 'default', opacity: 0,
                  }}>
                    {(() => { const Icon = SOFT_ICONS[skill.icon]; return <Icon size={18} color="#0d1f3c" />; })()}
                    <span style={{ fontSize: '.82rem', fontWeight: 500, color: '#0d1f3c' }}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;