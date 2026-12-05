import { mkdir, writeFile } from 'node:fs/promises';
import { copy, experience, profile, projectCategories, projects, skills } from './content.mjs';

const icons = {
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  moon: '<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.1m4 10v-7m0 3a2.5 2.5 0 0 1 5 0v4"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-3.8a3.3 3.3 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a13 13 0 0 0-6.7 0C5.7 1.4 4.6 1.8 4.6 1.8a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.1 9c0 5.1 3.1 6.3 6.1 6.6A3.3 3.3 0 0 0 8.3 18V22"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01m4-11h6m-6 11h6"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  spark: '<path d="M12 2c0 6-2 8-8 8 6 0 8 2 8 8 0-6 2-8 8-8-6 0-8-2-8-8Zm7 14v6m-3-3h6M5 3v4M3 5h4"/>',
  data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  git: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 7v10m0-4h5a7 7 0 0 0 7-5"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6m-3-3v6"/>',
  check: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 11 2 2 5-5m-7 8h8"/>',
  nodes: '<circle cx="4" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="20" cy="12" r="2"/><path d="m6 11 4-5m-4 7 4 5m4-12 4 5m-4 7 4-5M12 7v10"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c0 4 12 4 12 0v-5m4-2v6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  expand: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function render(language) {
  const english = language === 'en';
  const index = Number(english);
  const t = (value) => escape(Array.isArray(value) ? value[index] : value);
  const base = english ? '../' : './';
  const languagePath = english ? '../' : './en/';
  const locale = english ? 'en' : 'pt-BR';
  const menuItems = [[copy.about, 'sobre'], [copy.work, 'experiencia'], [copy.project, 'projetos'], [copy.skills, 'tecnologias'], [copy.contact, 'contato']];
  const tags = (values) => `<ul class="tags">${values.map((value) => `<li>${t(value)}</li>`).join('')}</ul>`;
  const heading = (label, title) => `<div class="section-heading"><p class="eyebrow">${t(label)}</p><h2>${t(title)}</h2></div>`;
  const social = (name, url) => `<a class="social-icon" href="${url}" aria-label="${name}">${icon(name.toLowerCase())}</a>`;
  const resume = `<a class="button secondary resume-download" href="${base}assets/curriculo-ana-carolina-sa.pdf" download="curriculo-ana-carolina-sa.pdf" aria-label="${t(copy.resumeLabel)}">${icon('download')}${t(copy.downloadResume)}</a>`;

  function projectArt(project) {
    if (!project.thumbnail) {
      return `<div class="project-art" aria-hidden="true"><div class="art-orbit"></div><div class="art-card art-shadow"></div><div class="art-card art-glyph">${icon(project.icon)}</div></div>`;
    }
    const { file, width, height, alt } = project.thumbnail;
    return `<a class="project-preview" href="${base}assets/${file}" data-preview="${t(project.title)}" aria-label="${t(copy.enlargePreview)} · ${t(project.title)}">
      <img src="${base}assets/${file}" width="${width}" height="${height}" loading="lazy" alt="${t(alt)}">
      <span class="preview-icon">${icon('expand')}</span>
    </a>`;
  }

  function projectLink(project) {
    const url = project.liveUrl ?? project.url;
    const label = project.liveUrl ? copy.openProject : copy.code;
    return `<a class="text-link" href="${url}">${icon(project.liveUrl ? 'globe' : 'github')}${t(label)}<span class="visually-hidden"> · ${t(project.title)}</span></a>`;
  }

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${t(copy.description)}">
  <meta name="theme-color" content="#f7fbfb">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${t(copy.title)}">
  <meta property="og:description" content="${t(copy.description)}">
  <meta property="og:image" content="https://accoelhos.github.io/portfolio-ana-carolina/assets/ana-carolina.webp">
  <link rel="alternate" hreflang="pt-BR" href="${base}">
  <link rel="alternate" hreflang="en" href="${base}en/">
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${base}assets/styles.css">
  <script src="${base}assets/preferences.js"></script>
  <script defer src="${base}assets/site.js"></script>
  <title>${t(copy.title)}</title>
</head>
<body id="inicio">
  <a class="skip" href="#conteudo">${t(copy.skip)}</a>
  <header class="header">
    <div class="wrap header-inner">
      <a class="brand" href="#inicio" aria-label="${t(copy.home)}">
        <span class="brand-mark" aria-hidden="true">ac<span>.</span></span><span>Ana Carolina Sá</span>
      </a>
      <nav class="nav" id="navigation" aria-label="${t(copy.navigation)}">
        ${menuItems.map(([label, id]) => `<a href="#${id}">${t(label)}</a>`).join('')}
      </nav>
      <div class="header-controls">
        <a class="language" id="language" href="${languagePath}" hreflang="${english ? 'pt-BR' : 'en'}" lang="${english ? 'pt-BR' : 'en'}" aria-label="${t(copy.switchLanguage)}">${icon('globe')}<span>${english ? 'PT' : 'EN'}</span></a>
        <button class="icon-button theme-button" type="button" aria-label="${t(copy.themeDark)}" data-dark="${t(copy.themeDark)}" data-light="${t(copy.themeLight)}" hidden>
          <span class="moon">${icon('moon')}</span><span class="sun">${icon('sun')}</span>
        </button>
        <button class="icon-button menu-button" type="button" aria-controls="navigation" aria-expanded="false" aria-label="${t(copy.menu)}" hidden>${icon('menu')}</button>
      </div>
    </div>
  </header>
  <main id="conteudo">
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow hero-role"><span></span>${t(copy.career)}</p>
          <h1>Ana Carolina<br><span>Sá.</span></h1>
          <p class="hero-description">${t(copy.hero)}</p>
          <div class="hero-actions">
            <a class="button primary" href="#projetos">${t(copy.viewProjects)}</a>
            ${resume}
            <a class="quiet-link" href="#contato">${t(copy.getInTouch)}</a>
          </div>
          <div class="hero-meta">
            <span class="location">${icon('pin')} Rio de Janeiro, BR</span>
            <span class="meta-divider" aria-hidden="true"></span>
            ${social('GitHub', profile.github)}
            ${social('LinkedIn', profile.linkedin)}
          </div>
        </div>
        <figure class="portrait">
          <div class="portrait-frame">
            <img src="${base}assets/ana-carolina.webp" width="616" height="626" fetchpriority="high" alt="${t(copy.photo)}">
          </div>
          <span class="portrait-spark" aria-hidden="true">${icon('spark')}</span>
        </figure>
      </div>
    </section>

    <section class="band" id="sobre">
      <div class="wrap about-grid">
        <div>
          ${heading(copy.about, copy.aboutTitle)}
          <div class="prose"><p>${t(copy.aboutText)}</p><p>${t(copy.aboutMore)}</p></div>
        </div>
        <aside class="background-card">
          <div class="background-row">
            <span class="tile-icon">${icon('cap')}</span>
            <div><h3>${t(copy.education)}</h3><p class="background-title">${t(copy.degree)}</p><p>${t(copy.school)}</p><p class="mono">${t(copy.degreeDates)}</p></div>
          </div>
          <div class="background-row">
            <span class="tile-icon">${icon('globe')}</span>
            <div><h3>${t(copy.languages)}</h3>${tags(copy.languageLevels[index])}</div>
          </div>
        </aside>
      </div>
    </section>

    <section class="section" id="experiencia">
      <div class="wrap">
        ${heading(copy.work, copy.workTitle)}
        <div class="timeline">
          ${experience.map((job) => `<article class="job">
            <span class="job-mark"><img src="${base}assets/${job.logo}" alt="" width="76" height="40" loading="lazy"></span>
            <div>
              <div class="job-meta"><h3>${job.company}</h3><span class="mono">${t(job.dates)}</span></div>
              <p class="job-role">${t(job.role)}</p>
              <p class="job-summary">${t(job.summary)}</p>
              <details>
                <summary><span class="when-closed">${t(copy.details)}</span><span class="when-open">${t(copy.hideDetails)}</span>${icon('chevron')}</summary>
                <ul class="job-list">${job.items.map((item) => `<li>${t(item)}</li>`).join('')}</ul>
              </details>
              ${tags(job.stack)}
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="band section" id="projetos">
      <div class="wrap">
        ${heading(copy.project, copy.projectsTitle)}
        <p class="section-intro">${t(copy.projectsIntro)}</p>
        <div class="filters" aria-label="${t(copy.filters)}" role="group" hidden>
          ${Object.entries(projectCategories).map(([key, label]) => `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${t(label)}</button>`).join('')}
        </div>
        <div class="projects-grid">
          ${projects.map((project) => `<article class="project${project.thumbnail ? ' featured-project' : ''}" data-category="${project.category}">
            ${projectArt(project)}
            <div class="project-body">
              <p class="mono project-note">${t(project.note)}</p>
              <h3>${t(project.title)}</h3>
              <p class="project-description">${t(project.description)}</p>
              ${tags(project.stack)}
              ${projectLink(project)}
            </div>
          </article>`).join('')}
        </div>
        <a class="button secondary all-projects" href="${profile.github}">${icon('github')}${t(copy.github)}</a>
      </div>
    </section>

    <section class="section" id="tecnologias">
      <div class="wrap">
        ${heading(copy.skills, copy.skillTitle)}
        <div class="skills-grid">
          ${skills.map((group) => `<article class="skill"><span class="tile-icon">${icon(group.icon)}</span><h3>${t(group.title)}</h3>${tags(group.items)}</article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section contact-section" id="contato">
      <div class="wrap contact">
        ${heading(copy.contact, copy.contactTitle)}
        <p>${t(copy.contactText)}</p>
        <div class="contact-actions">
          <a class="button primary" href="mailto:${profile.email}">${icon('mail')}${t(copy.email)}</a>
          <a class="button secondary" href="${profile.linkedin}">${icon('linkedin')} LinkedIn</a>
          ${resume}
        </div>
      </div>
    </section>
  </main>
  <dialog class="preview-dialog" aria-labelledby="preview-title">
    <div class="preview-header">
      <h2 id="preview-title"></h2>
      <form method="dialog"><button type="submit" class="icon-button" aria-label="${t(copy.closePreview)}">${icon('close')}</button></form>
    </div>
    <img alt="">
  </dialog>
  <footer>
    <div class="wrap footer-inner">
      <span class="footer-signature"><span class="brand-mark" aria-hidden="true">ac<span>.</span></span> Ana Carolina Sá</span>
      <a href="#inicio">${t(copy.toTop)}</a>
    </div>
  </footer>
</body>
</html>
`.replace(/^[ \t]+$/gm, '');
}

await mkdir(new URL('./docs/en/', import.meta.url), { recursive: true });
await Promise.all([
  writeFile(new URL('./docs/index.html', import.meta.url), render('pt')),
  writeFile(new URL('./docs/en/index.html', import.meta.url), render('en')),
]);
