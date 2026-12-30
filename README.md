# Pedro Pereira — Portfolio :page_with_curl:

### [LIVE](https://doubleppereira.github.io/)

Personal portfolio site for Pedro Pereira. Single-page React app that shows a career as a shelf of 3D software boxes, with an inline Cal.com booking embed.

## Current design

- **Style**: cool light grey page, one typeface (Archivo, using its width axis), violet `#5a48e8` accent.
- **Shelf**: every job in `resume.work` is a box on a shelf. Click a box, or use the arrow keys, to turn it and read about the job. Built with CSS 3D only, no library.
- **Box colour**: derived from the job's `Tech stack:` line. Violet for JavaScript/TypeScript, orange for C# with React, green for C#/.NET.
- **Box art**: the optional `art` field of each job picks a drawing from `src/Components/shelf/BoxArt.tsx`.
- **Sections**: Hero → Experience → About → Skills → Projects → Testimonials → Book a call (Cal.com inline) → Contact → Footer.
- **Data-driven**: every section renders from [`public/resumeData.json`](public/resumeData.json).

## Previous versions (for the nostalgic)

This repo was originally forked from [`nordicgiant2/react-nice-resume`](https://github.com/nordicgiant2/react-nice-resume), a Styleshout-derived CRA resume template. The earlier iteration of the site used:

- **`particles-bg`** — animated particle polygon background behind the hero
- **`react-reveal`** — `<Fade>` / `<Slide>` wrappers for section entrance animations
- **`react-responsive-carousel`** — testimonial slider
- **`react-medium-image-zoom`** — click-to-zoom project thumbnails
- **`@emailjs/browser`** — contact-form submission via EmailJS
- **jQuery + Styleshout CSS** (`public/css/*`, `public/js/*`) — layout grid, smooth-scroll, flexslider
- **`anix`** — lightweight animation helpers

All of those have been removed. The redesign replaces them with native React patterns (IntersectionObserver for reveals, pure CSS for motion, Cal.com for booking instead of a hand-rolled form).

## Run

### 1. Clone

```shell
git clone https://github.com/doubleppereira/doubleppereira.github.io
```

### 2. Install + start

```shell
yarn install
yarn start
```

### 3. Build

```shell
yarn build
```

## Configure

- **Copy / work history / skills / projects / testimonials** — edit `public/resumeData.json`.
- **Cal.com handle / event** — `main.calUsername` + `main.calEvent` in the same JSON (leave `calEvent` empty for the event-picker root page).
- **Accent color** — change `--accent` in `src/index.css`.
- **Profile photo** — replace `public/images/portrait.jpg`.
