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

I am a Junior Software Developer based in Nairobi, Kenya, and a Computer Science diploma graduate from Zetech University. My experience includes building backend applications, REST APIs and practical business systems, with a focus on Java and Spring Boot. I also work with modern frontend technologies and PHP/Laravel.

## Technical skills

- **Languages:** Java, PHP, TypeScript, JavaScript, HTML5, CSS3
- **Frontend:** React
- **Backend:** Spring Boot, Laravel, REST APIs, Spring Data JPA
- **Databases:** PostgreSQL, MySQL
- **Testing:** JUnit, Postman
- **Build tools:** Maven
- **Tools:** Git, Docker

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
- SEO metadata, canonical URLs, Open Graph and Twitter sharing previews, structured data and an XML sitemap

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
│   ├── student-finance-manager.html
│   └── smart-attachment-platform.html
├── assets/
├── scripts/
│   └── validate-site.mjs
├── .github/
│   └── workflows/
└── README.md
```

## Deployment — Cloudflare Workers

The live portfolio is served from [robin-portfolio.robinmwaniki3.workers.dev](https://robin-portfolio.robinmwaniki3.workers.dev/). The site is static HTML, CSS and JavaScript and does not require a framework build step.

The Cloudflare Workers service is already configured for production. Before changing its deployment settings, verify the configured asset directory, production branch and preview behavior in the Cloudflare dashboard. Keep secrets out of browser-delivered files and keep canonical URLs, social-preview metadata, `robots.txt` and `sitemap.xml` aligned with the live URL.

The repository includes a source-controlled `wrangler.jsonc` configuration for the `robin-portfolio` Worker. It serves static assets from the repository root (`.`) and uses `404-page` handling for missing routes. The accompanying `.assetsignore` excludes repository metadata, workflows, scripts and documentation from the deployed asset bundle. This configuration documents the Worker asset layout; it does not replace verification of the Cloudflare dashboard's production branch, build settings or pull-request preview configuration. Do not use the retired Vercel URL.

## Quality checks

GitHub Actions validates JavaScript syntax and checks the portfolio's required sections, internal links, local assets, project case studies and SEO metadata.

## Contact

- **Email:** [robinmwaniki3@gmail.com](mailto:robinmwaniki3@gmail.com)
- **LinkedIn:** [linkedin.com/in/robin-mwaniki-a55598339](https://www.linkedin.com/in/robin-mwaniki-a55598339)
- **GitHub:** [github.com/robinmwaniki](https://github.com/robinmwaniki)
