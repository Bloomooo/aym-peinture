'use client';

import { useState } from 'react';

type FormState = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
    const [state, setState] = useState<FormState>('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    const validate = (data: Record<string, string>) => {
        const errs: Record<string, string> = {};
        if (!data.prenom?.trim())  errs.prenom  = 'Champ requis';
        if (!data.nom?.trim())     errs.nom     = 'Champ requis';
        if (!data.email?.trim())   errs.email   = 'Email requis';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Email invalide';
        if (!data.message?.trim()) errs.message = 'Décrivez votre projet';
        if (!data.rgpd)            errs.rgpd    = 'Requis';
        return errs;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);

        const data: Record<string, string> = {
            prenom:  fd.get('prenom')  as string,
            nom:     fd.get('nom')     as string,
            email:   fd.get('email')   as string,
            tel:     fd.get('tel')     as string,
            service: fd.get('service') as string,
            message: fd.get('message') as string,
            rgpd:    fd.get('rgpd')    as string,
        };

        const errs = validate(data);
        if (Object.keys(errs).length > 0) {
            setFieldErrors(errs);
            return;
        }
        setFieldErrors({});
        setState('loading');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prenom:  data.prenom,
                    nom:     data.nom,
                    email:   data.email,
                    tel:     data.tel,
                    service: data.service,
                    message: data.message,
                }),
            });

            const json = await res.json();

            if (!res.ok) {
                throw new Error(json.error || 'Erreur serveur');
            }

            setState('success');
            form.reset();

        } catch (err: unknown) {
            setState('error');
            setErrorMsg(err instanceof Error ? err.message : 'Une erreur est survenue.');
        }
    };

    /* ── Succès ──────────────────────────────── */
    if (state === 'success') {
        return (
            <div className="contact-form">
                <div className="form-success">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <strong>Message envoyé !</strong>
                    <p>Nous vous répondrons dans les 48 heures.<br />Un email de confirmation vous a été envoyé.</p>
                    <button
                        onClick={() => setState('idle')}
                        className="btn btn-outline btn-sm"
                        style={{ marginTop: '1rem' }}
                    >
                        Envoyer une autre demande
                    </button>
                </div>
            </div>
        );
    }

    /* ── Formulaire ──────────────────────────── */
    const inputStyle = (field: string): React.CSSProperties =>
        fieldErrors[field] ? { borderColor: '#e53e3e' } : {};

    return (
        <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Formulaire de devis">

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="prenom">Prénom *</label>
                    <input type="text" id="prenom" name="prenom" placeholder="Jean" autoComplete="given-name" style={inputStyle('prenom')} />
                    {fieldErrors.prenom && <span style={{ color: '#e53e3e', fontSize: '0.78rem' }}>{fieldErrors.prenom}</span>}
                </div>
                <div className="form-group">
                    <label htmlFor="nom">Nom *</label>
                    <input type="text" id="nom" name="nom" placeholder="Dupont" autoComplete="family-name" style={inputStyle('nom')} />
                    {fieldErrors.nom && <span style={{ color: '#e53e3e', fontSize: '0.78rem' }}>{fieldErrors.nom}</span>}
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="email" id="email" name="email" placeholder="jean.dupont@email.com" autoComplete="email" style={inputStyle('email')} />
                {fieldErrors.email && <span style={{ color: '#e53e3e', fontSize: '0.78rem' }}>{fieldErrors.email}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="tel">Téléphone</label>
                <input type="tel" id="tel" name="tel" placeholder="06 12 34 56 78" autoComplete="tel" />
            </div>

            <div className="form-group">
                <label htmlFor="service">Type de prestation</label>
                <select id="service" name="service">
                    <option value="">Sélectionner une prestation</option>
                    <option>Peinture intérieure</option>
                    <option>Peinture extérieure</option>
                    <option>Plâtrerie</option>
                    <option>Ravalement de façade</option>
                    <option>Isolation par l&apos;extérieur (ITE)</option>
                    <option>Plusieurs prestations</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="message">Décrivez votre projet *</label>
                <textarea
                    id="message" name="message" rows={5}
                    placeholder="Surface approximative, type de bien (maison, appartement…), vos contraintes ou souhaits particuliers…"
                    style={inputStyle('message')}
                />
                {fieldErrors.message && <span style={{ color: '#e53e3e', fontSize: '0.78rem' }}>{fieldErrors.message}</span>}
            </div>

            <div className="form-check">
                <input type="checkbox" id="rgpd" name="rgpd" />
                <label htmlFor="rgpd">
                    J&apos;accepte que mes informations soient utilisées pour traiter ma demande de devis. *
                    {fieldErrors.rgpd && <span style={{ color: '#e53e3e', fontSize: '0.78rem', display: 'block' }}>{fieldErrors.rgpd}</span>}
                </label>
            </div>

            {/* Erreur serveur */}
            {state === 'error' && (
                <div style={{ background: '#FFF5F5', border: '1px solid #FEB2B2', borderRadius: '8px', padding: '12px 16px', marginBottom: '1rem', fontSize: '0.88rem', color: '#C53030' }}>
                    ⚠️ {errorMsg} — ou appelez-nous directement au <a href="tel:0651621481" style={{ color: '#C53030', fontWeight: 700 }}>06 51 62 14 81</a>
                </div>
            )}

            <button
                type="submit"
                className="btn btn-primary btn-lg form-submit"
                disabled={state === 'loading'}
            >
        <span className="btn-text">
          {state === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande'}
        </span>
                {state !== 'loading' && <span className="btn-icon" aria-hidden="true">→</span>}
                {state === 'loading' && (
                    <span style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid rgba(0,0,0,0.2)', borderTopColor: '#0B1F3A', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                )}
            </button>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </form>
    );
}