'use client';

import { useState, useEffect } from 'react';
import NextImage from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      // Scroll spy
      const sections = ['accueil', 'apropos', 'services', 'realisations', 'contact'];
      let current = 'accueil';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    document.body.style.overflow = '';
    const el = document.getElementById(id);
    if (el) {
      const navH = 76;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
    }
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'apropos', label: 'À propos' },
    { id: 'services', label: 'Services' },
    { id: 'realisations', label: 'Réalisations' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
      <header className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="nav-inner container">
          <button className="logo" onClick={() => handleNavClick('accueil')} aria-label="AYM Peinture – accueil" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <NextImage src="/logo.png" alt="AYM Peinture" width={140} height={50} style={{ objectFit: 'contain', height: '44px', width: 'auto' }} priority />
          </button>

          <nav className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links" aria-label="Navigation principale">
            {navItems.map((item) => (
                <button
                    key={item.id}
                    className={`nav-link${activeSection === item.id ? ' active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {item.label}
                </button>
            ))}
          </nav>

          <button className="btn btn-primary nav-cta" onClick={() => handleNavClick('contact')}>
            Devis gratuit
          </button>

          <button
              className={`burger${menuOpen ? ' open' : ''}`}
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              aria-controls="nav-links"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
  );
}