import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const clientScript = readFileSync(resolve(root, 'script.js'), 'utf8');
const requiredIds = ['home', 'about', 'services', 'skills', 'projects', 'process', 'experience', 'contact'];
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const idSet = new Set(ids);
const errors = [];

for (const id of requiredIds) {
  if (!idSet.has(id)) errors.push('Missing required section id: #' + id);
}

const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
for (const id of new Set(duplicates)) errors.push('Duplicate HTML id: ' + id);

const imageTags = [...html.matchAll(/<img\\b[^>]*>/gi)].map((match) => match[0]);
for (const image of imageTags) {
  if (!/\\balt=[\"'][^\"']*[\"']/i.test(image)) errors.push('Every content image must have an alt attribute.');
}
const profileImage = imageTags.find((image) => image.includes('class="profile-image"'));
if (!profileImage || !profileImage.includes('fetchpriority="high"') || !profileImage.includes('decoding="async"')) {
  errors.push('The above-the-fold profile image must prioritize fetching and decode asynchronously.');
}

const references = [...html.matchAll(/\b(?:href|src)=["']([^"']*)["']/g)].map((match) => match[1]);
for (const reference of references) {
  if (!reference) {
    errors.push('Found an empty href/src attribute.');
    continue;
  }

  if (reference.startsWith('#')) {
    if (!idSet.has(reference.slice(1))) errors.push('Broken in-page link: ' + reference);
    continue;
  }

  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(reference)) continue;

  const localPath = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
  if (localPath && !existsSync(resolve(root, localPath))) {
    errors.push('Missing local asset: ' + reference);
  }
}

for (const requiredText of ['Robin Mwaniki', 'Spring Boot', 'FaceAttend', 'Employee Management System']) {
  if (!html.includes(requiredText)) errors.push('Missing expected portfolio content: ' + requiredText);
}


const filterButtons = [...html.matchAll(/data-project-filter="([^"]+)"/g)].map((match) => match[1]);
if (!clientScript.includes("const projectFilters = $$('[data-project-filter]')")) {
  errors.push('Project filters must use querySelectorAll through the $ helper.');
}
if (!/const projectCards = \$\$\(/.test(clientScript)) {
  errors.push('Project cards must use querySelectorAll through the $ helper.');
}
if (!clientScript.includes("const saved = readSavedTheme();") || !clientScript.includes("if (saved) return saved;")) {
  errors.push('The saved light/dark theme preference must take precedence during initialization.');
}
const projectCategories = [...html.matchAll(/data-project-category="([^"]+)"/g)].map((match) => match[1]);
const allowedCategories = new Set(['platform', 'backend', 'web-app']);

if (!html.includes('<main id="main-content">')) errors.push('Main content needs a stable target for keyboard skip navigation.');
if (!html.includes('<a class="skip-link" href="#main-content">Skip to main content</a>')) {
  errors.push('A visible-on-focus skip link must be available before the page content.');
}
if (!html.includes('id="projectFilterStatus"')) errors.push('Missing live project-filter status region.');
if (!/id="senderName"[^>]*autocomplete="name"/.test(html)) {
  errors.push('Contact name field must support browser name autofill.');
}
if (!/id="senderEmail"[^>]*autocomplete="email"/.test(html)) {
  errors.push('Contact email field must support browser email autofill.');
}
if (!html.includes('aria-controls="navLinks"')) errors.push('Mobile navigation toggle must identify its controlled navigation element.');
if (!html.includes('aria-expanded="false"')) errors.push('Mobile navigation toggle must expose its collapsed state.');
if (!clientScript.includes("event.key !== 'Escape'")) errors.push('Mobile navigation must support Escape-key dismissal.');
if (!clientScript.includes("menuToggle?.focus()")) errors.push('Escape-key dismissal must return focus to the navigation toggle.');
if (!clientScript.includes("window.matchMedia('(prefers-reduced-motion: reduce)')")) {
  errors.push('JavaScript interactions must detect the reduced-motion preference.');
}
if (!clientScript.includes("if (motionPreference.matches) {") || !clientScript.includes("codeTarget.textContent = code;")) {
  errors.push('The animated code example must render immediately when reduced motion is enabled.');
}
if (!clientScript.includes('completeCodeForReducedMotion')) {
  errors.push('The code animation must stop if reduced motion is enabled while the page is open.');
}
if (!clientScript.includes("if (!motionPreference.matches) window.setTimeout(hideLoader, 1800);")) {
  errors.push('The loading-screen delay must be skipped when reduced motion is enabled.');
}
if (!html.includes('aria-label="Filter projects by category"')) errors.push('Project filters need an accessible group label.');
if (filterButtons.length !== 4 || !filterButtons.includes('all')) {
  errors.push('Expected four project filter buttons, including the all-projects filter.');
}
if (projectCategories.length !== 3) errors.push('Expected three featured project cards with filter categories.');
for (const category of projectCategories) {
  if (!allowedCategories.has(category)) errors.push('Unknown project category: ' + category);
}

const caseStudyPages = [
  'projects/faceattend.html',
  'projects/employee-management-system.html',
  'projects/student-finance-manager.html'
];
for (const page of caseStudyPages) {
  const pagePath = resolve(root, page);
  if (!existsSync(pagePath)) {
    errors.push('Missing project case-study page: ' + page);
    continue;
  }
  const pageHtml = readFileSync(pagePath, 'utf8');
  if (!pageHtml.toLowerCase().includes('<!doctype html>')) errors.push('Invalid HTML document: ' + page);
  if (!/<h1\b/.test(pageHtml)) errors.push('Missing primary heading: ' + page);
  if (!pageHtml.includes('<main id="main-content"')) errors.push('Case study main landmark needs a skip-navigation target: ' + page);
  if (!pageHtml.includes('<a class="skip-link" href="#main-content">Skip to main content</a>')) {
    errors.push('Case study needs a keyboard skip link before the page content: ' + page);
  }
  if (!pageHtml.includes('architecture-list') || !pageHtml.includes('case-repo-list')) {
    errors.push('Case study is missing architecture or repository details: ' + page);
  }
  const canonical = pageHtml.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonical) errors.push('Missing canonical URL: ' + page);
  if (!pageHtml.includes('property="og:title"') || !pageHtml.includes('property="og:description"') || !pageHtml.includes('property="og:image"')) {
    errors.push('Missing Open Graph title, description or image: ' + page);
  }
  if (!pageHtml.includes('name="twitter:card"') || !pageHtml.includes('name="twitter:image"')) {
    errors.push('Missing Twitter card metadata: ' + page);
  }
  if (!pageHtml.includes('"@type":"CreativeWork"')) errors.push('Missing CreativeWork structured data: ' + page);
  if (!html.includes('href="' + page + '"')) errors.push('Missing homepage link to case study: ' + page);
}

const sitemapPath = resolve(root, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  errors.push('Missing sitemap.xml.');
} else {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  for (const url of ['https://robin-portfolio.vercel.app/', ...caseStudyPages.map((page) => 'https://robin-portfolio.vercel.app/' + page)]) {
    if (!sitemap.includes('<loc>' + url + '</loc>')) errors.push('Sitemap is missing URL: ' + url);
  }
}

if (errors.length) {
  console.error('Portfolio validation failed:');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  console.log('Portfolio validation passed: required sections, unique IDs, links and local assets are present.');
}
