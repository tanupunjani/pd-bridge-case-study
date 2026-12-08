(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A muted three-scene Pexels montage, user-pausable and disabled for reduced motion.
  const heroVideo = document.querySelector('#hero-video');
  const bufferVideo = document.querySelector('#hero-video-buffer');
  const motionToggle = document.querySelector('#hero-motion-toggle');
  const sceneCaption = document.querySelector('#hero-scene-caption');
  if (heroVideo && bufferVideo && motionToggle) {
    const scenes = [
      { src: 'assets/video/film-journal-7260651.mp4', caption: 'A quiet moment, held with care.' },
      { src: 'assets/video/film-companionship-6815920.mp4', caption: 'The day is better shared.' },
      { src: 'assets/video/film-appointment-6998086.mp4', caption: 'A conversation, at your pace.' }
    ];
    const players = [heroVideo, bufferVideo];
    let activeVideo = heroVideo;
    let standbyVideo = bufferVideo;
    let currentScene = 0;
    let userPaused = false;
    let transitioning = false;
    let cancelTransition = null;

    const setMotionLabel = (isPlaying) => {
      motionToggle.hidden = false;
      motionToggle.textContent = isPlaying ? 'Pause moving image' : 'Play moving image';
    };
    const resetStandby = (video) => {
      video.pause();
      video.classList.remove('is-playing');
      video.removeAttribute('src');
      video.preload = 'none';
      video.load();
    };
    const stopTransition = (video) => {
      video.removeEventListener('playing', startTransition);
      video.removeEventListener('error', failTransition);
      resetStandby(video);
      transitioning = false;
      cancelTransition = null;
    };
    let startTransition = () => {};
    let failTransition = () => {};
    const showPlaybackControl = () => setMotionLabel(false);

    if (reduced) {
      players.forEach((video) => { video.pause(); video.hidden = true; });
      motionToggle.hidden = true;
    } else {
      const switchScene = () => {
        if (transitioning || userPaused || activeVideo.paused) return;
        transitioning = true;
        const nextIndex = (currentScene + 1) % scenes.length;
        const nextVideo = standbyVideo;
        resetStandby(nextVideo);
        nextVideo.preload = 'auto';
        nextVideo.src = scenes[nextIndex].src;
        nextVideo.load();
        const previousVideo = activeVideo;
        let completed = false;
        startTransition = () => {
          if (completed) return;
          completed = true;
          nextVideo.removeEventListener('playing', startTransition);
          nextVideo.removeEventListener('error', failTransition);
          nextVideo.classList.add('is-playing');
          previousVideo.classList.remove('is-playing');
          activeVideo = nextVideo;
          standbyVideo = previousVideo;
          currentScene = nextIndex;
          if (sceneCaption) sceneCaption.textContent = scenes[currentScene].caption;
          setMotionLabel(true);
          cancelTransition = null;
          window.setTimeout(() => {
            previousVideo.pause();
            previousVideo.removeAttribute('src');
            previousVideo.preload = 'none';
            previousVideo.load();
            transitioning = false;
          }, 1350);
        };
        failTransition = () => {
          if (completed) return;
          completed = true;
          stopTransition(nextVideo);
          showPlaybackControl();
        };
        cancelTransition = () => stopTransition(nextVideo);
        nextVideo.addEventListener('playing', startTransition, { once: true });
        nextVideo.addEventListener('error', failTransition, { once: true });
        nextVideo.play().catch(failTransition);
      };

      players.forEach((video) => {
        video.addEventListener('playing', () => {
          if (video === activeVideo) {
            video.classList.add('is-playing');
            setMotionLabel(true);
          }
        });
        video.addEventListener('timeupdate', () => {
          if (video !== activeVideo || transitioning || video.paused || !Number.isFinite(video.duration)) return;
          if (video.duration - video.currentTime <= 1.05) switchScene();
        });
        video.addEventListener('error', () => {
          if (video === activeVideo) showPlaybackControl();
        }, { once: true });
      });

      heroVideo.play().catch(showPlaybackControl);
      motionToggle.addEventListener('click', () => {
        if (userPaused) {
          userPaused = false;
          activeVideo.play().catch(showPlaybackControl);
          return;
        }
        userPaused = true;
        cancelTransition?.();
        players.forEach((video) => video.pause());
        setMotionLabel(false);
      });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          cancelTransition?.();
          players.forEach((video) => video.pause());
        } else if (!userPaused) {
          activeVideo.play().catch(showPlaybackControl);
        }
      });
    }
  }

  // Mobile navigation is button-driven and closes after an in-page selection.
  const menuButton = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menuButton && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
  }

  // Reveal is short, one-time, and entirely skipped when motion is reduced.
  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  if (reduced || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty('--delay', `${entry.target.dataset.delay || 0}ms`);
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.13, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // A new card takes the reading position while its predecessor recedes.
  const storyCards = [...document.querySelectorAll('.story-stack-list .stack-card')];
  if (!reduced && storyCards.length) {
    let updatePending = false;
    const updateStack = () => {
      updatePending = false;
      const staticLayout = window.matchMedia('(max-width: 820px)').matches;
      const stickyTop = 94;
      storyCards.forEach((card, index) => {
        const next = storyCards[index + 1];
        const start = window.innerHeight * 0.75;
        const progress = staticLayout || !next ? 0 : Math.max(0, Math.min(1, (start - next.getBoundingClientRect().top) / (start - stickyTop)));
        card.style.setProperty('--stack-scale', (1 - 0.045 * progress).toFixed(3));
        card.style.setProperty('--stack-rotate-x', `${(-1.5 * progress).toFixed(2)}deg`);
        card.style.setProperty('--stack-lift', `${(-12 * progress).toFixed(1)}px`);
      });
    };
    const scheduleStackUpdate = () => {
      if (updatePending) return;
      updatePending = true;
      window.requestAnimationFrame(updateStack);
    };
    window.addEventListener('scroll', scheduleStackUpdate, { passive: true });
    window.addEventListener('resize', scheduleStackUpdate, { passive: true });
    scheduleStackUpdate();
  }

  // Folder tabs follow the WAI-ARIA tabs keyboard model.
  const folderTabs = [...document.querySelectorAll('.folder-tab')];
  const activateFolder = (tab, moveFocus = false) => {
    const id = tab.getAttribute('aria-controls');
    folderTabs.forEach((candidate) => {
      const active = candidate === tab;
      candidate.classList.toggle('is-active', active);
      candidate.setAttribute('aria-selected', String(active));
      candidate.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(candidate.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      }
    });
    if (moveFocus) tab.focus();
  };
  folderTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateFolder(tab));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight') next = folderTabs[(index + 1) % folderTabs.length];
      if (event.key === 'ArrowLeft') next = folderTabs[(index - 1 + folderTabs.length) % folderTabs.length];
      if (event.key === 'Home') next = folderTabs[0];
      if (event.key === 'End') next = folderTabs[folderTabs.length - 1];
      if (next) { event.preventDefault(); activateFolder(next, true); }
    });
  });

  // Synthetic graph: selectable dates, with a text status for assistive technology.
  const graphData = {
    week: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: [2, 4, 3, 5, 2, 4, 3], title: 'Observations by day', range: 'synthetic sample week' },
    month: { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], values: [10, 14, 9, 12], title: 'Observations by week', range: 'synthetic sample month' }
  };
  const graph = document.querySelector('#sample-chart');
  const graphLine = document.querySelector('#chart-path');
  const graphFill = document.querySelector('#chart-fill');
  const graphDots = document.querySelector('#chart-dots');
  const graphLabels = document.querySelector('#chart-x-labels');
  const graphDataList = document.querySelector('#chart-data-list');
  const graphTitle = document.querySelector('#chart-title');
  const graphStatus = document.querySelector('#chart-status');
  const rangeButtons = [...document.querySelectorAll('.range-button')];
  const svgNS = 'http://www.w3.org/2000/svg';
  const plot = (data) => {
    if (!graph || !graphLine || !graphDots || !graphLabels) return;
    const max = data.values.length > 5 ? 16 : 6;
    const x0 = 55, x1 = 690, y0 = 245, y1 = 35;
    const points = data.values.map((value, index) => ({
      x: x0 + (x1 - x0) * index / Math.max(1, data.values.length - 1),
      y: y0 - Math.min(value, max) / max * (y0 - y1), value, label: data.labels[index]
    }));
    const path = points.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
    graphLine.setAttribute('d', path);
    if (graphFill) graphFill.setAttribute('d', `${path} L ${x1} ${y0} L ${x0} ${y0} Z`);
    graphDots.replaceChildren();
    if (graphDataList) graphDataList.replaceChildren();
    points.forEach((point) => {
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', point.x.toFixed(1)); circle.setAttribute('cy', point.y.toFixed(1)); circle.setAttribute('r', '6');
      circle.setAttribute('class', 'chart-point'); circle.setAttribute('aria-hidden', 'true');
      const describe = () => { if (graphStatus) graphStatus.textContent = `Synthetic example: ${point.value} observations recorded on ${point.label}. Not user data or a health measurement.`; };
      circle.addEventListener('click', describe);
      graphDots.append(circle);
      if (graphDataList) {
        const entry = document.createElement('button'); entry.type = 'button'; entry.className = 'chart-data-button';
        entry.setAttribute('aria-describedby', 'chart-description');
        const day = document.createElement('span'); day.textContent = point.label;
        const value = document.createElement('strong'); value.textContent = String(point.value);
        entry.append(day, value); entry.addEventListener('click', describe); graphDataList.append(entry);
      }
    });
    graphLabels.replaceChildren(...points.map((point) => {
      const label = document.createElement('span'); label.textContent = point.label; return label;
    }));
    if (graphTitle) graphTitle.textContent = data.title;
    graph.setAttribute('aria-label', `Illustrative synthetic sample chart: ${data.title.toLowerCase()}. Select a sample day below to read a count.`);
    if (graphStatus) graphStatus.textContent = `Showing a ${data.range}. Select a sample day below to read its example count.`;
  };
  if (graph) {
    plot(graphData.week);
    rangeButtons.forEach((button) => button.addEventListener('click', () => {
      const data = graphData[button.dataset.range];
      if (!data) return;
      rangeButtons.forEach((candidate) => {
        const selected = candidate === button;
        candidate.classList.toggle('is-selected', selected);
        candidate.setAttribute('aria-pressed', String(selected));
      });
      plot(data);
    }));
  }

  // One dialog explains several existing screens without collecting information.
  const featureCopy = {
    observation: ['Observation notes', 'Choose a category or write a note in your own words. It is saved only after you choose Save.'],
    medication: ['Medication routines', 'Enter the medication name, prescribed-dose text, and schedule yourself. ParkinKind does not calculate or recommend a dose or schedule.'],
    voice: ['Optional voice notes', 'Choose Start to record, review the audio, then decide whether to save or discard it. The app does not transcribe or upload the recording.'],
    help: ['Help and caregiver support', 'Enter contact details and review them first. The Phone handoff happens only if you choose Open Phone; no call is placed automatically.']
  };
  const dialog = document.querySelector('#feature-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogCopy = document.querySelector('#dialog-copy');
  const done = document.querySelector('#dialog-done');
  let returnFocus = null;
  document.querySelectorAll('[data-dialog]').forEach((trigger) => trigger.addEventListener('click', () => {
    const content = featureCopy[trigger.dataset.dialog];
    if (!content || !dialog || !dialogTitle || !dialogCopy) return;
    returnFocus = trigger;
    dialogTitle.textContent = content[0]; dialogCopy.textContent = content[1];
    dialog.showModal(); done?.focus();
  }));
  done?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('close', () => returnFocus?.focus());

  // Manual, circular perspective gallery. It never auto-rotates.
  const screens = [
    { title: 'Track', src: 'assets/screenshots/track-synthetic.jpg', alt: 'Current app Track screenshot with synthetic examples.' },
    { title: 'Insights', src: 'assets/screenshots/insights-synthetic.jpg', alt: 'Current app Insights screenshot with synthetic examples.' },
    { title: 'Visits', src: 'assets/screenshots/visits-synthetic.jpg', alt: 'Current app Visits screenshot with synthetic examples.' },
    { title: 'Report selection', src: 'assets/screenshots/report-selection-synthetic.jpg', alt: 'Current app report selection screenshot with synthetic examples.' }
  ];
  const stage = document.querySelector('#perspective-stage');
  const count = document.querySelector('#gallery-count');
  let current = 0;
  const drawGallery = () => {
    if (!stage) return;
    const entries = [
      { offset: -1, className: 'is-left', label: 'Previous app screen' },
      { offset: 0, className: 'is-current', label: 'Current app screen' },
      { offset: 1, className: 'is-right', label: 'Next app screen' }
    ];
    stage.replaceChildren(...entries.map(({ offset, className, label }) => {
      const index = (current + offset + screens.length) % screens.length;
      const item = screens[index];
      const button = document.createElement('button');
      button.type = 'button'; button.className = `gallery-tile ${className}`;
      button.setAttribute('aria-label', `${label}: ${item.title}. Activate to select.`);
      const image = document.createElement('img'); image.src = item.src; image.alt = item.alt; image.width = 1320; image.height = 2868; image.loading = 'lazy';
      const caption = document.createElement('span'); caption.className = 'tile-label'; caption.textContent = item.title;
      button.append(image, caption);
      button.addEventListener('click', () => { current = index; drawGallery(); });
      return button;
    }));
    if (count) count.textContent = `Screen ${current + 1} of ${screens.length} · ${screens[current].title}`;
  };
  drawGallery();
  document.querySelector('.gallery-prev')?.addEventListener('click', () => { current = (current - 1 + screens.length) % screens.length; drawGallery(); });
  document.querySelector('.gallery-next')?.addEventListener('click', () => { current = (current + 1) % screens.length; drawGallery(); });
  if (reduced) document.documentElement.classList.add('reduce-motion');
})();

// Original editorial story: optional, user-controlled and inert for reduced motion.
(() => {
  const frame = document.querySelector('#illustrated-frame');
  const status = document.querySelector('#illustrated-status');
  const steps = [...document.querySelectorAll('[data-story-step]')];
  const words = [
    'A moment can be noticed without turning it into a score.',
    'Write only the context you want to keep in your own words.',
    'An optional voice note begins only when you choose to record.',
    'A family member can help record an observation on the same device.',
    'Look back at the entries you chose to save, without diagnosis or prediction.',
    'Choose entries for a factual appointment report.',
    'Bring the report to a conversation with your healthcare professional.'
  ];
  steps.forEach(button => button.addEventListener('click', () => {
    const index = Number(button.dataset.storyStep);
    if (!frame || !status || !Number.isInteger(index) || !words[index]) return;
    frame.dataset.step = String(index);
    const scene = frame.querySelector('img');
    if (scene) scene.src = `assets/illustrations/step-${index + 1}.svg`;
    status.textContent = words[index];
    steps.forEach(candidate => {
      const active = candidate === button;
      candidate.classList.toggle('is-active', active);
      candidate.setAttribute('aria-pressed', String(active));
    });
  }));
})();

(() => {
  const examples = {
    en: { lang: "en", dir: "ltr", text: "After lunch, my steps felt slower when I turned toward the hall." },
    gu: { lang: "gu", dir: "ltr", text: "બપોરના ભોજન પછી, હોલ તરફ વળતી વખતે મારા પગલાં ધીમા લાગ્યા." },
    hi: { lang: "hi", dir: "ltr", text: "दोपहर के भोजन के बाद, हॉल की ओर मुड़ते समय मेरे कदम धीमे लगे।" },
    ur: { lang: "ur", dir: "rtl", text: "دوپہر کے کھانے کے بعد، ہال کی طرف مڑتے وقت میرے قدم آہستہ محسوس ہوئے۔" }
  };
  const entry = document.getElementById("language-entry");
  const choices = [...document.querySelectorAll("[data-story-language]")];
  if (!entry || choices.length === 0) return;
  choices.forEach(button => button.addEventListener("click", () => {
    const sample = examples[button.dataset.storyLanguage];
    if (!sample) return;
    entry.classList.add("is-updating");
    entry.textContent = sample.text;
    entry.setAttribute("lang", sample.lang);
    entry.setAttribute("dir", sample.dir);
    choices.forEach(choice => {
      const selected = choice === button;
      choice.classList.toggle("is-current", selected);
      choice.setAttribute("aria-pressed", String(selected));
    });
    requestAnimationFrame(() => entry.classList.remove("is-updating"));
  }));
})();
