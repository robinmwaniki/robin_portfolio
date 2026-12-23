(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Respect reduced-motion preferences in JavaScript as well as CSS.
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Loading screen.
  const loader = $('#pageLoader');
  const hideLoader = () => loader?.classList.add('loaded');
  if (motionPreference.matches || document.readyState === 'complete') hideLoader();
  else window.addEventListener('load', hideLoader, { once: true });
  if (!motionPreference.matches) window.setTimeout(hideLoader, 1800);

  // Light / dark theme.
  const root = document.documentElement;
  const themeToggle = $('#themeToggle');
  const themeMeta = $('meta[name="theme-color"]');
  const themeColors = { light: '#f7f9fc', dark: '#0b1120' };
  const systemQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const readSavedTheme = () => {
    try {
      const saved = localStorage.getItem('theme');
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (error) {
      return null;
    }
  };

  const getTheme = () => {
    const saved = readSavedTheme();
    if (saved) return saved;

    const attribute = root.getAttribute('data-theme');
    if (attribute === 'light' || attribute === 'dark') return attribute;
    return systemQuery.matches ? 'dark' : 'light';
  };

  function applyTheme(theme, persist = false) {
    root.setAttribute('data-theme', theme);
    themeMeta?.setAttribute('content', themeColors[theme]);

    if (themeToggle) {
      const isDark = theme === 'dark';
      themeToggle.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      themeToggle.setAttribute('aria-pressed', String(isDark));
    }

    if (persist) {
      try {
        localStorage.setItem('theme', theme);
      } catch (error) {
        /* Storage can be unavailable (private mode); the theme still applies. */
      }
    }
  }

  applyTheme(getTheme());

  themeToggle?.addEventListener('click', () => {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
  });

  // Follow system changes only while the visitor has not chosen a theme.
  const onSystemChange = event => {
    if (!readSavedTheme()) applyTheme(event.matches ? 'dark' : 'light');
  };
  if (typeof systemQuery.addEventListener === 'function') {
    systemQuery.addEventListener('change', onSystemChange);
  } else if (typeof systemQuery.addListener === 'function') {
    systemQuery.addListener(onSystemChange);
  }

  // Scroll progress bar.
  const progress = $('#scrollProgress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');
  function closeNavigation({ returnFocus = false } = {}) {
    if (!navLinks?.classList.contains('open')) return;
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    if (returnFocus) menuToggle?.focus();
  }

  menuToggle?.addEventListener('click', () => {
    if (!navLinks) return;
    const open = !navLinks.classList.contains('open');
    if (open) {
      navLinks.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close navigation');
      menuToggle.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
      navLinks.querySelector('a')?.focus();
    } else {
      closeNavigation({ returnFocus: true });
    }
  });

  $$('.nav-links a').forEach(link =>
    link.addEventListener('click', () => closeNavigation())
  );

  // Dismiss the mobile menu when focus or pointer interaction moves outside it.
  document.addEventListener('pointerdown', event => {
    if (!navLinks?.classList.contains('open')) return;
    if (navLinks.contains(event.target) || menuToggle?.contains(event.target)) return;
    closeNavigation();
  });

  document.addEventListener('focusin', event => {
    if (!navLinks?.classList.contains('open')) return;
    if (navLinks.contains(event.target) || menuToggle?.contains(event.target)) return;
    closeNavigation();
  });

  // Escape closes the menu and returns keyboard focus to its toggle.
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeNavigation({ returnFocus: true });
  });

  // Reveal sections when they enter the viewport.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }
    );
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Animated Java / Spring Boot example. Illustrative only.
  const code = `@RestController\n@RequestMapping("/api/greetings")\npublic class GreetingController {\n\n    @GetMapping\n    public ResponseEntity<String> greet() {\n        return ResponseEntity.ok(\n            "Hello, from Robin's API!"\n        );\n    }\n}`;
  const codeTarget = $('#codeTyping');
  let codeTimer;

  function typeCode() {
    if (!codeTarget) return;
    window.clearInterval(codeTimer);

    if (motionPreference.matches) {
      codeTarget.textContent = code;
      return;
    }

    codeTarget.textContent = '';
    let index = 0;
    codeTimer = window.setInterval(() => {
      codeTarget.textContent += code[index++] || '';
      if (index > code.length) window.clearInterval(codeTimer);
    }, 22);
  }

  const completeCodeForReducedMotion = event => {
    if (!event.matches || !codeTarget) return;
    window.clearInterval(codeTimer);
    codeTarget.textContent = code;
  };
  if (typeof motionPreference.addEventListener === 'function') {
    motionPreference.addEventListener('change', completeCodeForReducedMotion);
  } else if (typeof motionPreference.addListener === 'function') {
    motionPreference.addListener(completeCodeForReducedMotion);
  }

  typeCode();
  $('#replayCode')?.addEventListener('click', typeCode);

  // Filter featured projects without removing them from the document.
  const projectFilters = $$('[data-project-filter]');
  const projectCards = $$('[data-project-category]');
  const projectFilterStatus = $('#projectFilterStatus');

  function applyProjectFilter(category) {
    let visibleCount = 0;

    projectFilters.forEach(button => {
      const active = button.dataset.projectFilter === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    projectCards.forEach(card => {
      const visible = category === 'all' || card.dataset.projectCategory === category;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (projectFilterStatus) {
      projectFilterStatus.textContent = category === 'all'
        ? `Showing all ${visibleCount} projects`
        : `Showing ${visibleCount} ${category.replace('-', ' ')} project${visibleCount === 1 ? '' : 's'}`;
    }
  }

  projectFilters.forEach(button => {
    button.addEventListener('click', () => {
      applyProjectFilter(button.dataset.projectFilter || 'all');
    });
  });

  // GitHub public profile and repository data.
  const username = 'robinmwaniki';
  const repoGrid = $('#repoGrid');
  const repoStatus = $('#repoStatus');
  const formatNumber = value => new Intl.NumberFormat().format(value ?? 0);

  async function loadGithub() {
    if (!repoGrid || !repoStatus) return;
    const options = { headers: { Accept: 'application/vnd.github+json' } };

    try {
      const [profileResponse, reposResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`, options),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`, options)
      ]);
      if (!profileResponse.ok || !reposResponse.ok) {
        throw new Error('GitHub API is currently unavailable.');
      }

      const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);

      const repoCount = $('#repoCount');
      const followerCount = $('#followerCount');
      const followingCount = $('#followingCount');
      if (repoCount) repoCount.textContent = formatNumber(profile.public_repos);
      if (followerCount) followerCount.textContent = formatNumber(profile.followers);
      if (followingCount) followingCount.textContent = formatNumber(profile.following);

      const sorted = repos
        .filter(repo => !repo.fork)
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 4);

      repoGrid.replaceChildren();

      if (!sorted.length) {
        const empty = document.createElement('div');
        empty.className = 'repo-placeholder';
        empty.textContent = 'No public repositories were returned. Visit GitHub to see the latest work.';
        repoGrid.append(empty);
      } else {
        sorted.forEach(repo => {
          const card = document.createElement('article');
          card.className = 'repo-card';

          const title = document.createElement('a');
          title.href = repo.html_url;
          title.target = '_blank';
          title.rel = 'noopener noreferrer';
          title.textContent = repo.name;

          const description = document.createElement('p');
          description.textContent = repo.description || 'No description provided for this repository.';

          const meta = document.createElement('div');
          meta.className = 'repo-meta';

          const language = document.createElement('span');
          language.innerHTML = '<i class="fa-solid fa-circle"></i> ';
          language.append(document.createTextNode(repo.language || 'Code'));

          const stars = document.createElement('span');
          stars.innerHTML = '<i class="fa-regular fa-star"></i> ';
          stars.append(document.createTextNode(formatNumber(repo.stargazers_count)));

          const forks = document.createElement('span');
          forks.innerHTML = '<i class="fa-solid fa-code-fork"></i> ';
          forks.append(document.createTextNode(formatNumber(repo.forks_count)));

          meta.append(language, stars, forks);
          card.append(title, description, meta);
          repoGrid.append(card);
        });
      }
      repoStatus.textContent = 'Updated from GitHub';
    } catch (error) {
      repoStatus.textContent = 'Live data unavailable';
      repoGrid.innerHTML =
        '<div class="repo-placeholder">GitHub could not be reached right now. You can still browse all repositories directly on <a href="https://github.com/robinmwaniki" target="_blank" rel="noopener noreferrer">Robin’s GitHub profile</a>.</div>';
    }
  }
  loadGithub();

  // Portfolio terminal.
  const terminalForm = $('#terminalForm');
  const terminalInput = $('#terminalInput');
  const terminalOutput = $('#terminalOutput');

  const commands = {
    help: 'Available commands: about, skills, experience, projects, contact, github, clear. Try one of them.',
    about: 'I am Robin Mwaniki, a Computer Science diploma graduate and software developer based in Nairobi, Kenya. I focus on Java, Spring Boot and backend application development.',
    skills: 'Java · Spring Boot · REST APIs · Spring Data JPA · PostgreSQL · MySQL · PHP · HTML · CSS · Git · Maven · Docker · Postman · JUnit.',
    experience: 'Completed my industrial attachment in the Payments Department at Data Integrated Limited (May–August 2026). My experience includes Java and Spring Boot backend development, CRM REST API endpoints and dashboard functionality, Spring Data JPA, PostgreSQL, JUnit and Postman.',
    projects: 'Featured projects: FaceAttend (attendance platform foundation), Employee Management System (Spring Boot backend), and Student Finance Manager (Laravel/PostgreSQL modernisation). Scroll to the Projects section or type github to browse source repositories.',
    contact: 'Email: robinmwaniki3@gmail.com | WhatsApp: +254 110 628 542. Use the contact form near the bottom of this page.',
    github: 'Opening github.com/robinmwaniki in a new tab.'
  };

  function terminalLine(text, className = '') {
    if (!terminalOutput) return;
    const p = document.createElement('p');
    p.textContent = text;
    if (className) p.className = className;
    terminalOutput.append(p);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  terminalForm?.addEventListener('submit', event => {
    event.preventDefault();
    const command = terminalInput?.value.trim().toLowerCase();
    if (!command) return;

    terminalLine(`robin@portfolio:~$ ${command}`, 'terminal-muted');

    if (command === 'clear') {
      terminalOutput.innerHTML = '';
    } else if (Object.prototype.hasOwnProperty.call(commands, command)) {
      terminalLine(commands[command]);
      if (command === 'github') {
        window.open('https://github.com/robinmwaniki', '_blank', 'noopener,noreferrer');
      }
    } else {
      terminalLine(`Command not found: ${command}. Type help to see available commands.`);
    }
    terminalInput.value = '';
  });

  $('#clearTerminal')?.addEventListener('click', () => {
    if (!terminalOutput) return;
    terminalOutput.innerHTML =
      '<p class="terminal-muted">Terminal cleared. Type <b>help</b> to see available commands.</p>';
    terminalInput?.focus();
  });

  // Web3Forms contact form submission.
  const contactForm = $('#contactForm');
  const formNote = $('#formNote');
  const submitButton = contactForm?.querySelector('button[type="submit"]');

  contactForm?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const originalButtonHtml = submitButton?.innerHTML;
    contactForm.setAttribute('aria-busy', 'true');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-disabled', 'true');
      submitButton.innerHTML = 'Sending… <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>';
    }
    if (formNote) {
      formNote.classList.remove('success', 'error');
      formNote.textContent = 'Sending your message…';
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      const responseText = await response.text();
      let result = {};
      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        /* A non-JSON response should produce the same safe fallback as any API error. */
      }

      if (!response.ok || result.success !== true) {
        const apiMessage = typeof result.message === 'string' ? result.message : '';
        throw new Error(apiMessage || 'The message could not be sent. Please try again or email me directly.');
      }

      contactForm.reset();
      if (formNote) {
        formNote.classList.add('success');
        formNote.textContent = 'Your message has been sent successfully. Thank you for reaching out!';
      }
    } catch (error) {
      if (formNote) {
        formNote.classList.add('error');
        formNote.textContent =
          error.message || 'Something went wrong. Please try again or email me directly.';
      }
    } finally {
      contactForm.removeAttribute('aria-busy');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-disabled');
        submitButton.innerHTML =
          originalButtonHtml || 'Send message <i class="fa-solid fa-paper-plane"></i>';
      }
    }
  });

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Highlight the navigation link for the section currently in view.
  const navigationAnchors = $$('.nav-links a[href^="#"]');
  const observedSections = navigationAnchors
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navigationAnchors.forEach(link => {
          const current = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-current', current);
          if (current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-28% 0px -58% 0px', threshold: 0 });

    observedSections.forEach(section => sectionObserver.observe(section));
  }

})();
