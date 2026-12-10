# Melvin Tabitha — Portfolio

Personal portfolio of **Melvin Tabitha**, a software developer based in Kenya. Built as a static site with vanilla HTML, CSS and JavaScript. No frameworks, no build step. The site opens the same way whether you serve it over HTTP or just double-click `index.html`.

Live site: https://melvintabitha.vercel.app/

## What's inside

- A landing page with the usual sections: hero, projects, skills, services, about, CV and contact.
- Case-study pages for selected projects (Anga Weather, StudyBuddy).
- A `/projects` index page.
- A custom 404 page.
- A `cv/` folder with a CV and a one-page resume (both PDF, locked against editing), shown in a viewer page with Back to portfolio and Download buttons.
- SEO basics: canonical URL, sitemap, robots, structured data, Open Graph tags.

## Features

- **Light and dark themes.** Light by default. The chosen theme is applied before paint (so no flash) and stored in `localStorage`.
- **Responsive layout.** Mobile nav drawer at narrow widths. Grids reflow down to 320px without horizontal overflow.
- **Editorial design.** Ivory and blush grounds, plum and amber accents, Playfair Display headings over DM Sans (all fonts self-hosted), an arched hero portrait and scroll-reveal motion.
- **Procedural keyboard-click sound.** Plays only while you type in the terminal, one click per key, generated with the Web Audio API. No audio files loaded.
- **Accessible defaults.** Skip-link, semantic landmarks, visible focus states, ARIA on interactive controls, `prefers-reduced-motion` respected for animations.

## Tech stack

- HTML5
- CSS3 (custom properties, grid, container queries where useful, no preprocessors)
- Vanilla JavaScript (ES2020, no bundler)
- Deployed on Vercel

## Project structure

```
.
├── index.html              # Home
├── 404.html                # Not-found page
├── assets/                 # Favicon, fonts, images, OG image
├── css/
│   └── main.css            # Single stylesheet
├── js/
│   ├── main.js             # Theme toggle, nav, scroll reveal
│   ├── terminal.js         # Terminal panel behaviour, key-click sound
│   ├── cv-viewer.js        # Renders the CV/resume pages (PDF.js)
│   ├── carousel.js         # Sideways rows for Skills, Services, Certifications, Events
│   ├── events-data.js      # Events & Experiences content: add an event here
│   ├── events.js           # Builds the event cards and the photo/video viewer
│   └── certificates.js     # Certificate viewer for the Certifications section
├── projects/
│   ├── index.html          # Projects index
│   ├── anga-weather/       # Case study: Anga Weather
│   └── studybuddy/         # Case study: StudyBuddy
├── cv/
│   ├── index.html          # CV / resume viewer (?doc=cv or ?doc=resume)
│   ├── Melvin-Tabitha-CV.pdf
│   └── Melvin-Tabitha-Resume.pdf
├── tools/
│   └── generate_cv.py      # Builds both PDFs in cv/ (ReportLab; not deployed)
├── robots.txt
├── sitemap.xml
└── vercel.json             # Headers, cache rules, routing
```

## Running locally

The site is fully static, so there is nothing to install.

**Option 1: open the file directly.** Double-click `index.html`. Works offline.

**Option 2: a tiny local server (recommended for testing routes).**

```bash
# Python 3
python -m http.server 8000

# Node (if you have it)
npx serve .
```

Then visit `http://localhost:8000`.

## Deployment

The repository is wired for Vercel. The `vercel.json` file sets:

- Clean URLs and trailing slashes
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
- A one-year immutable cache on `/assets/*`

Any static host (GitHub Pages, Netlify, Cloudflare Pages) will work equally well.

## Browser support

Tested on current Chrome, Firefox, Safari and Edge. Degrades gracefully on older browsers: themes, layout and content work without JavaScript; the reveal animations and sound engine are progressive enhancements.

## Contact

- Site: https://melvintabitha.vercel.app/
- GitHub: https://github.com/MelvinTabitha738
- LinkedIn: https://www.linkedin.com/in/melvin-tabitha-5abb782a2/

## License

Code in this repository is released under the MIT License. The written content, CV, resume and personal branding (name, photographs, logos) are not covered by that license and remain the property of Melvin Tabitha.
