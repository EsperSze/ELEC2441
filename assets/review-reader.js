(() => {
  for (const panel of document.querySelectorAll('main > section[id^="lt"]')) {
    if (!/^lt[1-9]$/.test(panel.id)) continue;
    const topics = [...panel.querySelectorAll('details')].filter(topic => !topic.parentElement.closest('details'));
    if (!topics.length) continue;
    topics.slice(1).forEach(topic => { topic.open = false; });
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'reading-toggle';
    const sync = () => {
      control.textContent = topics.every(t => t.open) ? 'Collapse all topics' : 'Expand all topics';
    };
    control.addEventListener('click', () => {
      const open = !topics.every(t => t.open);
      topics.forEach(topic => { topic.open = open; });
      sync();
    });
    topics.forEach(topic => topic.addEventListener('toggle', sync));
    sync();
    panel.querySelector('h1').after(control);
    let printState;
    window.addEventListener('beforeprint', () => {
      if (panel.hidden || printState) return;
      printState = topics.map(t => t.open);
      topics.forEach(t => { t.open = true; });
    });
    window.addEventListener('afterprint', () => {
      if (!printState) return;
      topics.forEach((t, i) => { t.open = printState[i]; });
      printState = null;
    });
  }
})();
