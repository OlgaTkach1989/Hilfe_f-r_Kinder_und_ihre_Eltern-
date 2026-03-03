# Hilfe – KinderCoaching Website

Diese Website ist eine mehrseitige React/Vite-Anwendung (Startseite, Über uns, Kontakt) mit Kontaktformular und sicherem E-Mail-Versand über eine Serverless-API.

## Vorschau

### Desktop

![Startseite (Desktop)](docs/site-home-desktop.png)
![Über uns (Desktop)](docs/site-about-desktop.png)
![Kontakt (Desktop)](docs/site-contact-desktop.png)

### Mobile

![Startseite (Mobile)](docs/site-home-mobile.png)

### Zusätzliche Screenshots

![Gmail](docs/Gmail.png)
![Nachricht senden](docs/Nachricht%20senden.png)

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 4
- React Router 7
- Vercel Serverless Function (`/api/contact`)
- Resend (E-Mail-Versand)

## Projekt lokal starten

1. Abhängigkeiten installieren:

```bash
npm install
```

2. Lokale Umgebungsvariablen in `.env.local` setzen:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL="Website <onboarding@resend.dev>"
CONTACT_TO_EMAIL="dein@email.de"
```

3. Lokal mit Vercel Dev starten (wichtig für `/api/contact`):

```bash
npx vercel dev
```

Hinweis: `npm run dev` startet nur Vite und enthält keine Serverless-API.

## E-Mail-Versand (Kontaktformular)

Das Formular sendet an `POST /api/contact`.

Datei: `api/contact.ts`

Pflichtvariablen:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

### Typische Fehler

- `{"error":"Email service not configured"}`  
  Mindestens eine Env-Variable fehlt.

- `{"error":"Email provider rejected request"}`  
  Resend hat den Versand abgelehnt (meistens ungültige `FROM`-Adresse oder nicht verifizierte Domain).

## Vercel-Setup

Projekt verknüpfen:

```bash
npx vercel link
```

Env-Variablen setzen:

```bash
npx vercel env add RESEND_API_KEY
npx vercel env add CONTACT_FROM_EMAIL
npx vercel env add CONTACT_TO_EMAIL
```

Für lokale Entwicklung aus Vercel ziehen:

```bash
npx vercel env pull .env.local
```

## Deployment

Produktiv deployen:

```bash
npx vercel --prod
```

## Hinweise zu Resend

- Für schnelle Tests kann `onboarding@resend.dev` verwendet werden.
- Für produktiven Versand an beliebige Empfänger sollte eine eigene Domain bei Resend verifiziert werden.
- Danach `CONTACT_FROM_EMAIL` auf die eigene Domain setzen, z. B.:

```env
CONTACT_FROM_EMAIL="Website <no-reply@deine-domain.de>"
```
