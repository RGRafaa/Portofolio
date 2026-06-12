import React from 'react';
import Button from './Button';

const GitHubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const ProjectCard = ({ project }) => {
  const { title, description, tags, github, live, image, featured } = project;
  const [hovered, setHovered] = React.useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#ffffff',
        border: `1px solid ${hovered ? '#b0bdd4' : '#dde3ed'}`,
        borderRadius: 12, overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'border-color .2s, box-shadow .2s, transform .2s',
        boxShadow: hovered ? '0 8px 32px rgba(0,0,0,.07)' : 'none',
        transform: hovered ? 'translateY(-4px)' : 'none',
      }}
    >
      {/* Image */}
      <div style={{ height: 185, background: '#f2f4f7', position: 'relative', overflow: 'hidden' }}>
        {image
          ? <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .4s', transform: hovered ? 'scale(1.04)' : 'scale(1)' }}/>
          : <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#8a9bb5' }}>
              <span style={{ fontSize: '2rem', opacity: .3 }}>⚡</span>
              <span style={{ fontSize: '.72rem', letterSpacing: '.06em', textTransform: 'uppercase', opacity: .6 }}>No Preview</span>
            </div>
        }
        {featured && (
          <span style={{
            position: 'absolute', top: 10, left: 10,
            fontSize: '.64rem', fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase',
            padding: '3px 9px', borderRadius: 4,
            background: '#0d1f3c', color: '#fff',
          }}>Featured</span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 600, color: '#0d1f3c' }}>{title}</h3>
        <p style={{ fontSize: '.82rem', color: '#4b5e7a', lineHeight: 1.7, flex: 1 }}>{description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {tags.map(t => (
            <span key={t} style={{
              fontSize: '.68rem', color: '#4b5e7a',
              border: '1px solid #dde3ed', borderRadius: 4,
              padding: '2px 8px', background: '#f2f4f7',
            }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 20px', borderTop: '1px solid #dde3ed' }}>
        {github && <Button href={github} target="_blank" rel="noopener noreferrer" variant="outline" size="sm"><GitHubIcon /> GitHub</Button>}
        {live   && <Button href={live}   target="_blank" rel="noopener noreferrer" variant="ghost"   size="sm"><ExternalIcon /> Live</Button>}
      </div>
    </article>
  );
};

export default ProjectCard;
