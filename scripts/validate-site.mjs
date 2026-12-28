import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const root = process.cwd();
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const clientScript = readFileSync(resolve(root, 'script.js'), 'utf8');
const stylesheet = readFileSync(resolve(root, 'style.css'), 'utf8');
const requiredIds = ['home', 'about', 'services', 'skills', 'projects', 'process', 'experience', 'contact'];
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const idSet = new Set(ids);
const errors = [];
const siteUrl = 'https://robin-portfolio.robinmwaniki3.workers.dev';

const backgroundAssets = [
  'assets/hero-tech-background.svg',
  'assets/section-network-background.svg',
  'assets/section-orbit-background.svg'
];
for (const asset of backgroundAssets) {
  if (!existsSync(resolve(root, asset))) errors.push('Missing portfolio background image: ' + asset);
  if (!stylesheet.includes('url("' + asset + '")')) errors.push('Background image is not referenced by the stylesheet: ' + asset);
}
if (!stylesheet.includes('.site-reatech-layout .hero::before')) errors.push('Hero background image layer is missing.');
if (!stylesheet.includes('@media (max-width: 760px)')) errors.push('Responsive background image rules are missing.');

for (const id of requiredIds) {
  if (!idSet.has(id)) errors.push('Missing required section id: #' + id);
}

const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
for (const id of new Set(duplicates)) errors.push('Duplicate HTML id: ' + id);

const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
for (const image of imageTags) {
  if (!/\balt=[\"'][^\"']*[\"']/i.test(image)) errors.push('Every content image must have an alt attribute.');
}
const profileImage = imageTags.find((image) => image.includes('class="profile-image"'));
if (!profileImage || !profileImage.includes('fetchpriority="high"') || !profileImage.includes('decoding="async"')) {
  errors.push('The above-the-fold profile image must prioritize fetching and decode asynchronously.');
}

const indexNewTabLinks = [...html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)].map((match) => match[0]);
for (const link of indexNewTabLinks) {
  const rel = link.match(/\brel=["']([^"']*)["']/i)?.[1]?.split(/\s+/) || [];
  if (!rel.includes('noopener') || !rel.includes('noreferrer')) {
    errors.push('External links opening new tabs must include noopener noreferrer.');
  }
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

for (const requiredText of ['Robin Mwaniki', 'Spring Boot', 'FaceAttend', 'Employee Management System', 'Smart Attachment &amp; Internship Management Platform']) {
  if (!html.includes(requiredText)) errors.push('Missing expected portfolio content: ' + requiredText);
}


const filterButtons = [...html.matchAll(/data-project-filter="([^"]+)"/g)].map((match) => match[1]);
if (!clientScript.includes("const projectFilters = $$('[data-project-filter]')")) {
  errors.push('Project filters must use querySelectorAll through the $ helper.');
}
if (!clientScript.includes("const navigationAnchors = $$('.nav-links a[href^=\"#\"]')")) {
  errors.push('Current-section navigation must collect all in-page links with the $$ helper.');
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
if (!clientScript.includes("event.key === 'Escape'")) errors.push('Mobile navigation must support Escape-key dismissal.');
if (!clientScript.includes("menuToggle?.focus()")) errors.push('Escape-key dismissal must return focus to the navigation toggle.');
if (!clientScript.includes('function closeNavigation(')) errors.push('Mobile navigation must share one consistent close routine.');
if (!clientScript.includes("navLinks.querySelector('a')?.focus()")) errors.push('Opening the mobile navigation must move focus to its first link.');
if (!clientScript.includes("document.addEventListener('pointerdown'")) errors.push('Mobile navigation must close after outside pointer interaction.');
if (!clientScript.includes("document.addEventListener('focusin'")) errors.push('Mobile navigation must close when keyboard focus leaves the menu.');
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
if (projectCategories.length !== 4) errors.push('Expected four featured project cards with filter categories.');
for (const category of projectCategories) {
  if (!allowedCategories.has(category)) errors.push('Unknown project category: ' + category);
}

const caseStudyPages = [
  'projects/faceattend.html',
  'projects/employee-management-system.html',
  'projects/student-finance-manager.html',
  'projects/smart-attachment-platform.html'
];
for (const page of caseStudyPages) {
  const pagePath = resolve(root, page);
  if (!existsSync(pagePath)) {
    errors.push('Missing project case-study page: ' + page);
    continue;
  }
  const pageHtml = readFileSync(pagePath, 'utf8');
  if (!pageHtml.toLowerCase().includes('<!doctype html>')) errors.push('Invalid HTML document: ' + page);

  const pageIds = [...pageHtml.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
  const pageIdSet = new Set(pageIds);
  if (pageIds.length !== pageIdSet.size) errors.push('Duplicate HTML id in case study: ' + page);

  const pageImages = [...pageHtml.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
  for (const image of pageImages) {
    if (!/\balt=["'][^"']*["']/i.test(image)) errors.push('Case-study images must have alt text: ' + page);
  }

  const pageReferences = [...pageHtml.matchAll(/\b(?:href|src)=["']([^"']*)["']/gi)].map((match) => match[1]);
  for (const reference of pageReferences) {
    if (!reference) {
      errors.push('Empty href/src attribute in case study: ' + page);
      continue;
    }
    if (reference.startsWith('#')) {
      if (!pageIdSet.has(reference.slice(1))) errors.push('Broken in-page link in case study: ' + page + ' -> ' + reference);
      continue;
    }
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(reference)) continue;
    const localPath = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
    if (localPath && !existsSync(resolve(dirname(pagePath), localPath))) {
      errors.push('Missing local case-study asset: ' + page + ' -> ' + reference);
    }
  }

  const pageNewTabLinks = [...pageHtml.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)].map((match) => match[0]);
  for (const link of pageNewTabLinks) {
    const rel = link.match(/\brel=["']([^"']*)["']/i)?.[1]?.split(/\s+/) || [];
    if (!rel.includes('noopener') || !rel.includes('noreferrer')) {
      errors.push('External links opening new tabs must include noopener noreferrer: ' + page);
    }
  }
  if (!/<h1\b/.test(pageHtml)) errors.push('Missing primary heading: ' + page);
  if (!pageHtml.includes('<main id="main-content"')) errors.push('Case study main landmark needs a skip-navigation target: ' + page);
  if (!pageHtml.includes('<a class="skip-link" href="#main-content">Skip to main content</a>')) {
    errors.push('Case study needs a keyboard skip link before the page content: ' + page);
  }
  if (!pageHtml.includes('architecture-list') || !pageHtml.includes('case-repo-list')) {
    errors.push('Case study is missing architecture or repository details: ' + page);
  }
  if (pageHtml.includes('robin-portfolio-chi.vercel.app')) errors.push('Retired Vercel URL remains in case-study metadata: ' + page);
  if (!pageHtml.includes('property="og:title"') || !pageHtml.includes('property="og:description"')) {
    errors.push('Missing Open Graph title or description: ' + page);
  }
  const pageUrl = siteUrl + '/' + page;
  if (!pageHtml.includes('<link rel="canonical" href="' + pageUrl + '">')) errors.push('Missing or incorrect canonical URL: ' + page);
  if (!pageHtml.includes('<meta property="og:url" content="' + pageUrl + '">')) errors.push('Missing or incorrect Open Graph URL: ' + page);
  if (!pageHtml.includes('name="twitter:card"')) errors.push('Missing Twitter card metadata: ' + page);
  if (!pageHtml.includes('"@type":"CreativeWork"')) errors.push('Missing CreativeWork structured data: ' + page);
  if (!html.includes('href="' + page + '"')) errors.push('Missing homepage link to case study: ' + page);
}

const canonicalUrl = siteUrl + '/';
if (!html.includes('<link rel="canonical" href="' + canonicalUrl + '">')) errors.push('Homepage must declare its canonical URL on the live domain.');
if (!html.includes('<meta property="og:url" content="' + canonicalUrl + '">')) errors.push('Homepage must declare its Open Graph URL.');
const sitemapPath = resolve(root, 'sitemap.xml');
const robotsPath = resolve(root, 'robots.txt');
if (!existsSync(sitemapPath)) {
  errors.push('Missing sitemap.xml.');
} else {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  if (!sitemap.includes('<urlset') || !sitemap.includes('</urlset>')) errors.push('Sitemap must contain a urlset root element.');
  for (const url of [canonicalUrl, ...caseStudyPages.map(page => siteUrl + '/' + page)]) {
    if (!sitemap.includes('<loc>' + url + '</loc>')) errors.push('Sitemap is missing URL: ' + url);
  }
}
if (!existsSync(robotsPath) || !readFileSync(robotsPath, 'utf8').includes('Sitemap: ' + siteUrl + '/sitemap.xml')) {
  errors.push('robots.txt must declare the live sitemap URL.');
}

if (html.includes('robin-portfolio-chi.vercel.app')) errors.push('Retired Vercel URL remains in homepage metadata.');
if (html.includes('/_vercel/insights') || html.includes('window.va')) errors.push('Vercel Analytics must not be loaded on Cloudflare Pages.');
if (errors.length) {
  console.error('Portfolio validation failed:');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  console.log('Portfolio validation passed: required sections, unique IDs, links and local assets are present.');
}
