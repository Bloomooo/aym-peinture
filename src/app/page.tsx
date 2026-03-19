'use client';

import Image from 'next/image';
import Portfolio from "@/app/Portfolio";
import ContactForm from "@/app/ContactForm";
import Navbar from "@/app/Navbar";
import Hero from "@/app/Hero";
import Footer from "@/app/Footer";
import Carousel from "@/app/Carousel";
import NextImage from "next/image";

/* ── SERVICES DATA ───────────────────────────── */
const services = [
  {
    featured: true,
    badge: 'Notre cœur de métier',
    title: 'Peinture intérieure & extérieure',
    desc: "De la préparation des supports aux finitions impeccables, nos peintres-décorateurs subliment chaque surface — murs, plafonds, boiseries, volets.",
    items: ['Peinture de pièces et appartements', 'Peinture de façades et volets', 'Revêtements décoratifs & effets'],
  },
  {
    title: 'Plâtrerie',
    desc: "La qualité d'une peinture repose d'abord sur la qualité du support. Nos artisans préparent et rénovent vos murs pour une surface lisse et homogène.",
    items: ['Rebouchage et enduits de lissage', 'Réparation de fissures', 'Cloisons et doublages'],
  },
  {
    title: "Ravalement de façade",
    desc: "Nettoyage, traitement, enduit, peinture — nous redonnons éclat et protection à vos façades tout en valorisant votre patrimoine immobilier.",
    items: ["Nettoyage haute pression", "Pose d'enduits & peintures de façade", 'Traitement des fissures et joints'],
  },
  {
    title: "Isolation par l'extérieur (ITE)",
    desc: "Améliorez le confort thermique de votre logement et réduisez vos factures d'énergie grâce à l'isolation thermique par l'extérieur.",
    items: ["Pose de panneaux isolants", "Enduit de finition armé", "Éligible aux aides MaPrimeRénov'"],
  },
];

const temoignages = [
  { initial: 'M', name: 'Marie-Claire V.', sub: 'Peinture intérieure · Annecy', quote: "Travail très soigné pour la peinture de notre maison. L'équipe est professionnelle, ponctuelle et vraiment à l'écoute. Le résultat est au-delà de nos attentes. Je recommande sans hésiter !" },
  { initial: 'T', name: 'Thomas R.', sub: 'Ravalement de façade · Saint-Jorioz', quote: "Ravalement de notre façade réalisé avec beaucoup de soin. Devis clair, délais respectés, et le rendu est magnifique. Une entreprise sérieuse qui honore la tradition du métier." },
  { initial: 'S', name: 'Sylvain & Élodie B.', sub: 'Isolation extérieure · Sevrier', quote: "AYM Peinture a réalisé notre ITE. Dossier MaPrimeRénov accompagné, chantier propre, finitions nickel. Notre maison a changé de visage et notre chauffage a baissé !" },
];

/* ── TRUST BAR ───────────────────────────────── */
function TrustBar() {
  const items = ['Garantie décennale', 'Entreprise familiale', 'Projets clé en main', 'Lun – Sam · 9h–19h', 'Bassin annécien'];
  return (
      <div className="trust-bar">
        <div className="container trust-inner">
          {items.map((label, i) => (
              <div key={i} style={{ display: 'contents' }}>
                {i > 0 && <div className="trust-sep" />}
                <div className="trust-item"><span>{label}</span></div>
              </div>
          ))}
        </div>
      </div>
  );
}

/* ── À PROPOS ────────────────────────────────── */
function APropos() {
  const valeurs = [
    { title: 'Garantie décennale', desc: 'Vos travaux couverts 10 ans contre tout défaut de mise en oeuvre.' },
    { title: 'Clé en main', desc: 'Un seul interlocuteur, une gestion intégrale de votre chantier.' },
    { title: 'Respect des délais', desc: 'Un planning précis, tenu du premier coup de pinceau à la livraison.' },
    { title: 'Travail soigné', desc: 'Matériaux sélectionnés, finitions précises, résultat durable.' },
  ];
  return (
      <section className="section apropos" id="apropos">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Notre histoire</p>
            <h2 className="section-title">Plus de 40 ans de passion pour le bel ouvrage</h2>
          </div>
          <div className="apropos-grid">
            <div className="apropos-visual">
              <div className="apropos-img-wrap">
                <NextImage src="/raval_facade.jpg" alt="Artisan peintre AYM Peinture" fill sizes="50vw" style={{ objectFit: 'cover' }} loading="lazy" />
                <div className="apropos-badge-floating">
                  <span className="badge-number">40+</span>
                  <span className="badge-label">Ans d&apos;expertise</span>
                </div>
              </div>
              <div className="apropos-img-small">
                <NextImage src="/3C1C598D-48B5-47E8-8F9D-7AD9BA84F83F.jpeg" alt="Finitions peinture de qualité" fill sizes="180px" style={{ objectFit: 'cover' }} loading="lazy" />
              </div>
            </div>
            <div className="apropos-content">
              <p className="apropos-lead">AYM Peinture, c&apos;est 40 ans de maîtrise technique, de finitions soignées et d&apos;exigence à chaque étape — du premier coup de pinceau jusqu&apos;à la livraison.</p>
              <p className="apropos-text">Implantée à Allèves, en Haute-Savoie, notre entreprise intervient sur l&apos;ensemble du bassin annécien pour des particuliers comme des professionnels. Chaque chantier est abordé avec la même exigence : rigueur, soin du détail et matériaux haut de gamme.</p>
              <p className="apropos-text">Chaque projet est pris en charge de A à Z. De la préparation des supports aux finitions impeccables, notre équipe assure tout, dans les délais convenus.</p>
              <div className="valeurs-grid">
                {valeurs.map((v, i) => (
                    <div key={i} className="valeur-card">
                      <div><strong>{v.title}</strong><p>{v.desc}</p></div>
                    </div>
                ))}
              </div>
              <div className="chiffres-cles">
                {[["40+", "Ans d'expertise"], ["10", "Ans de garantie"], ["100%", "Clé en main"]].map(([n, l]) => (
                    <div key={l} className="chiffre"><strong>{n}</strong><span>{l}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

/* ── SERVICES ────────────────────────────────── */
function Services() {
  return (
      <section className="section services" id="services">
        <div className="services-bg-accent" />
        <div className="container">
          <div className="section-header">
            <p className="section-label">Nos prestations</p>
            <h2 className="section-title">Tout ce dont vos murs ont besoin</h2>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
                <article key={i} className={`service-card${s.featured ? ' featured' : ''}`} tabIndex={0}>
                  {s.badge && <div className="service-badge-top">{s.badge}</div>}
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul className="service-list">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  <a href="#contact" className="service-link">Demander un devis →</a>
                </article>
            ))}
          </div>
          <div className="zone-bloc">
            <div className="zone-text">
              <strong>Zone d&apos;intervention</strong>
              <p>AYM Peinture intervient à <strong>Allèves, Saint-Jorioz, Annecy</strong> et sur l&apos;ensemble du bassin annécien (Haute-Savoie 74).</p>
            </div>
            <a href="#contact" className="btn btn-outline">Vérifier votre secteur</a>
          </div>
        </div>
      </section>
  );
}

/* ── CTA BANNER ──────────────────────────────── */
function CtaBanner() {
  return (
      <section className="cta-banner" aria-label="Appel à l'action">
        <div className="cta-bg">
          <Image src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1600&q=70&auto=format&fit=crop" alt="" fill aria-hidden="true" style={{ objectFit: 'cover', filter: 'saturate(0.6)' }} loading="lazy" />
          <div className="cta-overlay" />
        </div>
        <div className="container cta-content">
          <div className="cta-text">
            <h2>Votre projet mérite des mains expertes</h2>
            <p>Un premier rendez-vous sur place, un devis précis et gratuit sous 48h.</p>
          </div>
          <div className="cta-actions">
            <a href="#contact" className="btn btn-primary btn-lg">Demander mon devis</a>
            <a href="tel:0651621481" className="btn btn-ghost btn-lg">06 51 62 14 81</a>
          </div>
        </div>
      </section>
  );
}

/* ── TÉMOIGNAGES ─────────────────────────────── */
function Temoignages() {
  return (
      <section className="section temoignages">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Avis clients</p>
            <h2 className="section-title">Ils nous ont fait confiance</h2>
          </div>
          <div className="temoignages-track">
            {temoignages.map((t, i) => (
                <article key={i} className="temoignage-card">
                  <div className="stars" aria-label="5 étoiles sur 5">★★★★★</div>
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <footer>
                    <div className="temoignage-avatar" aria-hidden="true">{t.initial}</div>
                    <div><strong>{t.name}</strong><p>{t.sub}</p></div>
                  </footer>
                </article>
            ))}
          </div>
        </div>
      </section>
  );
}

/* ── CONTACT ─────────────────────────────────── */
function Contact() {
  return (
      <section className="section contact" id="contact">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Nous contacter</p>
            <h2 className="section-title">Parlons de votre projet</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-info-card">
                {[
                  { label: 'Téléphone', content: <a href="tel:0651621481">06 51 62 14 81</a> },
                  { label: 'Email', content: <a href="mailto:aym.peinture@outlook.com">aym.peinture@outlook.com</a> },
                  { label: 'Adresse', content: <p>4 Route De Banges<br />74540 Allèves, France</p> },
                  { label: 'Horaires', content: <p>Lundi – Samedi : 9h – 19h<br />Dimanche : Fermé</p> },
                ].map((item, i) => (
                    <div key={i} className="contact-item">
                      <div><strong>{item.label}</strong>{item.content}</div>
                    </div>
                ))}
              </div>
              <div className="map-placeholder">
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d434.3486211694968!2d6.065455042603906!3d45.76110385169324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2sfr!4v1773913692994!5m2!1sfr!2sfr"
                  width="100%" height="220" style={{border: 0}} allowFullScreen loading="lazy"
                        title="Localisation AYM Peinture"/>
              </div>
            </div>
            <ContactForm/>
          </div>
        </div>
      </section>
  );
}

/* ── PAGE ROOT ───────────────────────────────── */
export default function Home() {
  return (
      <>
        <Navbar/>
        <main>
          <Hero/>
          <TrustBar/>
          <APropos/>
          <Carousel />
          <Services/>
          <Portfolio />
          <CtaBanner />
          <Contact />
        </main>
        <Footer />
      </>
  );
}
