# Robin Mwaniki — Developer Portfolio

Personal portfolio showcasing my software development background, technical skills and selected projects, with a focus on Java, Spring Boot and backend application development.

**Hosting target:** Cloudflare Pages (deployment pending)  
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
- Cloudflare Pages for static hosting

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

## Deployment — Cloudflare Pages

This is a static HTML, CSS and JavaScript site. It does not require a framework build step.

Recommended Cloudflare Pages settings:

- **Production branch:** `master` (publish production only after the portfolio is ready)
- **Preview branch:** `develop` (review changes without replacing production)
- **Build command:** leave blank
- **Build output directory:** `.` (repository root)
- **Root directory:** `/` (repository root)
- **Environment variables:** none required for the static site

Connect the GitHub repository to Cloudflare Pages and use the settings above. Add the final custom domain in Cloudflare Pages before restoring canonical URLs, absolute social-preview image URLs, and the production XML sitemap. Do not use the retired Vercel URL.

## Quality checks

GitHub Actions validates JavaScript syntax and checks the portfolio's required sections, internal links, local assets, project case studies and SEO metadata.

## Contact

- **Email:** [robinmwaniki3@gmail.com](mailto:robinmwaniki3@gmail.com)
- **LinkedIn:** [linkedin.com/in/robin-mwaniki-a55598339](https://www.linkedin.com/in/robin-mwaniki-a55598339)
- **GitHub:** [github.com/robinmwaniki](https://github.com/robinmwaniki)
