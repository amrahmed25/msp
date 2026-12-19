(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const body = document.body;
  const toast = $('#toastMessage');
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  
  const settingsPanel = $('#settingsPanel'), settingsBackdrop = $('#settingsBackdrop');
  function openSettings() {
    body.classList.add('settings-open');
    settingsPanel.setAttribute('aria-hidden', 'false');
    $('#settingsClose').focus();
  }
  function closeSettings() {
    body.classList.remove('settings-open');
    settingsPanel.setAttribute('aria-hidden', 'true');
    $('#settingsToggle').focus();
  }
  $('#settingsToggle').addEventListener('click', openSettings);
  $('#footerSettings').addEventListener('click', openSettings);
  $('#settingsClose').addEventListener('click', closeSettings);
  settingsBackdrop.addEventListener('click', closeSettings);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (body.classList.contains('settings-open'))
        closeSettings();
      if ($('#quizOverlay').classList.contains('open'))
        closeQuiz();
    }
  });
  const defaultPrefs = {
    theme: 'light', accent: '#b7654a'
  };
  let prefs = { ...defaultPrefs };
  try {
    prefs = {
      ...prefs, ...JSON.parse(localStorage.getItem('huePreferences') || '{}')
    };
  } catch (_) {}
  function applyPrefs() {
    let theme = prefs.theme;
    if (theme === 'system')
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    body.dataset.theme = theme;
    document.documentElement.style.setProperty('--accent', prefs.accent || defaultPrefs.accent);
    $$('[data-theme-choice]').forEach(b => b.classList.toggle('selected', b.dataset.themeChoice === prefs.theme));
    $$('.accent-option').forEach(b => b.classList.toggle('selected', b.dataset.accent === (prefs.accent || defaultPrefs.accent)));
    try {
      localStorage.setItem('huePreferences', JSON.stringify(prefs));
    } catch (_) {}
  }
  $$('[data-theme-choice]').forEach(btn => btn.addEventListener('click', () => {
    prefs.theme = btn.dataset.themeChoice;
    applyPrefs();
  }));
  $$('.accent-option').forEach(btn => btn.addEventListener('click', () => {
    prefs.accent = btn.dataset.accent;
    applyPrefs();
  }));
  $('#resetSettings').addEventListener('click', () => {
    prefs = { ...defaultPrefs };
    applyPrefs();
    notify('Appearance preferences reset.');
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    if (prefs.theme === 'system')
      applyPrefs();
  });
  applyPrefs();
  
  $('#mobileMenu').addEventListener('click', () => {
    $('.desktop-nav').classList.toggle('open');
  });
  $$('.desktop-nav a').forEach(a => a.addEventListener('click', () => $('.desktop-nav').classList.remove('open')));
 
  const overlay = $('#quizOverlay'), optionsBox = $('#quizOptions');
  const steps = [
    {
      kicker: 'YOUR SPACE, YOUR STORY · STEP 01', title: 'Which space are we shaping?', subtitle: 'Start with the room you want to make feel more like you.', key: 'room', options: [
        ['Bedroom', 'Restful, personal, and calm', '▱'], ['Living room', 'A place to gather and unwind', '⌂'], ['Dining room', 'Made for meals and moments', '◫'], ['Home office', 'A little more focus and flow', '⌘']
      ]
    },
    {
      kicker: 'LET’S FIND YOUR FEELING · STEP 02', title: 'Which mood speaks to you?', subtitle: 'Choose the design direction you naturally gravitate toward.', key: 'style', options: [
        ['Warm minimal', 'Simple forms, soft warmth', '◌'], ['Modern organic', 'Natural materials, gentle shapes', '✳'], ['Contemporary bold', 'Confident contrast and character', '↗'], ['Quiet luxury', 'Subtle details, timeless finishes', '◇']
      ]
    },
    {
      kicker: 'COLOR HAS A FEELING · STEP 03', title: 'Which palette feels right?', subtitle: 'There is no wrong answer — pick the colors you would love to live with.', key: 'palette', options: [
        ['Earth & clay', 'Terracotta, sand, and warm neutrals', '●'], ['Soft natural', 'Sage, cream, and pale oak', '✿'], ['Deep & dramatic', 'Charcoal, walnut, and muted accents', '◐'], ['Light & airy', 'Ivory, linen, and soft taupe', '○']
      ]
    },
    {
      kicker: 'MAKE IT REAL · STEP 04', title: 'What budget feels comfortable?', subtitle: 'A starting estimate helps HUE keep your ideas grounded. You can refine it later.', key: 'budget', options: [
        ['Under EGP 15k', 'A thoughtful refresh', '1'], ['EGP 15k–30k', 'A balanced update', '2'], ['EGP 30k–60k', 'More room to layer details', '3'], ['EGP 60k+', 'A full, considered transformation', '4']
      ]
    }
  ];
  const answers = {};
  let currentStep = 0;
  const iconMap = {
    'Bedroom': '▱', 'Living room': '⌂', 'Dining room': '◫', 'Home office': '⌘'
  };
  function openQuiz(prefillStyle) {
    currentStep = 0;
    Object.keys(answers).forEach(k => delete answers[k]);
    if (prefillStyle)
      answers.style = prefillStyle;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    renderStep();
  }
  function closeQuiz() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
  }
  function renderStep() {
    const step = steps[currentStep];
    $('#quizKicker').textContent = step.kicker;
    $('#quizTitle').textContent = step.title;
    $('#quizSubtitle').textContent = step.subtitle;
    $('#quizProgressBar').style.width = ((currentStep + 1) / steps.length * 100) + '%';
    $('#quizStepCount').textContent = String(currentStep + 1).padStart(2, '0') + ' / ' + String(steps.length).padStart(2, '0');
    $('#quizBack').disabled = currentStep === 0;
    $('#quizNext').textContent = currentStep === steps.length - 1 ? 'Create my HUE →' : 'Continue →';
    $('#quizNext').disabled = !answers[step.key];
    optionsBox.innerHTML = '';
    step.options.forEach(([name, desc, icon]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-option' + (answers[step.key] === name ? ' selected' : '');
      button.setAttribute('aria-pressed', answers[step.key] === name ? 'true' : 'false');
      button.innerHTML = `<span class="option-icon" aria-hidden="true">${icon}</span><span><strong>${name}</strong><small>${desc}</small></span>`;
      button.addEventListener('click', () => {
        answers[step.key] = name;
        $$('.quiz-option', optionsBox).forEach(b => {
          b.classList.remove('selected');
          b.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('selected');
        button.setAttribute('aria-pressed', 'true');
        $('#quizNext').disabled = false;
      });
      optionsBox.appendChild(button);
    });
    if (currentStep === steps.length - 1 && answers.room && answers.style && answers.palette)
      $('#quizNext').disabled = false;
  }
  function showResult() {
    const room = answers.room, style = answers.style, palette = answers.palette, budget = answers.budget;
    const P = {
      'Warm minimal': ['The Soft Minimalist', 'calm, edited, warm'], 'Modern organic': ['The Grounded Naturalist', 'tactile, earthy, easy'], 'Contemporary bold': ['The Confident Curator', 'daring, graphic, expressive'], 'Quiet luxury': ['The Quiet Collector', 'refined, patient, timeless']
    };
    const S2 = {
      'Earth & clay': 'Modern organic', 'Soft natural': 'Warm minimal', 'Deep & dramatic': 'Quiet luxury', 'Light & airy': 'Warm minimal'
    };
    let second = S2[palette];
    if (second === style)
      second = style === 'Warm minimal' ? 'Modern organic' : 'Warm minimal';
    const persona = P[style];
    const paletteColors = palette === 'Earth & clay' ? ['#d5bca4', '#b7654a', '#7d8572', '#f3efe7'] : palette === 'Soft natural' ? ['#dce0d1', '#7d8572', '#c9b69f', '#f3efe7'] : palette === 'Deep & dramatic' ? ['#20201e', '#6b5143', '#b7654a', '#a99d8f'] : ['#f3efe7', '#ded3c4', '#a99d8f', '#d4c5b3'];
    const budgetValues = {
      'Under EGP 15k': 'Under 15,000 EGP', 'EGP 15k–30k': '15,000–30,000 EGP', 'EGP 30k–60k': '30,000–60,000 EGP', 'EGP 60k+': '60,000+ EGP'
    };
    optionsBox.innerHTML = `<div class="quiz-result"><span class="result-kicker">YOUR FIRST HUE PROFILE</span><h3>${persona[0]}</h3><div class=\"persona-blend\" style=\"--a:70%\">${persona[1]}<i></i>70% ${style} · 30% ${second}, based on your palette</div><p>A starting direction for your ${room.toLowerCase()}, shaped around a ${palette.toLowerCase()} palette. This is a concept recommendation — refine it as you collect pieces and materials.</p><div class="result-swatches">${paletteColors.map(c => `<i style="--sw:${c}" title="${c}"></i>`).join('')}</div><div class="result-summary"><div><small>YOUR SPACE</small><strong>${room}</strong></div><div><small>COLOR MOOD</small><strong>${palette}</strong></div><div><small>PLANNING RANGE</small><strong>${budgetValues[budget]}</strong></div></div><button class="btn-primary-custom" id="saveProfile" style="margin-top:20px">Save my HUE profile <span>↗</span></button></div>`;
    $('#quizKicker').textContent = 'YOUR PERSONAL DESIGN DIRECTION';
    $('#quizTitle').textContent = 'A starting point that feels like you.';
    $('#quizSubtitle').textContent = 'Your preferences are ready to keep. You can revisit this flow and explore other directions anytime.';
    $('#quizProgressBar').style.width = '100%';
    $('#quizBack').disabled = true;
    $('#quizNext').disabled = false;
    $('#quizNext').textContent = 'Start again ↻';
    $('#quizStepCount').textContent = 'HUE / YOUR PROFILE';
    $('#saveProfile').addEventListener('click', () => {
      try {
        localStorage.setItem('hueDesignProfile', JSON.stringify({
          ...answers, createdAt: new Date().toISOString()
        }));
      } catch (_) {}
      notify('Your HUE profile is saved on this device.');
      closeQuiz();
    });
  }
  function startOrAdvance() {
    if (currentStep < steps.length - 1) {
      currentStep++;
      renderStep();
    } else if (optionsBox.querySelector('.quiz-result')) {
      currentStep = 0;
      Object.keys(answers).forEach(k => delete answers[k]);
      renderStep();
    } else {
      showResult();
    }
  }
  $('#quizNext').addEventListener('click', () => {
    if ($('#quizNext').disabled)
      return;
    if (currentStep === steps.length - 1 && !optionsBox.querySelector('.quiz-result'))
      showResult();
    else
      startOrAdvance();
  });
  $('#quizBack').addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      renderStep();
    }
  });
  $('#quizClose').addEventListener('click', closeQuiz);
  overlay.addEventListener('click', e => {
    if (e.target === overlay)
      closeQuiz();
  });
  ['#headerStart', '#heroStart', '#budgetStart', '#moodboardStart', '#footerStart'].forEach(id => $(id).addEventListener('click', () => openQuiz()));
  $$('.style-card').forEach(card => card.addEventListener('click', () => openQuiz(card.dataset.style)));
  $('#exploreStyles').addEventListener('click', e => {
    e.preventDefault();
    openQuiz();
  });
})();
