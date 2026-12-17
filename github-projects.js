/* Additional portfolio projects: read public GitHub repository topics at page load.
 * No GitHub token, account password, backend, or new deployment is required. */
(() => {
  'use strict';

  const USERNAME = 'kareemtemitope';
  const TOPIC = 'portfolio';

  // These four projects are already presented with curated descriptions in index.html.
  // Normalize repository names to avoid duplicate cards when punctuation/case differs.
  const normalizedName = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
  const curated = new Set([
    'credit-card-fraud-detection', 'credit-card-fraud-detection-system',
    'customer-shopping-behaviour-analysis', 'customer-shopping-behavior-analysis',
    'customer-shopping-behaviour', 'customer-shopping-behavior',
    'customer-shopping-trends-analysis', 'customer-shopping-analysis',
    'nigeria-insecurity-analysis', 'nigerian-insecurity-analysis',
    'movie-recommendation-system',
    `${USERNAME}.github.io`
  ].map(normalizedName));

  function eligibleProjects(repositories) {
    const seen = new Set();
    return repositories.filter(repo => {
      if (!repo || typeof repo.name !== 'string' || !/^[\w.-]+$/.test(repo.name)) return false;
      if (typeof repo.owner?.login !== 'string' || repo.owner.login.toLowerCase() !== USERNAME) return false;
      if (repo.private !== false || (repo.visibility && repo.visibility !== 'public')) return false;
      if (!Array.isArray(repo.topics) || !repo.topics.includes(TOPIC)) return false;
      const key = normalizedName(repo.name);
      if (curated.has(key) || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  async function fetchRepositories(fetchImpl, signal) {
    const results = [];
    const perPage = 100;
    for (let page = 1; ; page += 1) {
      const url = new URL(`https://api.github.com/users/${USERNAME}/repos`);
      url.search = new URLSearchParams({
        type: 'owner', sort: 'updated', direction: 'desc',
        per_page: String(perPage), page: String(page)
      }).toString();
      const response = await fetchImpl(url.href, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-cache',
        credentials: 'omit',
        signal
      });
      if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
      const repos = await response.json();
      if (!Array.isArray(repos)) throw new Error('Unexpected repository response');
      results.push(...repos);
      // Follow pagination via page size; no additional request for smaller accounts.
      if (repos.length < perPage) return results;
    }
  }

  function readableName(name) {
    const acronyms = { ai: 'AI', ml: 'ML', sql: 'SQL', bi: 'BI', nlp: 'NLP', api: 'API', csv: 'CSV', eda: 'EDA', etl: 'ETL' };
    return name.replace(/[-_]+/g, ' ').trim().split(/\s+/).map(word =>
      acronyms[word.toLowerCase()] || word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }

  function cardData(repo) {
    return {
      title: readableName(repo.name),
      description: typeof repo.description === 'string' && repo.description.trim()
        ? repo.description.trim() : 'Explore the repository for documentation, code and project details.',
      tags: [...new Set([
        ...(typeof repo.language === 'string' && repo.language.trim() ? [repo.language] : []),
        ...repo.topics.filter(topic => typeof topic === 'string' && topic !== TOPIC)
      ])].slice(0, 6),
      // Construct a fixed GitHub URL instead of trusting arbitrary returned links.
      link: `https://github.com/${USERNAME}/${encodeURIComponent(repo.name)}`
    };
  }

  function addElement(doc, parent, tag, className, content) {
    const element = doc.createElement(tag);
    if (className) element.className = className;
    // textContent prevents repository descriptions or tags being interpreted as HTML.
    if (content !== undefined) element.textContent = content;
    parent.appendChild(element);
    return element;
  }

  function renderCard(doc, repo) {
    const data = cardData(repo);
    const card = doc.createElement('article');
    card.className = 'project-card github-project-card';
    const body = addElement(doc, card, 'div', 'project-body');
    addElement(doc, body, 'h3', '', data.title);
    addElement(doc, body, 'p', '', data.description);
    if (data.tags.length) {
      const tags = addElement(doc, body, 'div', 'tags');
      data.tags.forEach(tag => addElement(doc, tags, 'span', '', tag));
    }
    const link = addElement(doc, body, 'a', 'project-link', 'View source code ');
    link.href = data.link;
    const arrow = addElement(doc, link, 'span', '', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    return card;
  }

  async function syncProjects(doc, fetchImpl) {
    const section = doc.getElementById('github-projects');
    const grid = doc.getElementById('github-project-grid');
    const status = doc.getElementById('github-project-status');
    if (!section || !grid || !status) return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      status.hidden = false;
      status.textContent = 'Checking for additional projects…';
      const repositories = await fetchRepositories(fetchImpl, controller.signal);
      const projects = eligibleProjects(repositories);
      grid.replaceChildren(...projects.map(repo => renderCard(doc, repo)));
      section.hidden = projects.length === 0;
      status.hidden = true;
      status.textContent = '';
    } catch {
      // The four curated projects and the GitHub profile link always remain visible.
      section.hidden = true;
      grid.replaceChildren();
      status.hidden = false;
      status.textContent = 'Additional projects are temporarily unavailable. View the GitHub profile for the latest work.';
    } finally {
      clearTimeout(timeout);
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { eligibleProjects, fetchRepositories, cardData, renderCard, syncProjects };
  }
  if (typeof document !== 'undefined' && typeof fetch === 'function') {
    syncProjects(document, fetch.bind(globalThis));
  }
})();
