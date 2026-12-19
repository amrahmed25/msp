(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], body = document.body;
  let toastTimer;
  function notify(m) {
    const t = $('#toastMessage');
    if (!t)
      return;
    t.textContent = m;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }
  const defaults = {
    theme: 'light', accent: '#b7654a'
  };
  let prefs = { ...defaults };
  try {
    prefs = {
      ...prefs, ...JSON.parse(localStorage.getItem('huePreferences') || '{}')
    };
  } catch (e) {}
  function applyPrefs() {
    let t = prefs.theme;
    if (t === 'system')
      t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    body.dataset.theme = t;
    document.documentElement.style.setProperty('--accent', prefs.accent || defaults.accent);
    $$('[data-theme-choice]').forEach(b => b.classList.toggle('selected', b.dataset.themeChoice === prefs.theme));
    $$('[data-accent]').forEach(b => b.classList.toggle('selected', b.dataset.accent === (prefs.accent || defaults.accent)));
    try {
      localStorage.setItem('huePreferences', JSON.stringify(prefs));
    } catch (e) {}
  }
  function openSettings() {
    body.classList.add('settings-open');
    $('#settingsPanel')?.setAttribute('aria-hidden', 'false');
  }
  function closeSettings() {
    body.classList.remove('settings-open');
    $('#settingsPanel')?.setAttribute('aria-hidden', 'true');
  }
  $('#settingsToggle')?.addEventListener('click', openSettings);
  $('#settingsClose')?.addEventListener('click', closeSettings);
  $('#settingsBackdrop')?.addEventListener('click', closeSettings);
  $$('[data-theme-choice]').forEach(b => b.addEventListener('click', () => {
    prefs.theme = b.dataset.themeChoice;
    applyPrefs();
  }));
  $$('[data-accent]').forEach(b => b.addEventListener('click', () => {
    prefs.accent = b.dataset.accent;
    applyPrefs();
  }));
  $('#resetSettings')?.addEventListener('click', () => {
    prefs = { ...defaults };
    applyPrefs();
    notify('Appearance preferences reset.');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape')
      closeSettings();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    if (prefs.theme === 'system')
      applyPrefs();
  });
  applyPrefs();
  $('#mobileMenu')?.addEventListener('click', () => $('.desktop-nav')?.classList.toggle('open'));
  $$('.desktop-nav a').forEach(a => a.addEventListener('click', () => $('.desktop-nav')?.classList.remove('open')));
  if ($('#authForm')) {
    let mode = 'login';
    const switchMode = m => {
      mode = m;
      $('#loginTab').classList.toggle('active', m === 'login');
      $('#signupTab').classList.toggle('active', m === 'signup');
      $('#nameField').hidden = m !== 'signup';
      $('#formTitle').textContent = m === 'login' ? 'Come on in.' : 'Make yourself at home.';
      $('#formSubtitle').textContent = m === 'login' ? 'Your next favorite space starts with a few ideas.' : 'Create a profile and start shaping your space.';
      $('#authSubmit').innerHTML = (m === 'login' ? 'Log in to HUE' : 'Create my profile') + ' <span>↗</span>';
      $('#authMessage').textContent = '';
    };
    $('#loginTab').addEventListener('click', () => switchMode('login'));
    $('#signupTab').addEventListener('click', () => switchMode('signup'));
    $('#forgotPassword').addEventListener('click', e => {
      e.preventDefault();
      $('#authMessage').textContent = 'Password reset needs a connected account service. This prototype stores no real credentials.';
    });
    $('#authForm').addEventListener('submit', e => {
      e.preventDefault();
      const email = $('#email').value.trim(), pass = $('#password').value, name = $('#userName').value.trim();
      if (!email || !pass || pass.length < 6 || (mode === 'signup' && !name)) {
        $('#authMessage').textContent = 'Please complete the fields. Password must be at least 6 characters.';
        return;
      }
      try {
        localStorage.setItem('hueDemoUser', JSON.stringify({
          email, name: name || email.split('@')[0]
        }));
      } catch (e) {}
      window.location.href = 'index.html';
    });
  }
  $$('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-filter]').forEach(b => b.classList.toggle('active', b === btn));
    $$('[data-category]').forEach(card => card.hidden = btn.dataset.filter !== 'all' && card.dataset.category !== btn.dataset.filter);
  }));
  $$('[data-pick-style]').forEach(btn => btn.addEventListener('click', () => {
    try {
      localStorage.setItem('hueSelectedStyle', btn.dataset.pickStyle);
    } catch (e) {}
    window.location.href = 'studio.html';
  }));
  if ($('#moodForm')) {
    try {
      const chosen = localStorage.getItem('hueSelectedStyle');
      if (chosen)
        $('#projectStyle').value = chosen;
    } catch (e) {}
    const loadBoards = () => {
      let boards = [];
      try {
        boards = JSON.parse(localStorage.getItem('hueMoodboards') || '[]');
      } catch (e) {}
      const box = $('#savedItems');
      box.innerHTML = '';
      if (!boards.length) {
        box.innerHTML = '<div class="saved-item"><span>No saved boards yet — create your first one.</span><span>＋</span></div>';
        return;
      }
      boards.forEach((b, i) => {
        const el = document.createElement('div');
        el.className = 'saved-item';
        el.innerHTML = `<span><strong>${b.name}</strong><br><small>${b.room} · ${b.style}</small></span><button data-delete-board="${i}" aria-label="Delete board">×</button>`;
        box.appendChild(el);
      });
      $$('[data-delete-board]').forEach(b => b.addEventListener('click', () => {
        boards.splice(+b.dataset.deleteBoard, 1);
        localStorage.setItem('hueMoodboards', JSON.stringify(boards));
        loadBoards();
      }));
    };
    loadBoards();
    $('#moodForm').addEventListener('submit', e => {
      e.preventDefault();
      const b = {
        name: $('#projectName').value.trim(), room: $('#projectRoom').value, style: $('#projectStyle').value, note: $('#projectNote').value.trim()
      };
      let boards = [];
      try {
        boards = JSON.parse(localStorage.getItem('hueMoodboards') || '[]');
      } catch (e) {}
      boards.unshift(b);
      localStorage.setItem('hueMoodboards', JSON.stringify(boards));
      $('#canvasTitle').textContent = b.name || b.style;
      loadBoards();
      notify('Moodboard saved on this device.');
    });
    $('#clearBoards').addEventListener('click', () => {
      localStorage.removeItem('hueMoodboards');
      loadBoards();
      notify('Saved moodboards cleared.');
    });
  }
  if ($('#budgetForm')) {
    const update = () => {
      const total = Math.max(0, Number($('#budgetAmount').value) || 0), room = $('#budgetRoom').value, priority = $('#budgetPriority').value;
      let pct = [50, 20, 15, 15];
      if (priority === 'furniture')
        pct = [60, 15, 10, 15];
      if (priority === 'materials')
        pct = [35, 35, 15, 15];
      if (priority === 'lighting')
        pct = [40, 15, 30, 15];
      const names = ['Furniture & essentials', 'Materials & finishes', 'Lighting', 'Finishing touches'];
      $('#budgetTotal').textContent = total.toLocaleString('en-US');
      $('#budgetResultRoom').textContent = 'A starting plan for your ' + room.toLowerCase() + '.';
      $('#budgetBars').innerHTML = names.map((n, i) => `<div class="budget-result-row"><span>${n}</span><b>${pct[i]}% · EGP ${(total * pct[i] / 100).toLocaleString('en-US', { maximumFractionDigits: 0 })}</b><div class="bar"><i style="width:${pct[i]}%"></i></div></div>`).join('');
    };
    $('#budgetForm').addEventListener('submit', e => {
      e.preventDefault();
      update();
      notify('Your planning split has been updated.');
    });
    $('#budgetAmount').addEventListener('input', update);
    $('#budgetPriority').addEventListener('change', update);
    $('#budgetRoom').addEventListener('change', update);
    update();
  }
})();
