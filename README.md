# Robin Mwaniki — Developer Portfolio

A responsive personal portfolio website presenting Robin Mwaniki's software development background, technical skills, selected projects and contact information. The site is built with plain HTML, CSS and vanilla JavaScript, with no frontend framework or build step.

## Features

- Responsive portfolio layout with About, Skills, Projects, Experience, GitHub and Contact sections.
- Light and dark themes, including saved theme preference and system-theme support.
- Mobile navigation and scroll-progress indicator.
- Scroll-triggered reveal animations and page-loading transition.
- Animated Java / Spring Boot code example with a replay control. The code panel is illustrative and does not execute Java.
- GitHub profile statistics and recent public repositories loaded from the GitHub public API.
- Terminal-style interactive section.
- Downloadable CV link.
- Contact form interface.
- SEO metadata, Open Graph and Twitter card metadata, and Person structured data.
- Custom not-found page and crawler files where included in the repository.
- Vercel Web Analytics integration.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Google Fonts: DM Sans, Space Grotesk and JetBrains Mono
- Font Awesome 6.5.2
- GitHub REST API (public profile and repository data)
- Vercel Web Analytics

## Run Locally

No Node.js installation or build command is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/robinmwaniki/robin_portfolio.git
   cd robin_portfolio
   ```

2. Start a local static server:

   ```bash
   python -m http.server 8000
   ```

3. Visit [http://localhost:8000](http://localhost:8000).

You can also open `index.html` directly in a browser, but a local server is recommended when testing browser features.

## Project Structure

The main application files are:

```text
robin_portfolio/
├── index.html       # Portfolio sections and SEO/social metadata
├── style.css        # Responsive styling, themes and animations
├── script.js        # Navigation, interactions, GitHub data and UI behaviour
├── 404.html         # Custom not-found page (if present)
├── assets/          # CV and other static assets (if present)
├── robots.txt       # Crawler instructions (if present)
├── sitemap.xml      # Sitemap (if present)
└── README.md
```

Some optional assets are referenced by the page, including the profile image, favicon and downloadable CV. Ensure those files exist at the referenced paths before deploying; otherwise the corresponding image, icon or download may not work.

## Configuration Notes

- **Portfolio URL:** The canonical URL and social preview metadata in `index.html` currently use `https://robin-portfolio.vercel.app/`. Update these values, along with `sitemap.xml`, if the production domain changes.
- **GitHub integration:** The page requests public profile and repository information for the GitHub username `robinmwaniki`. GitHub API rate limits may temporarily prevent the data from loading.
- **Contact form:** Test the form on the deployed site and confirm its configured submission provider and destination before relying on it for messages.
- **Java animation:** The code display is a frontend typing animation for demonstration; it is not a Java runtime or API connection.
- **External assets:** Google Fonts and Font Awesome are loaded from external CDNs and therefore require an internet connection.

## Deploy on Vercel

1. Import `robinmwaniki/robin_portfolio` into Vercel.
2. Select **Other** as the Framework Preset.
3. Leave the Build Command empty.
4. Set the Output Directory to `.`.
5. Keep the Root Directory as `./` and deploy.

Because this is a static site, no server-side environment variables are required by the current frontend files.

## Author

**Robin Mwaniki**  
[GitHub Profile](https://github.com/robinmwaniki) · [Repository](https://github.com/robinmwaniki/robin_portfolio)
