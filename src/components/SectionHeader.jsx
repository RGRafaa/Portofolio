import React from 'react';

const SectionHeader = ({ title, highlight, subtitle, tag }) => (
  <div style={{ marginBottom: 52 }}>
    {tag && (
      <span style={{
        display: 'inline-block', fontSize: '.7rem', fontWeight: 600,
        letterSpacing: '.1em', textTransform: 'uppercase', color: '#2563eb',
        background: 'rgba(37,99,235,.08)', padding: '4px 12px',
        borderRadius: 20, marginBottom: 12,
      }}>
        {tag}
      </span>
    )}
    <h2 style={{
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
      fontWeight: 800, color: '#0d1f3c',
      lineHeight: 1.15, marginBottom: 8,
    }}>
      {title}{' '}
      {highlight && <em style={{ fontStyle: 'italic' }}>{highlight}</em>}
    </h2>
    {subtitle && (
      <p style={{ fontSize: '.9rem', color: '#4b5e7a' }}>{subtitle}</p>
    )}
  </div>
);

export default SectionHeader;
