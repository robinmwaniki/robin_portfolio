(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Loading screen and scroll progress.
  const loader = $('#pageLoader');
  const hideLoader = () => loader?.classList.add('loaded');
  window.addEventListener('load', hideLoader, { once: tr(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Loading screen and scroll progress.
  const loader = $('#pageLoader');
  const hideLoader = () => loader?.classList.add('loaded');
  window.addEventListener('load', hideLoader, { once: true });
  window.setTimeout(hideLoader, 1800);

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
  menuToggle?.addEventListener('click', () => {
    if (!navLinks) return;
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  $$('.nav-links a').forEach(link => link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));

  // Reveal sections when they enter the viewport.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Animated Java / Spring Boot example. Illustrative only.
  const code = `@RestController\n@RequestMapping("/api/greetings")\npublic class GreetingController {\n\n    @GetMapping\n    public ResponseEntity<String> greet() {\n        return ResponseEntity.ok(\n            "Hello, from Robin's API!"\n        );\n    }\n}`;
  const codeTarget = $('#codeTyping');
  let codeTimer;
  function typeCode() {
    if (!codeTarget) return;
    window.clearInterval(codeTimer);
    codeTarget.textContent = '';
    let index = 0;
    codeTimer = window.setInterval(() => {
      codeTarget.textContent += code[index++] || '';
      if (index > code.length) window.clearInterval(codeTimer);
    }, 22);
  }
  typeCode();
  $('#replayCode')?.addEventListener('click', typeCode);

  // GitHub public profile and repository data.
  const username = 'robinmwaniki';
  const repoGrid = $('#repoGrid');
  const repoStatus = $('#repoStatus');
  const formatNumber = value => new Intl.NumberFormat().format(value ?? 0);

  async function loadGithub() {
    if (!repoGrid || !repoStatus) return;
    try {
      const [profileResponse, reposResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`, { headers: { Accept: 'application/vnd.github+json' } }),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`, { headers: { Accept: 'application/vnd.github+json' } })
      ]);
      if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub API is currently unavailable.');
      const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);
      const repoCount = $('#repoCount');
      const followerCount = $('#followerCount');
      const followingCount = $('#followingCount');
      if (repoCount) repoCount.textContent = formatNumber(profile.public_repos);
      if (followerCount) followerCount.textContent = formatNumber(profile.followers);
      if (followingCount) followingCount.textContent = formatNumber(profile.following);

      const sorted = repos.filter(repo => !repo.fork)
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 4);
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
      repoGrid.innerHTML = '<div class="repo-placeholder">GitHub could not be reached right now. You can still browse all repositories directly on <a href="https://github.com/robinmwaniki" target="_blank" rel="noopener noreferrer">Robin’s GitHub profile</a>.</div>';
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
    experience: 'Developer Intern at Data Integrated Limited (August 2026 – Present). Previously completed industrial attachment there from May to August 2026, working with backend development, CRM REST endpoints, Spring Data JPA, PostgreSQL, JUnit and Postman.',
    projects: 'Featured projects: Smart Attachment & Internship Management Platform, and Employee Management System. Scroll to the Projects section or type github to browse source repositories.',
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
    if (command === 'clear') terminalOutput.innerHTML = '';
    else if (commands[command]) {
      terminalLine(commands[command]);
      if (command === 'github') window.open('https://github.com/robinmwaniki', '_blank', 'noopener,noreferrer');
    } else terminalLine(`Command not found: ${command}. Type help to see available commands.`);
    terminalInput.value = '';
  });

  $('#clearTerminal')?.addEventListener('click', () => {
    if (!terminalOutput) return;
    terminalOutput.innerHTML = '<p class="terminal-muted">Terminal cleared. Type <b>help</b> to see available commands.</p>';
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
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = 'Sending… <i class="fa-solid fa-spinner fa-spin"></i>';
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

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'The message could not be sent. Please try again.');
      }

      contactForm.reset();
      if (formNote) {
        formNote.classList.remove('error');
        formNote.classList.add('success');
        formNote.textContent = 'Your message has been sent successfully. Thank you for reaching out!';
      }
    } catch (error) {
      if (formNote) {
        formNote.classList.remove('success');
        formNote.classList.add('error');
        formNote.textContent = error.message || 'Something went wrong. Please try again or email me directly.';
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonHtml || 'Send message <i class="fa-solid fa-paper-plane"></i>';
      }
    }
  });

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
ue });
  window.setTimeout(hideLoader, 1800);
  const progress = $('#scrollProgress');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');
  menuToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  $$('.nav-links a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));

  // Reveal sections when they enter the viewport.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Animated Java / Spring Boot example. This is illustrative code, not an executable backend.
  const code = `@RestController\n@RequestMapping("/api/greetings")\npublic class GreetingController {\n\n    @GetMapping\n    public ResponseEntity<String> greet() {\n        return ResponseEntity.ok(\n            "Hello, from Robin's API!"\n        );\n    }\n}`;
  const codeTarget = $('#codeTyping');
  let codeTimer;
  function typeCode() {
    if (!codeTarget) return;
    window.clearInterval(codeTimer);
    codeTarget.textContent = '';
    let index = 0;
    codeTimer = window.setInterval(() => {
      codeTarget.textContent += code[index++] || '';
      if (index > code.length) window.clearInterval(codeTimer);
    }, 22);
  }
  typeCode();
  $('#replayCode')?.addEventListener('click', typeCode);

  // GitHub public profile and repository data.
  const username = 'robinmwaniki';
  const repoGrid = $('#repoGrid');
  const repoStatus = $('#repoStatus');
  const formatNumber = value => new Intl.NumberFormat().format(value ?? 0);
  async function loadGithub() {
    try {
      const [profileResponse, reposResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`, { headers: { Accept: 'application/vnd.github+json' } }),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`, { headers: { Accept: 'application/vnd.github+json' } })
      ]);
      if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub API is currently unavailable.');
      const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);
      $('#repoCount').textContent = formatNumber(profile.public_repos);
      $('#followerCount').textContent = formatNumber(profile.followers);
      $('#followingCount').textContent = formatNumber(profile.following);
      const sorted = repos.filter(repo => !repo.fork).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 4);
      repoGrid.innerHTML = '';
      if (!sorted.length) {
        repoGrid.innerHTML = '<div class="repo-placeholder">No public repositories were returned. Visit GitHub to see the latest work.</div>';
      } else {
        sorted.forEach(repo => {
          const card = document.createElement('article');
          card.className = 'repo-card';
          const title = document.createElement('a');
          title.href = repo.html_url; title.target = '_blank'; title.rel = 'noopener noreferrer'; title.textContent = repo.name;
          const description = document.createElement('p');
          description.textContent = repo.description || 'No description provided for this repository.';
          const meta = document.createElement('div'); meta.className = 'repo-meta';
          const language = document.createElement('span'); language.innerHTML = '<i class="fa-solid fa-circle"></i> '; language.append(document.createTextNode(repo.language || 'Code'));
          const stars = document.createElement('span'); stars.innerHTML = '<i class="fa-regular fa-star"></i> '; stars.append(document.createTextNode(formatNumber(repo.stargazers_count)));
          const forks = document.createElement('span'); forks.innerHTML = '<i class="fa-solid fa-code-fork"></i> '; forks.append(document.createTextNode(formatNumber(repo.forks_count)));
          meta.append(language, stars, forks); card.append(title, description, meta); repoGrid.append(card);
        });
      }
      repoStatus.textContent = 'Updated from GitHub';
    } catch (error) {
      repoStatus.textContent = 'Live data unavailable';
      repoGrid.innerHTML = '<div class="repo-placeholder">GitHub could not be reached right now. You can still browse all repositories directly on <a href="https://github.com/robinmwaniki" target="_blank" rel="noopener noreferrer">Robin’s GitHub profile</a>.</div>';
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
    experience: 'Developer Intern at Data Integrated Limited (August 2026 – Present). Previously completed industrial attachment there from May to August 2026, working with backend development, CRM REST endpoints, Spring Data JPA, PostgreSQL, JUnit and Postman.',
    projects: 'Featured projects: Smart Attachment & Internship Management Platform, and Employee Management System. Scroll to the Projects section or type github to browse source repositories.',
    contact: 'Email: robinmwaniki3@gmail.com | WhatsApp: +254 110 628 542. Use the contact form near the bottom of this page.',
    github: 'Opening github.com/robinmwaniki in a new tab.'
  };
  function terminalLine(text, className = '') {
    const p = document.createElement('p'); p.textContent = text; if (className) p.className = className;
    terminalOutput.append(p); terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }
  terminalForm?.addEventListener('submit', event => {
    event.preventDefault();
    const command = terminalInput.value.trim().toLowerCase();
    if (!command) return;
    terminalLine(`robin@portfolio:~$ ${command}`, 'terminal-muted');
    if (command === 'clear') terminalOutput.innerHTML = '';
    else if (commands[command]) {
      terminalLine(commands[command]);
      if (command === 'github') window.open('https://github.com/robinmwaniki', '_blank', 'noopener,noreferrer');
    } else terminalLine(`Command not found: ${command}. Type help to see available commands.`);
    terminalInput.value = '';
  });
  $('#clearTerminal')?.addEventListener('click', () => {
    terminalOutput.innerHTML = '<p class="terminal-muted">Terminal cleared. Type <b>help</b> to see available commands.</p>';
    terminalInput.focus();
  });

  // FormSubmit handles delivery from a static site. The first use requires inbox activation.
  const contactForm = $('#contactForm');
  contactForm?.addEventListener('submit', event => {
    const note = $('#formNote');
    if (!contactForm.reportValidity()) { event.preventDefault(); return; }
    note.textContent = 'Sending your message… If this is the first submission, check your inbox for FormSubmit activation.';
  });

  $('#year').textContent = new Date().getFullYear();
})();
