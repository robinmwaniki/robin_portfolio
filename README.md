# Robin Mwaniki — Developer Portfolio

<p align="center">
  <img src="profil.jpeg" alt="Robin Mwaniki — portfolio profile photograph" width="180" />
</p>

Personal portfolio showcasing my software development background, technical skills and selected projects, with a focus on Java, Spring Boot and backend application development.

**Live site:** [robin-portfolio.robinmwaniki3.workers.dev](https://robin-portfolio.robinmwaniki3.workers.dev/)  
**Hosting:** Cloudflare Workers  
**GitHub:** [robinmwaniki](https://github.com/robinmwaniki)  
**LinkedIn:** [Robin Mwaniki](https://www.linkedin.com/in/robin-mwaniki-a55598339)

## About

I am a software developer based in Nairobi, Kenya, with a Diploma in Computer Science from Zetech University. My current focus is building maintainable backend applications, REST APIs and practical business systems using Java and Spring Boot.

This repository contains the source code for my personal portfolio.

## Built with

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- GitHub REST API for public profile and repository information
- Cloudflare Workers for static-site delivery

## What the portfolio includes

- Responsive layout with light and dark themes
- Professional profile, skills and experience
- Selected software projects with dedicated case-study pages
- Project category filters
- Interactive portfolio terminal
- GitHub profile statistics and selected public repositories
- Contact links and a Web3Forms-powered contact form
- SEO metadata, social sharing previews and structured data (canonical URLs and sitemap are finalized after the production domain is configured)

## Featured projects

| Project | Focus | Current status |
|---|---|---|
| [FaceAttend](https://github.com/robinmwaniki/faceattend-backend) | Employee attendance platform with separate backend, kiosk frontend and recognition-service repositories | Foundation phase |
| [Employee Management System](https://github.com/robinmwaniki/employment-management-system) | Java, Spring Boot, JWT security and PostgreSQL | Active development |
| [Student Finance Manager](https://github.com/robinmwaniki/Student-finance-manager) | Student income, expenses, budgets and savings management | Modernisation in progress |

The case studies describe each project's scope and distinguish implemented work from planned or in-progress capabilities.

## Repository structure

```text
robin_portfolio/
├── index.html
├── style.css
├── script.js
├── project-case-study.css
├── projects/
│   ├── faceattend.html
│   ├── employee-management-system.html
│   └── student-finance-manager.html
├── assets/
├── scripts/
│   └── validate-site.mjs
├── .github/
│   └── workflows/
└── README.md
```

## Deployment — Cloudflare Workers

This is a static HTML, CSS and JavaScript site. It does not require a framework build step.

The production portfolio is currently served from the Cloudflare Workers URL above. The site is static HTML, CSS and JavaScript and does not require a framework build step. The deployed project uses the repository's static assets; configure the Worker/static-assets deployment in Cloudflare and keep production secrets out of the browser bundle.



- **Production branch:** `master` (publish production only after the portfolio is ready)
- **Preview branch:** `develop` (review changes without replacing production)
- **Build command:** leave blank
- **Build output directory:** `.` (repository root)
- **Root directory:** `/` (repository root)
- **Environment variables:** none required for the static site

If setting up a fresh deployment, verify the Cloudflare build/deployment configuration and production branch before publishing. Keep the live URL and canonical metadata synchronized. Do not use the retired Vercel URL.

## Quality checks

GitHub Actions validates JavaScript syntax and checks the portfolio's required sections, internal links, local assets, project case studies and SEO metadata.

## Contact

- **Email:** [robinmwaniki3@gmail.com](mailto:robinmwaniki3@gmail.com)
- **LinkedIn:** [linkedin.com/in/robin-mwaniki-a55598339](https://www.linkedin.com/in/robin-mwaniki-a55598339)
- **GitHub:** [github.com/robinmwaniki](https://github.com/robinmwaniki)
