'use client';

import NextImage from 'next/image';

// Toutes les photos du dossier public/
const photos = [
  { src: '/3C1C598D-48B5-47E8-8F9D-7AD9BA84F83F.jpeg', alt: 'Réalisation AYM Peinture' },
  { src: '/cuisine.jpg',                               alt: 'Peinture cuisine' },
  { src: '/enduit.jpeg',                               alt: 'Enduit façade' },
  { src: '/facade_maison_individuel.jpeg',             alt: 'Façade maison individuelle' },
  { src: '/ITE.jpeg',                                  alt: 'Isolation par l\'extérieur' },
  { src: '/mur_peinture.jpg',                          alt: 'Peinture murale' },
  { src: '/raval_facade.jpg',                          alt: 'Ravalement de façade' },
  { src: '/IMG_0354.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_0370.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_0495.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_0625.JPG',                              alt: 'Chantier AYM Peinture' },
  { src: '/IMG_0917.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_1053.JPG',                              alt: 'Chantier AYM Peinture' },
  { src: '/IMG_1350.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_1377.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_1479.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_1828.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_2151.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_2265.jpeg',                             alt: 'Chantier AYM Peinture' },
  { src: '/IMG_2673.JPG',                              alt: 'Chantier AYM Peinture' },
];

// On duplique pour l'effet infini
const track = [...photos, ...photos];

export default function Carousel() {
  return (
    <section className="carousel-section" aria-label="Galerie de réalisations">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Galerie</p>
          <h2 className="section-title">Nos réalisations en images</h2>
        </div>
      </div>

      {/* Rangée 1 – défile vers la gauche */}
      <div className="carousel-wrapper" aria-hidden="true">
        <div className="carousel-track track-left">
          {track.map((photo, i) => (
            <div key={i} className="carousel-item">
              <NextImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="300px"
                style={{ objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Rangée 2 – défile vers la droite */}
      <div className="carousel-wrapper" aria-hidden="true">
        <div className="carousel-track track-right">
          {[...track].reverse().map((photo, i) => (
            <div key={i} className="carousel-item">
              <NextImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="300px"
                style={{ objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .carousel-section {
          padding: 6rem 0;
          background: var(--clr-navy);
          overflow: hidden;
        }
        .carousel-section .section-label { color: var(--clr-accent); }
        .carousel-section .section-title { color: var(--clr-white); }

        .carousel-wrapper {
          overflow: hidden;
          margin-bottom: 1rem;
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
        }
        .carousel-wrapper:last-child { margin-bottom: 0; }

        .carousel-track {
          display: flex;
          gap: 1rem;
          width: max-content;
        }

        .track-left {
          animation: scrollLeft 40s linear infinite;
        }
        .track-right {
          animation: scrollRight 45s linear infinite;
        }

        .carousel-track:hover {
          animation-play-state: paused;
        }

        .carousel-item {
          position: relative;
          width: 300px;
          height: 200px;
          border-radius: 12px;
          overflow: hidden;
          flex-shrink: 0;
          border: 2px solid rgba(255,255,255,0.06);
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .carousel-item:hover {
          transform: scale(1.04);
          border-color: var(--clr-accent);
          z-index: 2;
        }

        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        @media (max-width: 768px) {
          .carousel-item {
            width: 220px;
            height: 150px;
          }
          .track-left  { animation-duration: 25s; }
          .track-right { animation-duration: 30s; }
        }
      `}</style>
    </section>
  );
}
