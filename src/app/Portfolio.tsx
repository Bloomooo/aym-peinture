'use client';

import { useState } from 'react';
import Image from 'next/image';
import NextImage from "next/image";

const projects = [
  { id: 1, category: 'peinture', title: 'Rénovation salon & séjour', location: 'Annecy · 2024', label: 'Peinture intérieure', desc: 'Salon & séjour, teintes personnalisées', img: '/mur_peinture.jpg', alt: 'Peinture intérieure salon' },
  { id: 2, category: 'facade', title: 'Façade maison individuelle', location: 'Saint-Jorioz · 2024', label: 'Ravalement de façade', desc: 'Nettoyage + enduit + peinture', img: '/IMG_0917.jpeg', alt: 'Ravalement façade maison' },
  { id: 3, category: 'ite', title: 'ITE maison R+1', location: 'Allèves · 2023', label: 'Isolation extérieure', desc: 'Panneau laine de roche + enduit', img: '/ITE.jpeg', alt: 'Isolation thermique extérieure' },
  { id: 4, category: 'platrerie', title: 'Préparation & lissage murs', location: 'Annecy-le-Vieux · 2023', label: 'Plâtrerie', desc: 'Lissage & enduit avant peinture', img: '/IMG_0354.jpeg', alt: 'Travaux de plâtrerie' },
  { id: 5, category: 'peinture', title: 'Cuisine & espace de vie', location: 'Cran-Gevrier · 2024', label: 'Peinture intérieure', desc: 'Cuisine ouverte & boiseries', img: '/cuisine.jpg', alt: 'Peinture cuisine ouverte' },
  { id: 6, category: 'facade', title: 'Ravalement façade & volets', location: 'Sevrier · 2023', label: 'Ravalement de façade', desc: 'Traitement humidité + peinture hydrofuge', img: '/IMG_0625.JPG', alt: 'Peinture façade et volets' },
];

const filters = [
  { key: 'all', label: 'Tous' },
  { key: 'peinture', label: 'Peinture' },
  { key: 'facade', label: 'Façade' },
  { key: 'ite', label: 'ITE' },
  { key: 'platrerie', label: 'Plâtrerie' },
];

export default function Portfolio() {
  const [active, setActive] = useState('all');

  const visible = projects.filter(p => active === 'all' || p.category === active);

  return (
    <section className="section realisations" id="realisations" aria-labelledby="real-title">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Portfolio</p>
          <h2 className="section-title" id="real-title">Quelques-uns de nos chantiers</h2>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filtrer les réalisations">
          {filters.map(f => (
            <button
              key={f.key}
              className={`filter-btn${active === f.key ? ' active' : ''}`}
              onClick={() => setActive(f.key)}
              role="tab"
              aria-selected={active === f.key}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {visible.map((p) => (
            <article key={p.id} className="portfolio-card">
              <div className="portfolio-img-wrap">
                <NextImage src={p.img} alt={p.alt} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" />
                <div className="portfolio-overlay">
                  <span className="portfolio-cat">{p.label}</span>
                  <p>{p.desc}</p>
                </div>
              </div>
              <div className="portfolio-info">
                <h3>{p.title}</h3>
                <p>{p.location}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="portfolio-more">
          <a href="#contact" className="btn btn-outline" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Parler de votre projet
          </a>
        </div>
      </div>
    </section>
  );
}
