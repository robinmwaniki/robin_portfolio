# Robin Mwaniki — Developer Portfolio

A responsive personal portfolio website presenting Robin Mwaniki's software development background, technical skills, selected projects and contact information. The site is built with plain HTML, CSS and vanilla JavaScript, with no frontend framework or build step.

## Features

- Responsive portfolio layout with About, Capabilities, Skills, Projects, Engineering Process, Experience, GitHub and Contact sections.
- Accessible featured-project filters for backend systems, platforms and web applications.
- Light and dark themes, including saved theme preference and system-theme support.
- Mobile navigation and scroll-progress indicator.
- Scroll-triggered reveal animations and page-loading transition.
- Animated Java / Spring Boot code example with a replay control. The code panel is illustrative and does not execute Java.
- GitHub profile statistics and recent public repositories loaded from the GitHub public API.
- Terminal-style interactive section.
- Dedicated project case studies with architecture summaries, implementation decisions, development status and source repository links.
- Direct contact and opportunity links; add a current CV PDF under `assets/` before restoring a CV download link.
- Web3Forms contact form interface (submission credentials and delivery should be verified on the deployed domain).
- Page-specific SEO metadata, canonical URLs, Open Graph and Twitter cards for the homepage and case studies, plus Person and CreativeWork structured data.\n- XML sitemap covering the homepage and all featured case-study pages, referenced by `robots.txt`.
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

## Branching and delivery workflow

The repository uses a development-first workflow so unfinished work does not reach the live portfolio.

- **`develop`** is the integration branch. Portfolio changes are developed here and validated by GitHub Actions.
- **Feature branches** should be created from `develop`, then submitted as pull requests targeting `develop`.
- **`main`** is the intended production branch. Once the portfolio is complete, a promotion pull request will be opened from `develop` to `main`.
- The production promotion must be reviewed and approved before it is merged. Vercel should deploy production from `main`; preview deployments can be used to review development work.
- Do not push unfinished changes directly to the production branch.

**Repository configuration check:** the GitHub branch listing available during this update showed `master` and the previous feature branch, but did not show `main`. Before the final production promotion, verify the actual default branch and Vercel Production Branch setting, then align the repository to the agreed `main` production-branch convention.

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
├── project-case-study.css # Responsive styling for project detail pages
├── projects/        # Dedicated project case-study pages
├── 404.html         # Custom not-found page (if present)
├── assets/          # CV and other static assets (if present)
├── robots.txt       # Crawler instructions (if present)
├── sitemap.xml      # Sitemap (if present)
└── README.md
```

The profile image and favicon are stored at the repository root. A CV PDF is not currently included, so the page uses contact links instead of a broken download link.

## Configuration Notes

- **Portfolio URL:** The canonical URL and social preview metadata in `index.html` currently use `https://robin-portfolio.vercel.app/`. Update these values, along with `sitemap.xml`, if the production domain changes.
- **GitHub integration:** The page requests public profile and repository information for the GitHub username `robinmwaniki`. GitHub API rate limits may temporarily prevent the data from loading.
- **Contact form:** Test the form on the deployed site and confirm its configured submission provider and destination before relying on it for messages.
- **Java animation:** The code display is a frontend typing animation for demonstration; it is not a Java runtime or API connection.
- **External assets:** Google Fonts and Font Awesome are loaded from external CDNs and therefore require an internet connection.

## Project case studies

Each featured project links to a dedicated case-study page. The pages distinguish implemented foundations from work still in progress and link directly to source repositories.

- `projects/faceattend.html`
- `projects/employee-management-system.html`
- `projects/student-finance-manager.html`

## Featured project notes

- FaceAttend is shown as an in-development platform foundation. Its repositories currently document the backend, kiosk UI and recognition-service boundaries; camera capture, biometric matching and attendance submission are not presented as complete features.
- Employee Management System highlights the Spring Boot backend and role-based access work.
- Student Finance Manager is described as an evolving application, including its Laravel/PostgreSQL migration direction.

## Deploy on Vercel

1. Import `robinmwaniki/robin_portfolio` into Vercel.
2. Select **Other** as the Framework Preset.
3. Leave the Build Command empty.
4. Set the Output Directory to `.`.
5. Keep the Root Directory as `./` and deploy.
6. Configure `main` as the Production Branch after confirming that the branch exists in GitHub. Use preview deployments for changes on `develop`.

Because this is a static site, no server-side environment variables are required by the current frontend files.

## Author

**Robin Mwaniki**  
[GitHub Profile](https://github.com/robinmwaniki) · [Repository](https://github.com/robinmwaniki/robin_portfolio)
