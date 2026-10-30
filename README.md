[README.md](https://github.com/user-attachments/files/34180916/README.md)
# Robin Mwaniki — Portfolio

Static portfolio built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — main portfolio and SEO/social metadata
- `style.css` — responsive white/glass visual system and animations
- `script.js` — mobile navigation, reveal animations, animated Java code, GitHub API, terminal and form UX
- `404.html` — custom not-found page
- `assets/Robin-Mwaniki-CV.pdf` — downloadable CV (PDF)
- `assets/Robin-Mwaniki-CV.docx` — editable CV source
- `robots.txt`, `sitemap.xml` — basic crawler metadata

## Before deploying
1. Copy your existing `profil.jpeg` and `favicon.jpg` into the project root. They were referenced in the supplied HTML but were not included in the message attachment.
2. Confirm the Vercel project URL. If it differs from `https://robin-portfolio.vercel.app`, update the canonical URL, Open Graph URL/image, JSON-LD URL and `sitemap.xml`.
3. The contact form uses FormSubmit (`https://formsubmit.co/robinmwaniki3@gmail.com`). Submit a test message after deployment and activate the address using the confirmation email FormSubmit sends on first use. FormSubmit is a third-party service; delivery depends on its availability and its anti-spam checks.
4. GitHub repository and profile statistics are fetched from the public GitHub API. They may be rate-limited. The contribution calendar is loaded from a third-party chart service.
5. The Java code panel is a frontend animation demonstrating a small example controller. It does not execute Java code.

## Deploy on Vercel
Import the repository, choose Framework Preset `Other`, leave Build Command empty, and set Output Directory to `.`. Keep the Root Directory at `./`.
