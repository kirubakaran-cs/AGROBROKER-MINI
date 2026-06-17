# Developer Portfolio

A fully static, single-page developer portfolio built with React + TypeScript + Vite + Tailwind CSS.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Customise your content

Open **`src/data/index.ts`** — it is the only file you need to edit.

| Section | What to change |
|---|---|
| `personalInfo` | Your name, email, GitHub, LinkedIn, location, bio |
| `about.paragraphs` | The three bio paragraphs |
| `about.traits` | Four trait cards (icon, colour, title, description) |
| `about.stats` | Four stat boxes (value + label) |
| `techStack` | Pills shown in the hero section |
| `skills` | Each skill with category and proficiency level |
| `skillIconMap` | Brand icon + colour for each skill name |
| `projects` | Title, description, links, tech tags |
| `certifications` | Name, issuer, date, description, credential link |
| `experiences` | Work history (hidden from nav; re-enable when ready) |

## Adding images

**Profile photo**
1. Drop your photo as `public/profile.jpg`
2. In `src/components/sections/Hero.tsx`, replace the initials `<div>` with:
   ```tsx
   <img src="/profile.jpg" alt="Your Name" className="w-full h-full object-cover" />
   ```

**Certificate images**
1. Drop the image in `public/certs/` — e.g. `public/certs/security-plus.png`
2. In `src/data/index.ts`, set `imageUrl: "/certs/security-plus.png"` on that cert entry

**Project screenshots**
1. Drop the image in `public/projects/` — e.g. `public/projects/devflow.png`
2. In `src/data/index.ts`, set `imageUrl: "/projects/devflow.png"` on that project entry

## Contact form (EmailJS)

The form uses [EmailJS](https://emailjs.com) to send emails without a server.

1. Create a free account at emailjs.com
2. Create a `.env.local` file:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx
   ```

## Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS v4
- Framer Motion (animations)
- Lucide React + React Icons (icons)
- EmailJS (contact form, no backend)

## Deploy

```bash
npm run build   # outputs to dist/
```

Upload the `dist/` folder to any static host:
- [Vercel](https://vercel.com) — connect your GitHub repo, zero config
- [Netlify](https://netlify.com) — drag and drop the `dist/` folder
- [GitHub Pages](https://pages.github.com) — push `dist/` to `gh-pages` branch
