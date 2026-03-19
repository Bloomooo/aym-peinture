import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const DESTINATAIRE = 'aym.peinture@outlook.com';
const EXPEDITEUR   = 'AYM Peinture <contact@aym.peinture@outlook.com>';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prenom, nom, email, tel, service, message } = body;

    if (!prenom || !nom || !email || !message) {
      return NextResponse.json({ error: 'Champs requis manquants.' }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 });
    }

    // Email de notification interne
    await resend.emails.send({
      from: EXPEDITEUR,
      to: DESTINATAIRE,
      replyTo: email,
      subject: `Nouvelle demande de devis - ${prenom} ${nom}`,
      html: templateNotification({ prenom, nom, email, tel, service, message }),
    });

    // Email de confirmation au client
    await resend.emails.send({
      from: EXPEDITEUR,
      to: email,
      subject: 'AYM Peinture - Votre demande de devis a bien ete recue',
      html: templateConfirmation({ prenom, service }),
    });

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error('[API/contact] Erreur:', error);
    return NextResponse.json({ error: 'Erreur serveur. Veuillez reessayer ou nous appeler.' }, { status: 500 });
  }
}

function templateNotification({ prenom, nom, email, tel, service, message }: {
  prenom: string; nom: string; email: string; tel?: string; service?: string; message: string;
}) {
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>Nouvelle demande de devis</title></head>
<body style="margin:0;padding:0;background:#F5F7FA;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F7FA;padding:40px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

<tr><td style="background:#0B1F3A;border-radius:16px 16px 0 0;padding:32px 40px;text-align:center;">
  <p style="margin:0;font-size:28px;font-weight:700;color:#fff;letter-spacing:2px;">AYM <span style="color:#00B4D8;">Peinture</span></p>
  <p style="margin:8px 0 0;font-size:12px;color:rgba(255,255,255,0.5);letter-spacing:1px;text-transform:uppercase;">Nouvelle demande de devis</p>
</td></tr>

<tr><td style="background:#00B4D8;padding:14px 40px;text-align:center;">
  <p style="margin:0;font-size:14px;font-weight:700;color:#0B1F3A;">Un client souhaite obtenir un devis - repondez-lui rapidement !</p>
</td></tr>

<tr><td style="background:#fff;padding:40px;">
  <p style="margin:0 0 24px;font-size:15px;color:#2C3E50;line-height:1.7;">Bonjour,<br/>Vous avez recu une nouvelle demande de devis via votre site internet.</p>

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F7FA;border-radius:12px;margin-bottom:28px;">
  <tr><td style="padding:24px 28px;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #E1E8F0;width:130px;vertical-align:top;"><span style="font-size:13px;color:#6B7B8D;">Nom complet</span></td>
        <td style="padding:8px 0 8px 16px;border-bottom:1px solid #E1E8F0;"><span style="font-size:14px;font-weight:600;color:#0B1F3A;">${prenom} ${nom}</span></td>
      </tr>
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #E1E8F0;vertical-align:top;"><span style="font-size:13px;color:#6B7B8D;">Email</span></td>
        <td style="padding:8px 0 8px 16px;border-bottom:1px solid #E1E8F0;"><a href="mailto:${email}" style="font-size:14px;font-weight:600;color:#00B4D8;text-decoration:none;">${email}</a></td>
      </tr>
      ${tel ? `<tr>
        <td style="padding:8px 0;border-bottom:1px solid #E1E8F0;vertical-align:top;"><span style="font-size:13px;color:#6B7B8D;">Telephone</span></td>
        <td style="padding:8px 0 8px 16px;border-bottom:1px solid #E1E8F0;"><a href="tel:${tel}" style="font-size:14px;font-weight:600;color:#00B4D8;text-decoration:none;">${tel}</a></td>
      </tr>` : ''}
      ${service ? `<tr>
        <td style="padding:8px 0;vertical-align:top;"><span style="font-size:13px;color:#6B7B8D;">Prestation</span></td>
        <td style="padding:8px 0 8px 16px;"><span style="font-size:14px;font-weight:600;color:#0B1F3A;">${service}</span></td>
      </tr>` : ''}
    </table>
  </td></tr></table>

  <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#6B7B8D;text-transform:uppercase;letter-spacing:1px;">Message du client</p>
  <div style="background:#F5F7FA;border-left:4px solid #00B4D8;border-radius:0 8px 8px 0;padding:20px 24px;margin-bottom:32px;">
    <p style="margin:0;font-size:15px;color:#2C3E50;line-height:1.8;white-space:pre-wrap;">${message}</p>
  </div>

  <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
    <a href="mailto:${email}?subject=Votre demande de devis - AYM Peinture" style="display:inline-block;background:#00B4D8;color:#0B1F3A;font-size:15px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:8px;">Repondre au client &rarr;</a>
  </td></tr></table>
</td></tr>

<tr><td style="background:#0B1F3A;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;">
  <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.4);">AYM Peinture &middot; 4 Route De Banges, 74540 Alleves &middot; 06 51 62 14 81</p>
</td></tr>

</table></td></tr></table>
</body></html>`;
}

function templateConfirmation({ prenom, service }: { prenom: string; service?: string; }) {
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>Demande recue - AYM Peinture</title></head>
<body style="margin:0;padding:0;background:#F5F7FA;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F7FA;padding:40px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

<tr><td style="background:#0B1F3A;border-radius:16px 16px 0 0;padding:40px;text-align:center;">
  <p style="margin:0 0 4px;font-size:30px;font-weight:700;color:#fff;letter-spacing:2px;">AYM <span style="color:#00B4D8;">Peinture</span></p>
  <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.4);letter-spacing:1px;text-transform:uppercase;">Peintre en batiment &middot; Bassin annecien</p>
</td></tr>

<tr><td style="background:#00B4D8;padding:20px 40px;text-align:center;">
  <p style="margin:0;font-size:22px;color:#0B1F3A;">&#10003;</p>
  <p style="margin:4px 0 0;font-size:15px;font-weight:700;color:#0B1F3A;">Demande bien recue !</p>
</td></tr>

<tr><td style="background:#fff;padding:40px;">
  <h1 style="margin:0 0 16px;font-size:20px;font-weight:700;color:#0B1F3A;">Bonjour ${prenom},</h1>
  <p style="margin:0 0 24px;font-size:15px;color:#6B7B8D;line-height:1.8;">
    Merci de nous avoir contactes.
    ${service ? `Votre demande concernant <strong style="color:#0B1F3A;">${service}</strong> a ete transmise a notre equipe.` : 'Votre demande de devis a ete transmise a notre equipe.'}
    Nous vous repondrons dans les <strong style="color:#0B1F3A;">48 heures</strong>.
  </p>

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F7FA;border-radius:12px;margin-bottom:28px;">
  <tr><td style="padding:24px 28px;">
    <p style="margin:0 0 14px;font-size:12px;font-weight:700;color:#6B7B8D;text-transform:uppercase;letter-spacing:1px;">Pourquoi choisir AYM Peinture ?</p>
    <p style="margin:0 0 10px;font-size:14px;color:#2C3E50;"><span style="color:#00B4D8;font-weight:700;margin-right:8px;">&#10003;</span>Plus de 40 ans d'expertise familiale</p>
    <p style="margin:0 0 10px;font-size:14px;color:#2C3E50;"><span style="color:#00B4D8;font-weight:700;margin-right:8px;">&#10003;</span>Garantie decennale sur tous nos travaux</p>
    <p style="margin:0 0 10px;font-size:14px;color:#2C3E50;"><span style="color:#00B4D8;font-weight:700;margin-right:8px;">&#10003;</span>Devis precis et gratuit, sans engagement</p>
    <p style="margin:0;font-size:14px;color:#2C3E50;"><span style="color:#00B4D8;font-weight:700;margin-right:8px;">&#10003;</span>Intervention sur tout le bassin annecien</p>
  </td></tr></table>

  <table width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #E1E8F0;border-radius:12px;margin-bottom:32px;">
  <tr><td style="padding:24px 28px;">
    <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#0B1F3A;">Besoin d'une reponse rapide ?</p>
    <p style="margin:0 0 16px;font-size:14px;color:#6B7B8D;">Appelez-nous du lundi au samedi, de 9h a 19h.</p>
    <a href="tel:0651621481" style="display:inline-block;background:#0B1F3A;color:#fff;font-size:15px;font-weight:700;text-decoration:none;padding:12px 28px;border-radius:8px;">06 51 62 14 81</a>
  </td></tr></table>

  <p style="margin:0;font-size:14px;color:#6B7B8D;line-height:1.8;">A tres bientot,<br/><strong style="color:#0B1F3A;">L'equipe AYM Peinture</strong></p>
</td></tr>

<tr><td style="background:#0B1F3A;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;">
  <p style="margin:0 0 6px;font-size:12px;color:rgba(255,255,255,0.4);">AYM Peinture &middot; 4 Route De Banges, 74540 Alleves</p>
  <p style="margin:0;font-size:11px;color:rgba(255,255,255,0.25);">Vous recevez cet email car vous avez rempli le formulaire de contact sur notre site.</p>
</td></tr>

</table></td></tr></table>
</body></html>`;
}