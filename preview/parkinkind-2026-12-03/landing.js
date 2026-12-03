(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const menuButton = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const header = document.querySelector('.site-header');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 34);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        menuButton.focus();
      }
    });
  }

  const cards = [...document.querySelectorAll('[data-gallery-card]')];
  const galleryStatus = document.querySelector('#gallery-status');
  let activeCard = 0;
  function renderGallery() {
    const slots = [-2, -1, 0, 1, 2];
    cards.forEach((card, index) => {
      const offset = (index - activeCard + cards.length) % cards.length;
      const position = offset === 0 ? 0 : offset <= Math.floor(cards.length / 2) ? offset : offset - cards.length;
      const className = position === 0 ? 'is-center' : position === -1 ? 'is-left-1' : position === -2 ? 'is-left-2' : position === 1 ? 'is-right-1' : 'is-right-2';
      const slot = slots.indexOf(position);
      card.style.gridColumn = String(slot + 1);
      card.classList.remove('is-center', 'is-left-1', 'is-left-2', 'is-right-1', 'is-right-2');
      card.classList.add(className);
      card.setAttribute('aria-hidden', position === 0 ? 'false' : 'true');
      card.inert = position !== 0;
    });
    if (galleryStatus) {
      const title = cards[activeCard].querySelector('h3')?.textContent?.trim().replace(/[.!?]+$/, '');
      galleryStatus.textContent = `Showing feature ${activeCard + 1} of ${cards.length}${title ? `: ${title}` : ''}. Use the previous and next buttons to explore.`;
    }
  }
  function moveGallery(step) {
    if (!cards.length) return;
    activeCard = (activeCard + step + cards.length) % cards.length;
    renderGallery();
  }
  document.querySelector('#gallery-prev')?.addEventListener('click', () => moveGallery(-1));
  document.querySelector('#gallery-next')?.addEventListener('click', () => moveGallery(1));
  if (cards.length) renderGallery();

  const featureCopy = {
    capture: ['A note, in your words', 'Choose an observation, add context if you wish, then review it before saving. The journal keeps the wording and time you recorded.'],
    voice: ['An optional voice note', 'Record and replay a short voice note on your device when speaking feels easier than typing. You decide whether to keep or delete it.'],
    visit: ['Prepare for a visit', 'Browse your history, select the entries you want to include, and review them before creating an appointment report.']
  };
  const dialog = document.querySelector('#feature-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogCopy = document.querySelector('#dialog-copy');
  const dialogDone = document.querySelector('#dialog-done');
  document.querySelectorAll('[data-feature]').forEach(button => button.addEventListener('click', () => {
    const copy = featureCopy[button.dataset.feature];
    if (!copy || !dialog) return;
    document.querySelector('#dialog-kicker').textContent = 'Inside ParkinKind';
    dialogTitle.textContent = copy[0];
    dialogCopy.textContent = copy[1];
    dialog.showModal();
    dialogDone.focus();
  }));
  dialogDone?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener('close', () => document.querySelector('.hotspot:focus')?.blur());

  const chartRanges = {
    week: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: [2, 4, 3, 5, 3, 4, 2], title: 'Observations this week', period: '7 days', aria: 'Illustrative sample observations by day of week' },
    month: { labels: ['1–4', '5–8', '9–12', '13–16', '17–20', '21–24', '25–28'], values: [3, 5, 2, 4, 6, 3, 4], title: 'Observations this month', period: '4 weeks', aria: 'Illustrative sample observations across four weeks' }
  };
  const line = document.querySelector('#chart-line');
  const area = document.querySelector('#chart-area');
  const points = document.querySelector('#chart-points');
  const labels = document.querySelector('#chart-x-labels');
  function drawChart(range) {
    const data = chartRanges[range];
    if (!data || !line || !area || !points || !labels) return;
    const x0 = 24, x1 = 540, yTop = 32, yBottom = 212, max = 6;
    const coords = data.values.map((value, index) => ({
      x: x0 + (x1 - x0) * index / (data.values.length - 1),
      y: yBottom - (yBottom - yTop) * value / max,
      value,
      label: data.labels[index]
    }));
    const d = coords.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
    line.setAttribute('d', d);
    area.setAttribute('d', `${d} L ${x1} ${yBottom} L ${x0} ${yBottom} Z`);
    points.replaceChildren(...coords.map(point => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('class', 'chart-point');
      circle.setAttribute('cx', point.x.toFixed(1));
      circle.setAttribute('cy', point.y.toFixed(1));
      circle.setAttribute('r', '6');
      circle.setAttribute('aria-label', `${point.label}: ${point.value} illustrative entries`);
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${point.label}: ${point.value} illustrative entries`;
      circle.append(title);
      return circle;
    }));
    labels.replaceChildren(...data.labels.map(label => {
      const span = document.createElement('span');
      span.textContent = label;
      return span;
    }));
    document.querySelector('#chart-title').textContent = data.title;
    document.querySelector('#chart-period').textContent = data.period;
    document.querySelector('#chart-panel').setAttribute('aria-labelledby', `range-${range}`);
    document.querySelector('#insights-chart').setAttribute('aria-label', data.aria);
    document.querySelector('#insights-chart title').textContent = `Illustrative sample only: ${data.aria.toLowerCase()}`;
    document.querySelector('#chart-description').textContent = `Illustrative sample only. ${range === 'week' ? 'Seven daily' : 'Four weekly'} values; not user data.`;
  }
  const rangeTabs = [...document.querySelectorAll('[data-range]')];
  function activateRange(tab, focus = false) {
    rangeTabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    drawChart(tab.dataset.range);
    if (focus) tab.focus();
  }
  rangeTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateRange(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? rangeTabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + rangeTabs.length) % rangeTabs.length;
      activateRange(rangeTabs[next], true);
    });
  });
  activateRange(rangeTabs[0]);

  const folderTabs = [...document.querySelectorAll('[data-folder]')];
  function activateFolder(tab, focus = false) {
    folderTabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      item.classList.toggle('is-active', selected);
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !selected;
      panel.classList.toggle('is-active', selected);
    });
    if (focus) tab.focus();
  }
  folderTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateFolder(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? folderTabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + folderTabs.length) % folderTabs.length;
      activateFolder(folderTabs[next], true);
    });
  });

  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll('.story-section, .feature-section, .hotspot-section, .insights-section, .visit-section, .care-section, .privacy-band, .availability').forEach(section => {
      section.setAttribute('data-reveal', '');
      observer.observe(section);
    });
  }
})();
