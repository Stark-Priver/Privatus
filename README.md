# Privatus Cosmas — Portfolio Website

A fully professional, mobile-first responsive personal portfolio built with **React + Vite**. Features smooth animations, particle backgrounds, Three.js wireframe visuals, and a disciplined dark design system.

## Tech Stack

- **React 19** + **Vite** — Fast dev environment and optimal builds
- **Framer Motion** — Scroll-triggered entrance animations
- **GSAP** — Advanced animation toolkit (available for extensions)
- **Three.js** (via `@react-three/fiber` + `@react-three/drei`) — 3D wireframe on desktop hero
- **tsparticles** — Particle network background
- **react-scroll** — Smooth in-page navigation
- **react-tilt** — 3D card tilt on desktop
- **react-countup** + **react-intersection-observer** — Animated stats on scroll
- **react-icons** — Icon library (Feather, Simple Icons, Material)

## Getting Started

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Fixed nav — hamburger drawer mobile, inline desktop
│   ├── Hero.jsx             # Full-viewport hero, typewriter, particles
│   ├── HeroThreeScene.jsx   # Lazy-loaded Three.js wireframe (desktop only)
│   ├── About.jsx            # Bio, avatar, personal stats
│   ├── Skills.jsx           # Skill clusters with animated SVG rings
│   ├── FlutterStrip.jsx     # Infinite CSS marquee Flutter highlight
│   ├── Experience.jsx       # Timeline — left-aligned mobile, alternating desktop
│   ├── Projects.jsx         # Card grid with tech badges and tilt
│   ├── Education.jsx        # Education cards
│   ├── Contact.jsx          # Contact form + links
│   └── Footer.jsx           # Brand, social links, copyright
├── hooks/
│   └── useScrollAnimation.js # IntersectionObserver scroll-trigger hook
├── styles/
│   └── globals.css           # Design tokens, reset, mobile-first base styles
├── App.jsx                   # Root layout
└── main.jsx                  # Entry point
```

## Content Updates

- **Personal info**: Edit data directly in each component (bio in `About.jsx`, experience entries in `Experience.jsx`, projects in `Projects.jsx`, etc.)
- **Colors & typography**: All design tokens live in `src/styles/globals.css` as CSS custom properties
- **CV file**: Place your CV PDF as `public/Privatus_Cosmas_CV.pdf`
- **Avatar**: Replace the initials placeholder in `About.jsx` with an `<img>` tag

## Design System

| Token | Value |
|---|---|
| `--bg-primary` | `#0A0A0F` |
| `--bg-secondary` | `#0F0F1A` |
| `--accent-cyan` | `#00F5FF` |
| `--accent-violet` | `#7B2FFF` |
| `--flutter-gold` | `#FFD700` |
| Hero font | Syne 800 |
| Headings | Space Grotesk 600 |
| Body | Outfit 400 |
| Code/badges | JetBrains Mono 400 |

## Mobile Testing Checklist

- [ ] iPhone SE (375px) — no horizontal scroll, all text readable
- [ ] iPhone 14 (390px) — hero fullscreen, buttons tappable
- [ ] iPad (768px) — two-column layouts activate
- [ ] MacBook (1280px) — Three.js visible, tilt enabled
- [ ] Large desktop (1536px) — max-width containers centered
- [ ] Hamburger drawer opens/closes smoothly
- [ ] All touch targets minimum 48px
- [ ] `prefers-reduced-motion` disables animations

## Lighthouse Targets

| Metric | Target |
|---|---|
| Performance | 90+ |
| Accessibility | 92+ |
| Best Practices | 95+ |

## License

Personal portfolio — all rights reserved.
