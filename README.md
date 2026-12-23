# Neuehaus

The landing page presents Tide Pavilion, a concept model built from procedural geometry. It is separate from The Affluence, the residential project documented in the portfolio.

Run `npm start` with Node 18+ to build and preview on http://localhost:3000. Run `npm test` for syntax, build and static page checks. Netlify publishes `dist` after those checks. Set `SITE_URL` for canonical links and sitemap URLs. The default is https://neuehaus.in.

- Edit the page templates in `pages.js`, the project index in `data.js` and shared markup in `index.html`.
- The home page imports `building.js` on demand. Three.js and all three type families are hosted locally with their licenses. The fallback is a still rendered from the same model.
- The contact form prepares an email draft. It does not store submissions or send mail automatically.
- Browser checks should cover drag and keyboard rotation, reversible scroll, layers, plan, dusk, reduced motion, gallery filters and navigation, and the mobile menu.
