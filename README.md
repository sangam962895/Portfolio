# Sangam Kumar Gupta — Portfolio

A modern, responsive AI/ML Engineer portfolio built with **React + Vite + Tailwind CSS**.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

---

## 📧 EmailJS Setup

The contact form uses [EmailJS](https://www.emailjs.com/) to send emails without a backend.

**Keys are already configured in** `src/components/Contact.jsx`:
- **Public Key**: `TkrHslnThu8JPs9L7`
- **Service ID**: `service_dopw2yo`
- **Template ID**: Update `EMAILJS_TEMPLATE_ID` if your template ID differs from the public key

### EmailJS Template Variables
Your EmailJS template should use these variables:
- `{{from_name}}` — sender's name
- `{{from_email}}` — sender's email
- `{{message}}` — message body
- `{{to_name}}` — recipient name ("Sangam")

---

## ☁️ Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Set framework to **Vite**
5. Click Deploy ✅

### Build Settings (auto-detected):
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

---

## 📁 Project Structure

```
sangam-portfolio/
├── public/
│   ├── sangam.jpg              ← Profile photo
│   ├── Sangam_Kumar_Resume.pdf ← Resume PDF
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          ← Navigation + theme toggle
│   │   ├── Hero.jsx            ← Landing section
│   │   ├── About.jsx           ← About me
│   │   ├── Projects.jsx        ← Projects with demos
│   │   ├── Internship.jsx      ← Work experience
│   │   ├── Skills.jsx          ← Tech skills
│   │   ├── Certifications.jsx  ← Certificates
│   │   ├── GitHubStats.jsx     ← GitHub API stats
│   │   ├── Contact.jsx         ← Contact form (EmailJS)
│   │   ├── Footer.jsx          ← Footer
│   │   └── Loader.jsx          ← Loading screen
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── vercel.json
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## ✏️ Customization

| What to change | Where |
|---|---|
| Add YouTube link for Talk2Tube | `src/components/Projects.jsx` → `youtube` field |
| Update EmailJS template ID | `src/components/Contact.jsx` → `EMAILJS_TEMPLATE_ID` |
| Change profile photo | Replace `public/sangam.jpg` |
| Update resume | Replace `public/Sangam_Kumar_Resume.pdf` |

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Vite** — Build tool
- **Tailwind CSS** — Styling
- **EmailJS** — Contact form
- **GitHub Readme Stats** — GitHub stats cards

---

Built with ❤️ by Sangam Kumar Gupta
