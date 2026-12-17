# Emmanuel Nwakanma — Portfolio

React + Vite + Tailwind CSS v4. Dark, developer-focused, with a loading counter, scroll-reveal sections, a skills marquee, ⌘K quick nav and a cursor-follow "VIEW" bubble on project cards.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Deploy: push to GitHub → import the repo on Vercel (framework preset: Vite). No env vars needed.

## Edit content (no component changes needed)

| What | File |
| --- | --- |
| Name, headline, intro, email, socials, toolkit, marquee, "What's new" | `src/data/profile.js` |
| Experience & highlights rows | `src/data/experience.js` |
| Projects (add `live` / `repo` links as you deploy) | `src/data/projects.js` |
| Colours & fonts (change `--color-accent` to rebrand) | `src/index.css` → `@theme` |

**Photo:** drop a square-ish photo at `public/me.jpg`. It shows in grayscale and turns to colour on hover. Until then, an "EN" placeholder shows.

**Résumé:** set `resume` in `profile.js` to a CV link and "My Résumé" appears in the footer.

## Structure

```
src/
  App.jsx                 page layout + ⌘K shortcut
  data/                   all text content
  hooks/useReveal.js      blur-in on scroll (IntersectionObserver)
  hooks/useLagosTime.js   live footer clock
  components/
    Preloader  Navbar  CommandPalette  Hero  Marquee  About
    Highlights  Toolkit  Process  Projects  ProjectCard
    CursorBubble  Contact  Footer  ScrollTop  Reveal  SectionLabel
```

The contact form opens the visitor's mail app with the message prefilled. To receive messages directly, swap `handleSubmit` in `Contact.jsx` for Formspree or EmailJS.
