# Ramson’s portfolio

Serve this folder with a static web server to preview the draggable 3D model. Opening `index.html` directly from disk shows a still preview in browsers that block local modules. The site uses plain HTML, CSS, and JavaScript and needs no build step.

## Edit portfolio content

- **Résumé and contact links** are in `portfolioProfile` at the top of `projects.js`. Use a public URL or a local file path for the résumé, an email address for the email, and full URLs for GitHub and LinkedIn. Leave unavailable values as `null`.
- **Case studies and project cards** share the `projects` array in `projects.js`. Cards appear in array order. Add an image with its natural dimensions and descriptive alt text, or use `image: null`. Only add project links that are ready to share.
- **New case study pages** can start from an existing HTML file in `projects/`. Update the page title, description, and `data-case-study` slug, then give the new entry its page path in `projects.js`.
- **Homepage introduction and profile** are in `index.html` and `about.html`, respectively. Design and motion tokens are at the top of `styles.css`.

## Images and fonts

- The site uses application screenshots for the project cards and case studies. The Last Shot image shows its main menu from a local run.
- The original laptop is `assets/hero-laptop.glb`, with Ramson’s name rendered in Geist on the screen. The portfolio bundles Google’s Model Viewer runtime and its Apache 2.0 license in `assets/`.
- The contact illustration in `assets/contact-envelope.webp` was generated with ImageGen from a prompt for a graphite envelope, a cream letter, and amber edge lighting.
- Geist, Geist Mono, and Hanken Grotesk are hosted locally. Their font licenses are in `assets/`.
