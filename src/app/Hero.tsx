import Image from 'next/image';

export default function Hero() {
  return (
      <section className="hero" id="accueil" aria-label="Section principale">
        <div className="hero-bg">
          <div className="hero-grid" />
          <div className="hero-overlay" />
          <Image
              src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1800&q=80&auto=format&fit=crop"
              alt="Peintre professionnel au travail"
              fill
              priority
              className="hero-img-el"
              style={{ objectFit: 'cover', objectPosition: 'center 30%', filter: 'saturate(0.8)' }}
          />
        </div>

        <div className="hero-content container">
          <div className="hero-badge">
            <span className="badge-dot" />
            <span>Garantie décennale · Bassin annécien</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line">L&apos;art</span>
            <span className="title-line">du bel</span>
            <span className="title-line accent">ouvrage</span>
          </h1>

          <p className="hero-sub">
            Peinture intérieure & extérieure, plâtrerie, ravalement de façade et isolation thermique —
            AYM Peinture transforme vos espaces avec soin et précision depuis plus de 40 ans.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary btn-lg" onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}>
              Demander un devis gratuit
            </a>
            <a href="tel:0651621481" className="btn btn-ghost btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.91a16 16 0 006.18 6.18l1.27-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              06 51 62 14 81
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <strong>40+</strong>
              <span>Ans d'expertise</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>4</strong>
              <span>Métiers maîtrisés</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>10</strong>
              <span>Ans de garantie</span>
            </div>
          </div>
        </div>

        <a href="#apropos" className="scroll-cue" aria-label="Défiler vers le bas" onClick={(e) => {
          e.preventDefault();
          document.getElementById('apropos')?.scrollIntoView({ behavior: 'smooth' });
        }}>
          <span className="scroll-arrow" />
        </a>
      </section>
  );
}