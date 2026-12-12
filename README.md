# Robin Mwaniki — Developer Portfolio

<p align="center">
  <img src="profil.jpeg" alt="Robin Mwaniki" width="180" />
</p>

<p align="center">
  <strong>Junior Software Developer | Java &amp; Spring Boot</strong><br />
  Nairobi, Kenya
</p>

<p align="center">
  <a href="https://robin-portfolio.robinmwaniki3.workers.dev/">Visit the live portfolio</a>
  ·
  <a href="https://github.com/robinmwaniki">GitHub</a>
  ·
  <a href="https://www.linkedin.com/in/robin-mwaniki-a55598339">LinkedIn</a>
</p>

## About

I build maintainable backend applications, REST APIs and practical business systems. My primary engineering focus is Java, Spring Boot, relational databases, testing and secure application design.

This repository contains the source for my personal portfolio: a responsive static website built with HTML, CSS and vanilla JavaScript.

## Featured projects

| Project | Engineering focus | Source |
|---|---|---|
| **Employee Management System** | Role-based HR workflows, Java backend, React frontend and API gateway. | [Backend](https://github.com/robinmwaniki/employment-management-system) · [Frontend](https://github.com/robinmwaniki/ems_frontend) · [Gateway](https://github.com/robinmwaniki/ems-gateway) |
| **FaceAttend** | Kiosk-only employee attendance platform with a modular backend and separate recognition service. | [Backend](https://github.com/robinmwaniki/faceattend-backend) · [Frontend](https://github.com/robinmwaniki/faceattend-frontend) · [Recognition](https://github.com/robinmwaniki/faceattend-recognition) |
| **Student Finance Manager** | Income, expenses, budgets, savings and financial reporting. | [Repository](https://github.com/robinmwaniki/Student-finance-manager) |
| **Smart Attachment Platform** | Student placement, internship applications and supervision workflows. | [Backend](https://github.com/robinmwaniki/Smart-Attachment_-Internship-Management-Platform) · [Frontend](https://github.com/robinmwaniki/smart-attachment-frontend) |

Project case studies distinguish implemented functionality from planned or in-progress work.

## Built with

- HTML5 and semantic markup
- CSS3 with responsive layouts and light/dark themes
- Vanilla JavaScript (ES modules are not required)
- GitHub REST API for public profile and repository information
- Cloudflare Workers for hosting

## Portfolio features

- Responsive layout and accessible navigation.
- Light and dark themes with persisted preference.
- Project filters and dedicated project case studies.
- Skills, experience and backend engineering focus.
- Contact form and direct contact links.
- SEO metadata, structured data and social sharing metadata.
- Reduced-motion support and keyboard-accessible interactions.

## Deployment

**Production status:** Live

The production portfolio is hosted on **Cloudflare Workers**:

**[https://robin-portfolio.robinmwaniki3.workers.dev/](https://robin-portfolio.robinmwaniki3.workers.dev/)**

The site is a static HTML, CSS and JavaScript application. There is no frontend framework build step. Keep production deployment settings and secrets in Cloudflare; do not commit credentials or deployment tokens.

## Quality checks

The repository includes static validation for JavaScript syntax, required page sections, internal links, local assets, case-study pages, accessibility hooks and SEO metadata.

Run the checks from the repository root:

```bash
node --check script.js
node scripts/validate-site.mjs
```

## Repository structure

```text
.
├── index.html
├── style.css
├── script.js
├── profil.jpeg
├── projects/
│   ├── employee-management-system.html
│   ├── faceattend.html
│   └── student-finance-manager.html
├── scripts/
│   └── validate-site.mjs
└── .github/
    └── workflows/
        └── portfolio-checks.yml
```

## Contact

- **Email:** [robinmwaniki3@gmail.com](mailto:robinmwaniki3@gmail.com)
- **LinkedIn:** [Robin Mwaniki](https://www.linkedin.com/in/robin-mwaniki-a55598339)
- **GitHub:** [robinmwaniki](https://github.com/robinmwaniki)
