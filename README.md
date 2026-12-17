# Nicole Danielle Morano Memorial Fund

A memorial website and a dedicated instruction-request page built with HTML, CSS and JavaScript. No build step, database or payment collection is required. Instruction requests send a preset email through EmailJS.

## Preview and edit

Open `index.html` in a browser to preview locally. All styles and scripts are local; no font downloads are required.

- `index.html`: memorial text, sections, photo placeholders and sharing metadata.
- `styles.css`: colors, typography, spacing, cards and responsive layouts.
- `site-config.js`: contribution URLs, contact email, approved check payee and EmailJS public configuration.
- `script.js`: activates configured links and approved check instructions.
- `request.html`, `request.css`, `request.js`: email/phone request form and EmailJS delivery.
- `emailjs-template.html`: backup of the preset email body saved in EmailJS.
- `SETUP.md`: outstanding links and EmailJS activation instructions.

## Design

Ivory `#FCF9F5` is the main background; white `#FFFFFF` is used for cards. Dusty rose `#A16B75`, soft blush `#EAD8DA`, charcoal `#423936` and taupe `#87756E` follow the brief. Dark rose `#80505B` is used for buttons and emphasis to improve text contrast. Muted body text uses `#70615B`.

Georgia provides elegant serif headings without a network request; Segoe UI/Arial provides readable body text. Change the `--serif` and `--sans` variables if you later choose to host Playfair Display, Cormorant Garamond, Open Sans or Lato font files.

Desktop: a two-column hero with an arched portrait, a paired family photo/story section, a full-width fund section, a two-column contribution grid, administration details and a blush closing panel. At 760px and below, the page becomes one column with the portrait above the memorial heading. Reduced-motion preferences disable smooth scrolling. Links and disclosure controls have visible keyboard focus.

## Add photographs

Create an `assets` folder and add optimized WebP or JPEG images. Replace each `.photo-placeholder` block with an `img` element; keep the surrounding figure and caption. Provide accurate alt text and image dimensions. Add `loading="lazy"` to the family photograph, but not the hero portrait. The CSS already styles both images.

## Publish later

### Share a draft with GitHub Pages

This static site is ready for GitHub Pages; `.nojekyll` lets Pages serve the files without Jekyll processing. Upload the site files to the repository and enable Pages from the branch containing `index.html`, using the repository root. All internal links are relative so the site works under a repository URL. The EmailJS template currently sends requests to the owner's test inbox.

The local folder does not yet have a GitHub remote. The repository connection and live draft URL still need to be completed after GitHub sign-in.

The site is prepared locally, not published. For a static host, upload the directory containing `index.html`; no build command is needed. For Cloudflare Pages, connect the family-owned repository and use its plain static HTML configuration. Use the directory containing `index.html` as the output directory. Connect the chosen domain using the host's domain setup and verify HTTPS before sharing it.

Before launch: populate the links, confirm check details, replace photo placeholders, and add absolute `og:url` and `og:image` metadata in `index.html` (plus descriptive `og:image:alt`). Use an approximately 1200 × 630 social preview image. Generate the memorial-card QR code only after the permanent domain resolves; test the printed code with a phone.

Review at phone and desktop widths, use the keyboard to navigate, test each outgoing link, submit a real test request to your inbox, and confirm delivery. Keep domain, hosting, EmailJS and repository access under family control. The template currently uses the owner's test inbox; change it to the confirmed representative address before launch.
