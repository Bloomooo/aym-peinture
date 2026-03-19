import NextImage from 'next/image';

export default function Footer() {
  const navScroll = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
      <footer className="footer">
        <div className="footer-top container">
          <div className="footer-brand">
            <a href="#accueil" className="logo" onClick={navScroll('accueil')}>
              <NextImage src="/logo.png" alt="AYM Peinture" width={140} height={50} style={{ objectFit: 'contain', height: '44px', width: 'auto'}} />
            </a>
            <div className="footer-social">
              <a href="#" aria-label="Facebook AYM Peinture">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Instagram AYM Peinture">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
              </a>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Liens rapides">
            <h4>Navigation</h4>
            <ul>
              {[['accueil','Accueil'],['apropos','À propos'],['services','Services'],['realisations','Réalisations'],['contact','Contact']].map(([id, label]) => (
                  <li key={id}><a href={`#${id}`} onClick={navScroll(id)}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="Nos prestations">
            <h4>Prestations</h4>
            <ul>
              {['Peinture intérieure','Peinture extérieure','Plâtrerie','Ravalement de façade','Isolation extérieure'].map(s => (
                  <li key={s}><a href="#services" onClick={navScroll('services')}>{s}</a></li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact-block">
            <h4>Contact</h4>
            <address>
              <p>4 Route De Banges<br />74540 Allèves, France</p>
              <a href="tel:0651621481">06 51 62 14 81</a>
              <a href="mailto:aym.peinture@outlook.com">aym.peinture@outlook.com</a>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.25rem' }}>Lun – Sam · 9h–19h</p>
            </address>
            <a href="#contact" className="btn btn-outline btn-sm" onClick={navScroll('contact')}>Devis gratuit</a>
          </div>
        </div>

        <div className="footer-bottom container">
          <p>© {new Date().getFullYear()} AYM Peinture · Allèves (74540)</p>
          <div className="footer-legal">
            <a href="/mentions-legales">Mentions légales</a>
            <a href="/confidentialite">Politique de confidentialité</a>
          </div>
        </div>
      </footer>
  );
}