import React, { useEffect, useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { certificatesData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

const Certificates = () => {
    const sectionRef = useRef(null);
    const animatedRef = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !animatedRef.current) {
                animatedRef.current = true;
                anime({
                    targets: '.cert-card',
                    opacity: [0, 1], translateY: [16, 0],
                    easing: 'easeOutCubic', duration: 500,
                    delay: anime.stagger(80, { start: 100 }),
                });
            }
        }, { threshold: 0.15 });
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <style>{`
        .cert-card:hover { border-color: #b0bdd4 !important; box-shadow: 0 6px 24px rgba(0,0,0,.07) !important; transform: translateY(-3px); }
        @media (max-width: 600px) { .cert-grid { grid-template-columns: 1fr !important; } }
        `}</style>

            <section id="certificates" ref={sectionRef} style={{ padding: '96px 0', background: '#fff' }}>
                <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 40px' }}>
                    <SectionHeader
                        tag="Pencapaian"
                        title="Sertifikat"
                        highlight="& Lisensi"
                        subtitle="Kursus dan sertifikasi yang telah saya selesaikan"
                    />

                    <div className="cert-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: 20,
                    }}>
                        {certificatesData.map(cert => (
                            <div key={cert.id} className="cert-card" style={{
                                background: '#fff',
                                border: '1px solid #dde3ed',
                                borderRadius: 12,
                                overflow: 'hidden',
                                transition: 'all .2s',
                                opacity: 0,
                            }}>
                                {/* Foto sertifikat */}
                                <div style={{ height: 200, background: '#f2f4f7', overflow: 'hidden' }}>
                                    {cert.image
                                        ? <img src={cert.image} alt={cert.title} style={{
                                            width: '100%', height: '100%',
                                            objectFit: 'cover', objectPosition: 'top center',
                                        }} />
                                        : <div style={{
                                            width: '100%', height: '100%',
                                            display: 'flex', flexDirection: 'column',
                                            alignItems: 'center', justifyContent: 'center',
                                            gap: 8, color: '#8a9bb5',
                                        }}>
                                            <span style={{ fontSize: '2rem', opacity: .3 }}>🎓</span>
                                            <span style={{ fontSize: '.7rem', letterSpacing: '.06em', textTransform: 'uppercase', opacity: .5 }}>
                                                No Image
                                            </span>
                                        </div>
                                    }
                                </div>

                                {/* Info */}
                                <div style={{ padding: '16px 20px' }}>
                                    <div style={{ fontSize: '.9rem', fontWeight: 600, color: '#0d1f3c', marginBottom: 4 }}>
                                        {cert.title}
                                    </div>
                                    <div style={{ fontSize: '.78rem', color: '#2563eb', fontWeight: 500, marginBottom: 6 }}>
                                        {cert.issuer}
                                    </div>
                                    <div style={{ fontSize: '.72rem', color: '#8a9bb5' }}>{cert.date}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Certificates;