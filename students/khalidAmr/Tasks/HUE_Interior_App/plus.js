(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IC = {
    sofa: "M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2", table: "M3 9h18M5 9v9M19 9v9M8 13h8", lamp: "M8 3h8l2 7H6zM12 10v10M8 20h8", rug: "M3 7h18v10H3zM6 10h12M6 14h12", bed: "M3 18V8M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M6 11h3", night: "M5 6h14v13H5zM5 12h14M12 8.5v.01M12 15.5v.01", curt: "M3 4h18M5 4v16M9 4c0 8-1 12-4 16M19 4v16M15 4c0 8 1 12 4 16", lamp2: "M8 4h8l2 7H6zM12 11v6M9 20h6", dtable: "M3 9h18M6 9v10M18 9v10M3 9l2-3h14l2 3", chairs: "M7 4v9M7 13h9v7M7 13v7M16 13V4", pend: "M12 3v6M7 17a5 5 0 0 1 10 0zM12 9v3", sideb: "M3 7h18v10H3zM12 7v10M7 12h.01M17 12h.01M5 17v3M19 17v3", desk: "M3 8h18M5 8v12M19 8v12M9 12h6v4H9z", chair: "M8 3h8v8H8zM6 11h12v3H6zM12 14v5M8 21l4-2 4 2", shelf: "M5 3h14v18H5zM5 9h14M5 15h14", dlamp: "M6 20h8M10 20v-6M6 8l6-4 4 4-4 3z"
  };
  const ic = i => i[5] ? `<img src="${i[5]}" alt="">` : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[i[0]] || 'M4 4h16v16H4z'}"/></svg>`;
  const f = n => Math.round(n).toLocaleString('en-US');
  let email = 'guest';
  try {
    email = (JSON.parse(localStorage.getItem('hueDemoUser') || '{}').email) || 'guest';
  } catch (e) {}
  const K = k => `hue:${email}:${k}`, load = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(K(k))) ?? d;
    } catch (e) {
      return d;
    }
  }, save = (k, v) => {
    try {
      localStorage.setItem(K(k), JSON.stringify(v));
    } catch (e) {}
  };
  const toast = m => {
    const t = $('#toastMessage');
    t.textContent = m;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2400);
  };
  if ($('#shopList')) {
    let alt = load('alts', {}), fav = load('favs', []), cmp = [];
    const room = () => $('#budgetRoom').value, items = () => window.HUE_CATALOG[room()] || [];
    const price = i => alt[i[0]] ? i[4] : i[2];
    function render() {
      const list = items(), total = list.reduce((s, i) => s + price(i), 0), budget = +$('#budgetAmount').value || 0, saved = list.reduce((s, i) => s + (alt[i[0]] ? i[2] - i[4] : 0), 0);
      $('#shopList').innerHTML = `<h3 class="sp-h">Pieces for your ${room().toLowerCase()}</h3><p class="sp-note">Approximate EGP prices. Tap “Cheaper option” to swap a piece for a similar, lower-cost one.</p>` + list.map(i => `<div class="sp-row"><span class="sp-ic">${ic(i)}</span><div><strong>${alt[i[0]] ? i[3] : i[1]}</strong><small>${alt[i[0]] ? `Instead of ${i[1]} · saves EGP ${f(i[2] - i[4])}` : 'Original pick'}</small></div><b>EGP ${f(price(i))}</b><div class="sp-act"><button data-alt="${i[0]}">${alt[i[0]] ? 'Back to original' : 'Cheaper option'}</button><button data-fav="${i[0]}" aria-pressed="${fav.includes(i[0])}" aria-label="Favorite">${fav.includes(i[0]) ? '♥' : '♡'}</button><label><input type="checkbox" data-cmp="${i[0]}" ${cmp.includes(i[0]) ? 'checked' : ''}> Compare</label></div></div>`).join('') + `<div class="sp-total ${total > budget ? 'over' : ''}"><span>Total for these pieces</span><b>EGP ${f(total)}</b><small>${total > budget ? `Over your budget by EGP ${f(total - budget)}` : `Within budget · EGP ${f(budget - total)} left`}${saved ? ` · you saved EGP ${f(saved)}` : ''}</small></div>`;
      const c = cmp.map(id => list.find(i => i[0] === id)).filter(Boolean);
      $('#compareTray').innerHTML = c.length === 2 ? `<div class="sp-cmp">${c.map(i => `<div><strong>${i[1]}</strong><small>EGP ${f(i[2])}</small><small>${i[3]}: EGP ${f(i[4])}</small></div>`).join('')}<div><strong>Difference</strong><small>EGP ${f(Math.abs(c[0][2] - c[1][2]))} between the two originals</small></div></div>` : (c.length ? '<p class="sp-note">Pick one more piece to compare.</p>' : '');
    }
    $('#shopList').addEventListener('click', e => {
      const a = e.target.closest('[data-alt]'), h = e.target.closest('[data-fav]');
      if (a) {
        alt[a.dataset.alt] = !alt[a.dataset.alt];
        save('alts', alt);
        render();
      }
      if (h) {
        const id = h.dataset.fav;
        fav = fav.includes(id) ? fav.filter(x => x !== id) : [...fav, id];
        save('favs', fav);
        render();
        toast('Favorites saved to your profile.');
      }
    });
    $('#shopList').addEventListener('change', e => {
      const c = e.target.closest('[data-cmp]');
      if (!c)
        return;
      cmp = c.checked ? [...cmp, c.dataset.cmp].slice(-2) : cmp.filter(x => x !== c.dataset.cmp);
      render();
    });
    ['#budgetRoom', '#budgetAmount'].forEach(s => $(s).addEventListener('input', () => {
      cmp = [];
      render();
    }));
    render();
  }
  if ($('#designerGrid')) {
    let bk = load('bookings', []), flt = 'All';
    const D = window.HUE_DESIGNERS, st = ['All', ...new Set(D.map(d => d.s))];
    $('#dFilters').innerHTML = st.map(s => `<button class="wk-chip${s === 'All' ? ' active' : ''}" data-f="${s}">${s}</button>`).join('');
    const draw = () => {
      $('#designerGrid').innerHTML = D.filter(d => flt === 'All' || d.s === flt).map(d => `<article class="dz"><div class="dz-av">${d.n.replace(/^Eng\.?\s*/i, "")[0]}</div><h3>${d.n}</h3><p>${d.s} · ${d.c}</p><b>From EGP ${f(d.p)}</b><button class="eq-btn" data-book="${d.n}">${bk.includes(d.n) ? 'Request sent ✓' : 'Request a consultation'}</button>${d.me ? '<a class="dz-link" href="contact.html#work">See portfolio</a>' : ''}</article>`).join('');
    };
    $('#dFilters').addEventListener('click', e => {
      const b = e.target.closest('[data-f]');
      if (!b)
        return;
      flt = b.dataset.f;
      $$('#dFilters .wk-chip').forEach(x => x.classList.toggle('active', x === b));
      draw();
    });
    $('#designerGrid').addEventListener('click', e => {
      const b = e.target.closest('[data-book]');
      if (!b || bk.includes(b.dataset.book))
        return;
      bk.push(b.dataset.book);
      save('bookings', bk);
      draw();
      toast('Request saved. Connect a backend to send it for real.');
    });
    draw();
  }
  if ($('#spaceSec')) {
    const key = 'space', S = load(key, {});
    let photo = S.photo || '', pend = null;
    const v = id => +$(id).value || 0, $i = $('#spPhoto');
    const fill = () => {
      ['len', 'wid', 'hei'].forEach(k => {
        if (S[k])
          $('#sp_' + k).value = S[k];
      });
      $('#spNote').value = S.note || '';
      show();
    };
    function show() {
      $('#spClear').hidden = !photo;
      $('#spPrev').innerHTML = photo ? `<img src="${photo}" alt="Your space">` : '<span>No photo yet</span>';
      const l = v('#sp_len'), w = v('#sp_wid'), h = v('#sp_hei');
      $('#spCalc').textContent = l && w ? `Floor ${f(l * w * 10) / 10} m² · Walls ${h ? f(2 * (l + w) * h * 10) / 10 + ' m²' : 'add height'}` : 'Enter length and width to see the area.';
    }
    const fromImg = im => {
      const W = im.width || im.videoWidth, H = im.height || im.videoHeight, k = Math.min(1, 1000 / Math.max(W, H)), c = document.createElement('canvas');
      c.width = W * k;
      c.height = H * k;
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      photo = c.toDataURL('image/jpeg', .8);
      c.toBlob(b => {
        pend = new File([b], 'my-space.jpg', { type: 'image/jpeg' });
      }, 'image/jpeg', .8);
      show();
    };
    const onFile = inp => inp.addEventListener('change', () => {
      const fl = inp.files[0];
      if (!fl)
        return;
      const r = new FileReader();
      r.onload = () => {
        const im = new Image();
        im.onload = () => fromImg(im);
        im.src = r.result;
      };
      r.readAsDataURL(fl);
      inp.value = '';
    });
    onFile($i);
    onFile($('#spGallery'));
    async function openCam() {
      try {
        const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        const o = document.createElement('div');
        o.className = 'lb open';
        o.innerHTML = '<div class="cam-box"><video autoplay playsinline muted></video><div><button class="eq-btn" data-s type="button">Capture</button><button class="eq-btn ghost" data-c type="button">Cancel</button></div></div>';
        document.body.appendChild(o);
        const v = o.querySelector('video');
        v.srcObject = st;
        const end = () => {
          st.getTracks().forEach(t => t.stop());
          o.remove();
        };
        o.querySelector('[data-s]').onclick = () => {
          fromImg(v);
          end();
        };
        o.querySelector('[data-c]').onclick = end;
      } catch (e) {
        toast('Camera not available here. Choose a photo instead.');
        $('#spGallery').click();
      }
    }
    $('#spCamBtn').addEventListener('click', () => matchMedia('(pointer:coarse)').matches ? $i.click() : openCam());
    ['#sp_len', '#sp_wid', '#sp_hei'].forEach(s => $(s).addEventListener('input', show));
    $('#spClear').addEventListener('click', () => {
      photo = '';
      pend = null;
      $i.value = '';
      try {
        const d = load(key, {});
        delete d.photo;
        localStorage.setItem(K(key), JSON.stringify(d));
      } catch (e) {}
      show();
      toast('Photo removed.');
    });
    $('#spSave').addEventListener('click', () => {
      const d = {
        photo, len: v('#sp_len'), wid: v('#sp_wid'), hei: v('#sp_hei'), note: $('#spNote').value.trim()
      };
      try {
        localStorage.setItem(K(key), JSON.stringify(d));
        toast('Your space is saved on this device.');
      } catch (e) {
        toast('The photo is too large to save. Try a smaller one.');
      }
    });
    $('#spSend').addEventListener('click', async () => {
      const t = `Hello HUE, here is my space.\nSize: ${v('#sp_len')} × ${v('#sp_wid')} × ${v('#sp_hei')} m\n${$('#spNote').value}`;
      if (pend && pend.name && navigator.canShare && navigator.canShare({ files: [pend] })) {
        try {
          await navigator.share({
            files: [pend], text: t
          });
          return;
        } catch (e) {
          return;
        }
      }
      window.open('https://wa.me/201065250337?text=' + encodeURIComponent(t), '_blank', 'noopener');
      toast('Attach the photo in the chat. Direct sending needs a backend.');
    });
    fill();
  }
})();
