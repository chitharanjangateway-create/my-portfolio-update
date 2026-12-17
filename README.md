<<<<<<< HEAD
# Chitharanjan B — Senior Full Stack Developer Portfolio

A modern, responsive personal portfolio built with React.js, JavaScript ES6+, Bootstrap 5, Bootstrap Icons, custom dark-glass CSS, and an Express + Nodemailer backend for contact form email delivery.

## Project Structure

```text
my-portfolio/
├── public/
│   └── resume.pdf
├── scripts/
│   ├── dev-full.js
│   └── generate-resume.js
├── server/
│   └── index.js
├── src/
│   ├── assets/
│   │   └── profile-placeholder.svg
│   ├── components/
│   │   ├── About.css / About.jsx
│   │   ├── Contact.css / Contact.jsx
│   │   ├── Education.css / Education.jsx
│   │   ├── Experience.css / Experience.jsx
│   │   ├── Footer.css / Footer.jsx
│   │   ├── Hero.css / Hero.jsx
│   │   ├── Navbar.css / Navbar.jsx
│   │   ├── Projects.css / Projects.jsx
│   │   └── Skills.css / Skills.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Setup & Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables for real email delivery:

Copy `.env.example` to `.env` and fill in your SMTP credentials (for example, a Gmail App Password):

```env
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
CONTACT_TO=chithu8682@gmail.com
```

> **Static hosting option:** If deploying the frontend statically (e.g., Vercel or Netlify without the Express server), set `VITE_CONTACT_ENDPOINT` in `.env` to a Formspree or Web3Forms endpoint.

## Running Locally

- **Frontend only:**

```bash
npm run dev
```

- **Backend contact API only:**

```bash
npm run server
```

- **Both frontend and backend together:**

```bash
npm run dev:full
```

- **Production build:**

```bash
npm run build
npm run preview
```
=======
# my-portfolio-update
>>>>>>> 7230cd29813d62aaf5e5c6f9cc3d0cd0a004c109
