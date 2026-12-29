# Neuehaus

The homepage opens with the original film of The Affluence and two motion studies of the garden and sitting room. Court Villa, the separate interactive concept model, comes next. Studio, Architecture, Services, Design notes and Contact follow.

The homepage uses `studio.js` and `studio.css` with markup in `pages.js`. Films live under `assets/films/`. Each film loads on demand and pauses off screen. The gallery, search, menu and project details are available in the homepage experience. Direct links to the nine existing long-form pages still work. The 3D model uses WebGL 2 when available and renders the same geometry with `software.js` otherwise.

Run `npm start` with Node 18+ to build and preview on http://localhost:3000. Run `npm test` for syntax, build and static page checks. Netlify publishes `dist` after those checks. Set `SITE_URL` for canonical links and sitemap URLs. The default is https://neuehaus.in.

- Edit the page templates in `pages.js`, the project index in `data.js` and shared markup in `index.html`.
- The home page imports `building.js` on demand. Three.js and all three type families are hosted locally with their licenses. The fallback is a still rendered from the same model.
- The contact form prepares an email draft. It does not store submissions or send mail automatically.
- Browser checks should cover drag and keyboard rotation, reversible scroll, layers, plan, dusk, reduced motion, gallery filters and navigation, and the mobile menu.

## Court Villa explorer

On the homepage, scroll to separate the floors. Replay build animates a drawing, frame, walls, finishes and planting. Reduced motion skips autoplay. Replay or skip from the home stage. Explore 3D opens the same renderer in a full-window dialog. Drag or use left/right keys to turn, use + and - to zoom, 0 to reset and Escape to close. Details projects numbered markers onto the scene. Start tour advances through six stops at the visitor’s pace.

The frame is schematic. The cutting plane, line drawing and exploded assembly use the concept model and are not construction documents. Check all seven views at phone and desktop sizes when changing geometry.

## Release 2 · Light and finishes

Explore 3D includes five lighting studies from morning to night. Pair travertine, marble or concrete with oak, walnut, brass or glass screens. These settings are temporary. Reset or close the explorer to return to afternoon, travertine and oak. The sun paths and interior lighting are artistic approximations.

The pool uses a cached mirrored camera for exterior and exploded views. Water and foliage motion run only while the explorer is visible and reduced motion is off.

## Release 3 · Portfolio and project stories

The Work gallery supports Editorial, Cinematic, Spatial and Index layouts. The current layout and category are reflected in the URL. Open a photograph to save or remove it. Bookmarks use the asset path in browser storage and fall back to memory if storage is unavailable. Swipe or use arrow keys in the two slide layouts and the full-screen viewer.

The Affluence chapter links lead to the exterior, interiors and material details. Its enquiry link pre-fills an editable brief on the contact page. The overhead view is a project image, not a measured floor plan.

## Release 4 · Studio, services and enquiries

The studio and discipline templates live in practice.js. The engineering frame and interior furniture study illustrate design decisions. They are schematic. The four service pages link to an editable enquiry with the selected discipline.

The contact form prepares a draft entirely in the browser. The visitor chooses a recipient in WhatsApp or opens an email to the studio. There is no server-side submission. The Google Maps address search loads when the map is expanded.

## Release 5 · Motion and footer

On desktop, scrolling separates and reassembles Court Villa and moves through three photographs of The Affluence. Narrow screens and reduced-motion preferences use a native swipe strip. The project image transition uses browser view transitions where available.

The footer sculpture projects seventeen rotated elliptical plates onto a canvas. Drag horizontally, use the arrow buttons or focus the sculpture and use arrow keys, Home or End. It draws on approach and user input only. Back to top returns focus to the home link. The site remains silent.

## Release 6 · Delivery and checks

The build generates page-specific social previews, structured data and an image sitemap. Set SITE_URL to the production origin when changing domains. Keep a 640px-wide WebP in assets/small for every project photo. The full-screen viewer uses the originals.

The 3D viewer imports its renderer only when visible. Data Saver, limited memory, software graphics or an unavailable capability check keep the poster until Explore 3D is selected. A one-pixel worker probe returns a boolean and stores no device data. Two-finger zoom is scoped to the open viewer. Automatic resolution adjustment limits GPU work during slower frames.

Run npm test to check all ten documents, internal assets, social metadata, schema and page budgets. When deploying, compare /release.txt with the expected Git commit before treating a build as live.
