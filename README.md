# Ramson’s portfolio

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript with locally hosted fonts and images, so it works without an install or build step. To host it, serve the files with the same folder structure.

## Edit portfolio content

- **Résumé and contact links** are in `portfolioProfile` at the top of `projects.js`. Use a public URL or a local file path for the résumé, an email address for the email, and full URLs for GitHub and LinkedIn. Leave unavailable values as `null`.
- **Case studies and project cards** share the `projects` array in `projects.js`. Cards appear in array order. Add an image with its natural dimensions and descriptive alt text, or use `image: null`. Only add project links that are ready to share.
- **New case study pages** can start from an existing HTML file in `projects/`. Update the page title, description, and `data-case-study` slug, then give the new entry its page path in `projects.js`.
- **Homepage introduction and bio** are in `index.html`. Design and motion tokens are at the top of `styles.css`.

## Images and fonts

- The site uses application screenshots for the project cards and case studies. The Laundry POS capture uses an empty session, with no shop or customer records shown.
- Geist, Geist Mono, and Hanken Grotesk are hosted locally. Their font licenses are in `assets/`.
