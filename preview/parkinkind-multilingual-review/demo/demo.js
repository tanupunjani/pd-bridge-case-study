(() => {
  const tabButtons = [...document.querySelectorAll('[role="tab"][data-view]')];
  const screens = [...document.querySelectorAll('.screen')];
  const toast = document.getElementById('toast');
  let author = 'Alex';
  let toastTimer;

  const primaryTabFor = view => ({ medication: 'home', caregiver: 'track' }[view] || view);
  function activate(view, moveFocus = false) {
    const selectedTab = primaryTabFor(view);
    tabButtons.forEach(button => {
      const selected = button.dataset.view === selectedTab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    screens.forEach(screen => {
      const selected = screen.id === `view-${view}`;
      screen.hidden = !selected;
      screen.classList.toggle('is-current', selected);
    });
    if (moveFocus) document.getElementById(`view-${view}`)?.focus({ preventScroll: true });
  }
  function announce(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => activate(button.dataset.view));
    button.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabButtons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length;
      tabButtons[next].focus();
      tabButtons[next].click();
    });
  });
  document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => activate(button.dataset.go, true)));
  document.getElementById('reset-demo').addEventListener('click', () => window.location.reload());

  document.querySelectorAll('[data-author]').forEach(button => button.addEventListener('click', () => {
    author = button.dataset.author;
    document.querySelectorAll('[data-author]').forEach(option => {
      const selected = option === button;
      option.classList.toggle('is-selected', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
  }));

  document.getElementById('add-observation').addEventListener('click', () => {
    const list = document.getElementById('entry-list');
    const article = document.createElement('article');
    article.className = 'entry-card';
    article.innerHTML = `<div class="entry-meta"><span>Everyday moment</span><span>Just now · sample</span></div><h3>A moment to remember</h3><p>A predefined fictional example was added to this screen. No personal text was entered.</p><footer><span>Written by ${author === 'Sam' ? 'Sam · supporter' : 'Alex'}</span><span class="entry-label">Sample</span></footer>`;
    list.prepend(article);
    const status = document.getElementById('track-status');
    status.textContent = `Fictional sample shown for this visit, attributed to ${author}. It is not saved.`;
    announce('Sample added for this visit only');
  });

  document.querySelectorAll('[data-dose]').forEach(button => button.addEventListener('click', () => {
    const states = { taken: 'Marked taken · sample only', snoozed: 'Reminder snoozed · sample only', skipped: 'Marked skipped · sample only' };
    document.getElementById('dose-state').textContent = states[button.dataset.dose];
    document.getElementById('dose-status').textContent = `${states[button.dataset.dose]}. This screen does not schedule notifications or store a dose record.`;
    announce(states[button.dataset.dose]);
  }));

  const ranges = {
    week: {
      title: 'This week', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      values: [1, 3, 2, 4, 3, 5, 6],
      description: 'Sample entries recorded by day: Monday 1, Tuesday 3, Wednesday 2, Thursday 4, Friday 3, Saturday 5, Sunday 6. Counts describe entries only.'
    },
    month: {
      title: 'This month', labels: ['1–4', '5–8', '9–12', '13–16', '17–20', '21–24', '25–28'],
      values: [2, 4, 3, 5, 4, 6, 4],
      description: 'Sample entries by four-day period: 1–4, 2; 5–8, 4; 9–12, 3; 13–16, 5; 17–20, 4; 21–24, 6; 25–28, 4. Counts describe entries only.'
    }
  };
  function lineFor(values) {
    const xs = [40, 130, 220, 310, 400, 490, 580];
    const ys = values.map(value => 172 - value * 18);
    return xs.map((x, i) => `${i ? 'L' : 'M'} ${x} ${ys[i]}`).join(' ');
  }
  document.querySelectorAll('[data-range]').forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.range;
    const item = ranges[key];
    document.querySelectorAll('[data-range]').forEach(option => {
      const selected = option === button;
      option.classList.toggle('is-selected', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    document.getElementById('chart-title').textContent = item.title;
    document.getElementById('chart-description').textContent = item.description;
    document.getElementById('chart-line').setAttribute('d', lineFor(item.values));
    const fillPath = lineFor(item.values);
    document.getElementById('chart-fill').setAttribute('d', `${fillPath} L 580 180 L 40 180 Z`);
    document.getElementById('chart-labels').innerHTML = item.labels.map(label => `<span>${label}</span>`).join('');
  }));

  const dialog = document.getElementById('report-dialog');
  function refreshReport() {
    const checked = [...document.querySelectorAll('[data-record]:checked')];
    document.getElementById('report-count').textContent = `${checked.length} sample ${checked.length === 1 ? 'note' : 'notes'} selected`;
    const content = document.getElementById('report-content');
    content.replaceChildren();
    if (checked.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'privacy-note';
      empty.textContent = 'No sample notes selected. Close this preview and choose a note if you would like to see one here.';
      content.append(empty);
    }
    checked.forEach(input => {
      const article = document.createElement('article');
      article.className = 'report-item';
      const data = {
        'Morning walk': ['Movement · Tuesday, 9:20 AM', 'Morning walk', 'Walked around the garden with a friend. Took a short rest on the way back. · Written by Alex'],
        'A quieter night': ['Sleep · Tuesday, 7:15 AM', 'A quieter night', 'Woke once and felt rested enough for the morning. · Written by Alex'],
        'Tea together': ['Caregiver observation · Monday, 6:10 PM', 'Tea together', 'We paused for tea after getting home. Alex said the conversation helped. · Written by Sam, supporter']
      }[input.dataset.record];
      article.innerHTML = `<span>${data[0]} · fictional sample</span><h3>${data[1]}</h3><p>${data[2]}</p>`;
      content.append(article);
    });
  }
  document.querySelectorAll('[data-record]').forEach(input => input.addEventListener('change', refreshReport));
  document.getElementById('open-report').addEventListener('click', () => {
    refreshReport();
    dialog.showModal();
  });
  const closeReport = () => dialog.close();
  document.getElementById('close-report').addEventListener('click', closeReport);
  document.getElementById('done-report').addEventListener('click', closeReport);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeReport(); });

  activate('home');
})();

(() => {
  const examples = {
    en: { lang: "en", dir: "ltr", text: "After lunch, my steps felt slower when I turned toward the hall." },
    gu: { lang: "gu", dir: "ltr", text: "બપોરના ભોજન પછી, હોલ તરફ વળતી વખતે મારા પગલાં ધીમા લાગ્યા." },
    hi: { lang: "hi", dir: "ltr", text: "दोपहर के भोजन के बाद, हॉल की ओर मुड़ते समय मेरे कदम धीमे लगे।" },
    ur: { lang: "ur", dir: "rtl", text: "دوپہر کے کھانے کے بعد، ہال کی طرف مڑتے وقت میرے قدم آہستہ محسوس ہوئے۔" }
  };
  const entry = document.getElementById("demo-language-entry");
  const choices = [...document.querySelectorAll("[data-demo-language]")];
  if (!entry || choices.length === 0) return;
  choices.forEach(button => button.addEventListener("click", () => {
    const sample = examples[button.dataset.demoLanguage];
    if (!sample) return;
    entry.classList.add("is-updating");
    entry.textContent = sample.text;
    entry.setAttribute("lang", sample.lang);
    entry.setAttribute("dir", sample.dir);
    choices.forEach(choice => {
      const selected = choice === button;
      choice.classList.toggle("is-selected", selected);
      choice.setAttribute("aria-pressed", String(selected));
    });
    requestAnimationFrame(() => entry.classList.remove("is-updating"));
  }));
})();
