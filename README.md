# Kirthika — Full Stack Developer Portfolio

A personal portfolio for **Kirthika**, a Full Stack Developer and B.Tech Information Technology student. Built with React and Vite, the site uses a dark modern visual direction with bento grids, glassmorphism cards, code-drawn decorations and scroll-reveal motion.

## Highlights

- **Dark modern + bento + glass UI** — 12-column bento layouts, glass cards, animated gradient background blobs, grid, noise and vignette.
- **Purposeful motion** — word/character hero text reveal, IntersectionObserver scroll reveals, skill-card cursor spotlight and icon bob, project image zoom on hover, and glowing contact button effects.
- **Accessible by default** — skip link, visible `:focus-visible` outlines, semantic landmarks, alt text, ≥44px touch targets, and a full `prefers-reduced-motion` fallback that shows all content immediately.
- **Responsive** — verified from 1440px desktop down to 280px mobile with no horizontal overflow.
- **Real content only** — live project, skills, education and contact details; no slider or dead links.

## Sections

- **Home** — introduction, portrait card with floating skill chips, role/education/current-focus tiles.
- **About Me** — journey, education and foundation cards.
- **Technical Skills** — HTML5, CSS3, React.js, Java, Figma, Git & GitHub, Canva.
- **Featured Projects** — Sevai Hub, Vita5, Customer Chatbot, Smart Mentis.
- **Education & Certifications** — Project Expo 2nd Prize, Java Programming, Python fundamentals, Customer Chatbot team project.
- **Get In Touch** — email button and links to GitHub, LinkedIn, Email and HackerRank.
- **Footer** — copyright and back-to-top control.

## Tech Stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- Hand-written CSS with custom properties (no CSS framework)
- Google Fonts (Sora + Inter) and Font Awesome 6 icons via CDN
- ESLint with `@eslint/js`, `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`

## Getting Started

Requires Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev       # start the development server
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

## Project Structure

```text
portfolio-react/
├── public/                 # favicon, project & credential images
├── src/
│   ├── assets/             # profile photo
│   ├── components/         # Background, Navbar, Hero, About, Skills,
│   │                       # Projects, Credentials, Contact, Footer, RevealText
│   ├── App.jsx             # page shell + scroll reveal controller
│   ├── index.css           # design tokens, base styles, buttons, reveal rules
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

`npm run build` outputs a static site to `dist/` that can be hosted on any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.).

## Contact

- GitHub: [kirthika20072005](https://github.com/kirthika20072005)
- LinkedIn: [Kirthika A](https://www.linkedin.com/in/kirthika-a-697898291/)
- HackerRank: [kirthikaboomika1](https://www.hackerrank.com/profile/kirthikaboomika1)
- Email: [kirthikaboomika000@gmail.com](mailto:kirthikaboomika000@gmail.com)
