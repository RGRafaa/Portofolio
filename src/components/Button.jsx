import React from 'react';

const base = {
  display: 'inline-flex', alignItems: 'center', gap: 7,
  fontFamily: "'Inter', system-ui, sans-serif",
  fontWeight: 600, borderRadius: 7, cursor: 'pointer',
  transition: 'all .2s', whiteSpace: 'nowrap', border: 'none',
  textDecoration: 'none',
};

const sizes = {
  sm: { padding: '8px 16px',  fontSize: '.78rem' },
  md: { padding: '11px 24px', fontSize: '.875rem' },
  lg: { padding: '13px 28px', fontSize: '.95rem' },
};

const variants = {
  primary: { background: '#2563eb', color: '#fff' },
  outline: { background: 'transparent', color: '#0d1f3c', border: '1.5px solid #dde3ed' },
  ghost:   { background: 'transparent', color: '#4b5e7a', border: '1px solid #dde3ed' },
};

const Button = ({ children, href, onClick, variant = 'primary', size = 'md', target, rel }) => {
  const style = { ...base, ...sizes[size], ...variants[variant] };
  if (href) return <a href={href} style={style} target={target} rel={rel}>{children}</a>;
  return <button style={style} onClick={onClick}>{children}</button>;
};

export default Button;