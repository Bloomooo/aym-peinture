# AYM Peinture – Next.js 14 (App Router)

## 📁 Structure du projet

```
src/
├── app/
│   ├── layout.tsx          ← Metadata SEO + HTML root
│   ├── page.tsx            ← Page principale (toutes les sections)
│   ├── globals.css         ← Design system complet
│   └── api/
│       └── contact/
│           └── route.ts    ← Route API email (à configurer)
└── components/
    ├── Navbar.tsx           ← Navbar fixe + menu burger (client)
    ├── Hero.tsx             ← Section hero avec Next/Image
    ├── Portfolio.tsx        ← Galerie filtrable (client)
    ├── ContactForm.tsx      ← Formulaire avec validation (client)
    └── Footer.tsx           ← Footer
```

---

## 🚀 Installation et lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev
# → http://localhost:3000

# 3. Build de production
npm run build
npm run start
```

---

## 📧 Configurer l'envoi d'emails (formulaire de contact)

### Option recommandée : Resend

```bash
npm install resend
```

Créez un compte sur https://resend.com, vérifiez votre domaine, puis :

1. Créez `.env.local` :
```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
```

2. Décommentez le bloc Resend dans `src/app/api/contact/route.ts`

3. Dans `ContactForm.tsx`, remplacez le `setTimeout` par :
```ts
const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ prenom, nom, email, tel, service, message }),
});
if (!res.ok) throw new Error('Erreur envoi');
```

---

## 🌐 Déploiement sur Vercel (recommandé, gratuit)

```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Déployer
vercel

# 3. Ajouter les variables d'environnement dans le dashboard Vercel
# Settings → Environment Variables → RESEND_API_KEY
```

Ou directement depuis GitHub :
1. Pushez le projet sur GitHub
2. Importez-le sur https://vercel.com/new
3. Ajoutez les variables d'env dans les réglages
4. ✅ Déployé automatiquement à chaque push !

---

## 🔧 Personnalisation rapide

| Quoi modifier | Fichier |
|---|---|
| Couleurs, fonts, espacements | `globals.css` (:root variables) |
| Coordonnées, textes | `page.tsx` |
| Services | `page.tsx` → tableau `services` |
| Projets portfolio | `Portfolio.tsx` → tableau `projects` |
| Témoignages | `page.tsx` → tableau `temoignages` |
| SEO (title, description) | `layout.tsx` → `metadata` |
| Envoi d'email | `api/contact/route.ts` |

---

## ✅ Fonctionnalités Next.js utilisées

- **App Router** (Next.js 14)
- **`next/image`** – Optimisation automatique des images (lazy loading, formats modernes WebP/AVIF)
- **`next/font`** – (optionnel, remplace le `<link>` Google Fonts pour de meilleures performances)
- **Metadata API** – SEO complet (title, description, OpenGraph)
- **Route Handler** – API endpoint `/api/contact` pour les emails
- **Server Components** par défaut, `'use client'` uniquement où nécessaire (Navbar, Portfolio, ContactForm)
- **TypeScript** strict

---

## ⚡ Performances

- Images optimisées via `next/image` (WebP automatique, lazy loading natif)
- Composants serveur par défaut (moins de JS envoyé au client)
- CSS global sans librairie externe → chargement instantané
- Scroll reveal léger via IntersectionObserver (pas de librairie JS)

---

© AYM Peinture – Allèves (74540)
