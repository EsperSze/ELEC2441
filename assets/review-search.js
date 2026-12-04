(() => {
  const dialog = document.getElementById('review-search');
  const field = dialog.querySelector('input');
  const scope = dialog.querySelector('select');
  const status = dialog.querySelector('[role="status"]');
  const list = dialog.querySelector('ul');
  const more = dialog.querySelector('.search-more');
  const items = [];
  const destinations = new Map();

  function clean(text) {
    return text.normalize('NFKC').replace(/\s+/g, ' ').trim();
  }
  function words(text) {
    return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  }
  function searchable(text) {
    return ' ' + words(text).join(' ') + ' ';
  }
  function add(kind, source, title, body, href) {
    const text = clean(body);
    items.push({kind, source, title, text, href, heading: searchable(title),
      content: searchable(source + ' ' + title + ' ' + text)});
  }

  // Read the authored HTML before MathJax replaces formulas. Hidden lecture tabs and
  // collapsed topics are intentionally included. Each heading owns its own passage.
  for (const panel of document.querySelectorAll('main > section')) {
    if (!/^(overview|lt[1-9])$/.test(panel.id)) continue;
    const source = panel.id === 'overview' ? 'Exam overview' : 'Review notes · ' + panel.id.toUpperCase();
    const records = [];
    function visit(parent, current) {
      for (const node of parent.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          if (current) current.parts.push(node.data);
          continue;
        }
        if (node.nodeType !== Node.ELEMENT_NODE ||
            node.matches('script, style, dialog, nav, button, .lecture-label, [role="tooltip"]')) continue;
        if (node.matches('h1, h2, h3, h4, summary')) {
          const title = clean(node.textContent);
          if (!node.id) {
            const base = 'search-' + panel.id + '-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            let id = base;
            for (let n = 2; document.getElementById(id); n++) id = base + '-' + n;
            node.id = id;
          }
          current = {node, title, parts: []};
          records.push(current);
          destinations.set(node.id, {panel, node});
        } else if (node.matches('details')) {
          visit(node, current);
        } else {
          if (current && node.hasAttribute('aria-describedby')) {
            const tip = document.getElementById(node.getAttribute('aria-describedby'));
            if (tip) current.parts.push(tip.textContent);
          }
          if (current && node.tagName === 'IMG') current.parts.push(node.alt);
          current = visit(node, current);
        }
      }
      return current;
    }
    visit(panel, null);
    for (const {node, title, parts} of records) {
      const parentTitle = node.parentElement.closest('details')?.querySelector(':scope > summary');
      const location = parentTitle && parentTitle !== node ? source + ' · ' + clean(parentTitle.textContent) : source;
      add('notes', location, title, parts.join(' '), '#' + node.id);
    }
  }

  for (const [id, papers] of Object.entries(window.elecQuizCollections)) {
    const panel = document.getElementById(id);
    for (const paper of papers) {
      for (const item of paper.items) {
        const location = (id === 'mcq' ? 'Past MCQ' : 'Lecture MCQ') + ' · ' +
          (id === 'mcq' ? paper.id : paper.section) + ' · Question ' + item.n;
        const target = id + '-' + paper.id + '-q' + item.n;
        destinations.set(target, {panel, paperId: String(paper.id)});
        add('practice', location, item.prompt, [item.code, item.alt, ...item.options].filter(Boolean).join(' · '), '#' + target);
      }
    }
  }
  window.elecSlidePages.forEach((pages, i) => {
    pages.forEach((page, j) => {
      if (page) add('slides', 'Original lecture slides', 'LT' + (i + 1) + ' · PDF page ' + (j + 1),
        page, 'lectures/LTN' + (i + 1) + '.pdf#page=' + (j + 1));
    });
  });

  function goTo(id, repeat = false) {
    const dest = destinations.get(id);
    if (!dest) return;
    // The contents rail already handles its own topic links on hash changes.
    if (!repeat && dest.node?.classList.contains('topic-anchor')) return;
    if (dest.paperId) {
      const select = dest.panel.querySelector('select');
      if (select.value !== dest.paperId) {
        select.value = dest.paperId;
        select.dispatchEvent(new Event('change'));
      }
    }
    showPage(dest.panel.id, id);
    const target = document.getElementById(id);
    for (let d = target.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    if (!target.matches('summary, [tabindex]')) target.tabIndex = -1;
    target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  }
  window.addEventListener('hashchange', () => goTo(location.hash.slice(1)));
  goTo(location.hash.slice(1));

  let results = [], terms = [];
  const batchSize = 25;

  function highlight(node, text) {
    let end = 0;
    for (const match of text.matchAll(/[\p{L}\p{N}]+/gu)) {
      if (!terms.some(term => match[0].toLowerCase().startsWith(term))) continue;
      node.append(text.slice(end, match.index));
      const mark = document.createElement('mark');
      mark.textContent = match[0];
      node.append(mark);
      end = match.index + match[0].length;
    }
    node.append(text.slice(end));
  }

  function excerpt(text) {
    if (text.length <= 155) return text;
    let best = 0, highest = 0;
    const found = [...text.matchAll(/[\p{L}\p{N}]+/gu)].filter(match =>
      terms.some(term => match[0].toLowerCase().startsWith(term)));
    for (let i = 0; i < found.length; i++) {
      const start = Math.max(0, found[i].index - 30);
      const matched = new Set();
      for (let j = i; j < found.length && found[j].index < start + 135; j++) {
        for (const term of terms) if (found[j][0].toLowerCase().startsWith(term)) matched.add(term);
      }
      if (matched.size > highest) { highest = matched.size; best = start; }
      if (highest === terms.length) break;
    }
    if (best && text[best - 1] !== ' ') {
      const space = text.lastIndexOf(' ', best);
      if (space >= 0 && best - space < 24) best = space + 1;
    }
    const end = Math.min(text.length, best + 155);
    return (best ? '…' : '') + text.slice(best, end).trim() + (end < text.length ? '…' : '');
  }

  function showBatch() {
    const start = list.children.length;
    for (const {item} of results.slice(start, start + batchSize)) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.href;
      const source = document.createElement('span');
      source.className = 'search-source';
      highlight(source, item.source);
      const title = document.createElement('strong');
      highlight(title, item.title);
      link.append(source, title);
      if (item.text) {
        const snippet = document.createElement('span');
        snippet.className = 'search-excerpt';
        highlight(snippet, excerpt(item.text));
        link.append(snippet);
      }
      if (item.kind === 'slides') {
        link.target = '_blank';
        link.rel = 'noopener';
      }
      row.append(link);
      list.append(row);
    }
    more.hidden = list.children.length >= results.length;
    if (start) list.children[start]?.querySelector('a').focus();
  }

  function search() {
    const query = clean(field.value);
    terms = [...new Set(words(query))];
    results = [];
    list.replaceChildren();
    more.hidden = true;
    list.parentElement.scrollTop = 0;
    if (!terms.length) {
      status.textContent = query ? 'Enter a word or number to search.' : 'Find a topic in the notes, lecture PDFs or MCQs.';
      return;
    }
    const phrase = ' ' + words(query).join(' ') + ' ';
    for (const item of items) {
      if (scope.value && scope.value !== item.kind) continue;
      if (!terms.every(term => item.content.includes(' ' + term))) continue;
      const score = (item.heading.includes(phrase) ? 12 : 0) +
        3 * terms.filter(term => item.heading.includes(' ' + term)).length +
        (item.content.includes(phrase) ? 5 : 0) + (item.kind === 'notes' ? 2 : 0);
      results.push({item, score});
    }
    results.sort((a, b) => b.score - a.score);
    status.textContent = results.length ? results.length + ' matching location' + (results.length === 1 ? '' : 's') :
      'No matching locations. Try fewer keywords or choose All sources.';
    showBatch();
  }
  function openSearch() {
    dialog.showModal();
    search();
    field.focus();
    field.select();
  }
  document.getElementById('open-review-search').addEventListener('click', openSearch);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !document.querySelector('dialog[open]') && !event.target.closest('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      openSearch();
    }
  });
  field.addEventListener('input', search);
  scope.addEventListener('change', search);
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    list.querySelector('a')?.focus();
  });
  more.addEventListener('click', showBatch);
  dialog.querySelector('.search-close').addEventListener('click', () => dialog.close());
  list.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !link.getAttribute('href').startsWith('#') || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    dialog.close();
    if (location.hash === link.hash) goTo(link.hash.slice(1), true);
    else location.hash = link.hash;
  });
})();
