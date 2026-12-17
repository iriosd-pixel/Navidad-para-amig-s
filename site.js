(() => {
  'use strict';
  const config = window.NAVIDAD_AMIGOS;
  const page = document.body.dataset.page;
  const person = config.people[page];
  const release = Date.parse(config.unlockAt);
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = motionQuery.matches;
  try { reduced ||= localStorage.getItem('amigos-reduced') === '1'; } catch {}
  const $ = selector => document.querySelector(selector);
  const motion = $('#motion');
  const toast = $('#toast');
  let toastTimer;
  function announce(message) {
    toast.textContent = message; toast.classList.add('visible');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
  }
  function syncMotion() {
    document.body.classList.toggle('reduced', reduced);
    motion.setAttribute('aria-pressed', String(reduced));
    motion.textContent = reduced ? 'Activar animaciones' : 'Reducir animaciones';
  }
  syncMotion();
  motion.addEventListener('click', () => {
    reduced = !reduced; syncMotion();
    try { localStorage.setItem('amigos-reduced', reduced ? '1' : '0'); } catch {}
    if (reduced) drawTree(performance.now());
  });
  motionQuery.addEventListener('change', event => { reduced = event.matches; syncMotion(); cancelAnimationFrame(frame); lastTime = 0; animate(performance.now()); });

  // Cielo y nieve compartidos por las cinco páginas.
  const sky = $('#sky'), skyCtx = sky.getContext('2d');
  const tree = person ? $('#personalTree') : $('#gateTree');
  const ctx = tree.getContext('2d');
  let width = 1, height = 1, tw = 1, th = 1, dpr = 1, frame = 0;
  let yaw = .3, tilt = .08, dragging = false, lastTime = 0, lastPaint = 0;
  let flakes = [], stars = [], meteors = [], meteorClock = 0;
  let seed = 13461;
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const points = [];
  for (let i = 0; i < (innerWidth < 900 ? 900 : 1900); i++) {
    const y = random(), a = random() * 6.283, r = (1 - y) * (.31 + random() * .12);
    points.push({x: Math.cos(a) * r, z: Math.sin(a) * r, y, type: 'leaf', size: 1 + random() * 1.9, phase: random() * 6.283, color: random()});
  }
  for (let i = 0; i < (innerWidth < 900 ? 380 : 700); i++) {
    const y = random() * .96, a = random() * 6.283, r = (1 - y) * .43;
    points.push({x: Math.cos(a) * r, z: Math.sin(a) * r, y, type: 'light', size: 1.2 + random() * 1.7, phase: random() * 6.283, color: random()});
  }
  for (let i = 0; i < (innerWidth < 900 ? 55 : 80); i++) {
    const y = .05 + random() * .84, a = random() * 6.283, r = (1 - y) * .45;
    points.push({x: Math.cos(a) * r, z: Math.sin(a) * r, y, type: 'ball', size: 2.3 + random() * 2, phase: 0, color: random()});
  }
  function resize() {
    width = innerWidth; height = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, width < 900 ? 1.25 : 1.5);
    sky.width = Math.round(width * dpr); sky.height = Math.round(height * dpr);
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rect = tree.getBoundingClientRect(); tw = rect.width; th = rect.height;
    tree.width = Math.round(tw * dpr); tree.height = Math.round(th * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({length: width < 600 ? 90 : 170}, () => ({x: random() * width, y: random() * height, r: random() * 1.3 + .3, phase: random() * 6.283}));
    flakes = Array.from({length: width < 600 ? 70 : 115}, () => ({x: random() * width, y: random() * height, r: random() * 2.2 + .65, speed: 12 + random() * 24, drift: random() * 7 - 3.5, alpha: .45 + random() * .5}));
    drawTree(performance.now());
  }
  function drawSky(time, dt) {
    skyCtx.clearRect(0, 0, width, height);
    for (const star of stars) {
      skyCtx.globalAlpha = reduced ? .55 : .3 + .35 * (1 + Math.sin(time * .001 + star.phase)) / 2;
      skyCtx.fillStyle = '#eaf7f3'; skyCtx.beginPath(); skyCtx.arc(star.x, star.y, star.r, 0, 6.283); skyCtx.fill();
    }
    skyCtx.globalAlpha = 1;
    for (const flake of flakes) {
      if (!reduced) { flake.y += flake.speed * dt; flake.x += flake.drift * dt; if (flake.y > height) { flake.y = -5; flake.x = random() * width; } if (flake.x < -5) flake.x = width + 5; if (flake.x > width + 5) flake.x = -5; }
      skyCtx.globalAlpha = flake.alpha; skyCtx.fillStyle = '#f4fffc'; skyCtx.beginPath(); skyCtx.arc(flake.x, flake.y, flake.r, 0, 6.283); skyCtx.fill();
    }
    skyCtx.globalAlpha = 1;
    if (!reduced) {
      meteorClock += dt;
      if (meteorClock > 7 + random() * 5) { meteorClock = 0; addMeteor(); }
      meteors = meteors.filter(meteor => meteor.life > 0);
      for (const meteor of meteors) {
        meteor.x += meteor.vx * dt; meteor.y += meteor.vy * dt; meteor.life -= dt;
        const tail = skyCtx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * .26, meteor.y - meteor.vy * .26);
        tail.addColorStop(0, `rgba(255,237,182,${Math.min(1,meteor.life * 2)})`);
        tail.addColorStop(1, 'rgba(255,237,182,0)');
        skyCtx.strokeStyle = tail; skyCtx.lineWidth = 2; skyCtx.beginPath();
        skyCtx.moveTo(meteor.x, meteor.y); skyCtx.lineTo(meteor.x - meteor.vx * .26, meteor.y - meteor.vy * .26); skyCtx.stroke();
      }
    }
  }
  function addMeteor() {
    if (reduced) return;
    meteors.push({x: random() * width * .8, y: random() * height * .38, vx: 250 + random() * 160, vy: 95 + random() * 90, life: 1.4});
  }
  const start = performance.now();
  function drawTree(time) {
    if (!tw || !th) return;
    const cx = tw * .5, base = th * .87, treeHeight = Math.min(th * .75, tw * 1.13);
    const progress = reduced || person ? 1 : Math.min(1, (time - start) / 4100);
    ctx.clearRect(0, 0, tw, th);
    const glow = ctx.createRadialGradient(cx, base - treeHeight * .5, 0, cx, base - treeHeight * .5, treeHeight * .67);
    glow.addColorStop(0, '#75bfae38'); glow.addColorStop(1, '#75bfae00');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, tw, th);
    ctx.fillStyle = '#bfdad240'; ctx.beginPath(); ctx.ellipse(cx, base + 10, treeHeight * .4, 12, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#745640'; ctx.fillRect(cx - 6, base - 12, 12, 22);
    const cos = Math.cos(yaw), sin = Math.sin(yaw), visible = [];
    for (const p of points) {
      if (p.y > progress) continue;
      const x = p.x * cos - p.z * sin, z = p.x * sin + p.z * cos, perspective = 3.3 / (3.3 + z);
      visible.push({p, z, k: perspective, x: cx + x * treeHeight * perspective, y: base - p.y * treeHeight + z * treeHeight * (.15 + tilt)});
    }
    visible.sort((a, b) => b.z - a.z);
    const accent = person?.color || '#e4d19d', secondary = person?.secondary || '#a6d4c6';
    for (const point of visible) {
      const p = point.p, r = p.size * point.k;
      ctx.globalAlpha = p.type === 'leaf' ? .7 : 1;
      ctx.shadowBlur = 0;
      if (p.type === 'leaf') {
        ctx.fillStyle = p.color > .5 ? '#39775d' : '#184835';
        ctx.beginPath(); ctx.ellipse(point.x, point.y, r, r * 1.6, -.3, 0, 6.283); ctx.fill();
      } else {
        const color = p.type === 'ball' ? (p.color > .5 ? accent : secondary) : p.color > .75 ? secondary : p.color > .4 ? '#ffe2a7' : '#f4a9a3';
        ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = p.type === 'ball' ? 5 : 9;
        ctx.globalAlpha = reduced ? .9 : .62 + .38 * Math.sin(time * .002 + p.phase) ** 2;
        ctx.beginPath(); ctx.arc(point.x, point.y, r, 0, 6.283); ctx.fill();
      }
    }
    if (progress > .9) {
      ctx.globalAlpha = 1; ctx.shadowColor = accent; ctx.shadowBlur = 24;
      ctx.textAlign = 'center'; ctx.fillStyle = accent; ctx.font = `bold ${Math.max(28, treeHeight * .07)}px Georgia, serif`;
      ctx.fillText(person?.symbol || '✦', cx, base - treeHeight + 8);
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  }
  function animate(time) {
    if (!reduced && time - lastPaint < (width < 900 ? 33 : 22)) { frame = requestAnimationFrame(animate); return; }
    lastPaint = time;
    const dt = Math.min(40, time - (lastTime || time)) / 1000; lastTime = time;
    if (!reduced && !dragging && tree.dataset.auto !== 'false') yaw += dt * .22;
    drawSky(time, dt); drawTree(time);
    if (!reduced) frame = requestAnimationFrame(animate);
  }
  tree.addEventListener('pointerdown', event => { dragging = true; tree.setPointerCapture(event.pointerId); tree.dataset.x = event.clientX; tree.dataset.y = event.clientY; });
  tree.addEventListener('pointermove', event => { if (!dragging) return; yaw += (event.clientX - +tree.dataset.x) * .012; tilt = Math.max(-.23, Math.min(.23, tilt + (event.clientY - +tree.dataset.y) * .002)); tree.dataset.x = event.clientX; tree.dataset.y = event.clientY; if (reduced) drawTree(performance.now()); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(name => tree.addEventListener(name, () => dragging = false));
  tree.addEventListener('keydown', event => { if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return; event.preventDefault(); if (event.key === 'ArrowLeft') yaw -= .2; if (event.key === 'ArrowRight') yaw += .2; if (event.key === 'ArrowUp') tilt -= .05; if (event.key === 'ArrowDown') tilt += .05; drawTree(performance.now()); });
  addEventListener('resize', resize); resize(); animate(performance.now());
  $('#motion').addEventListener('click', () => { cancelAnimationFrame(frame); lastTime = 0; animate(performance.now()); });

  if (!person) {
    const pad = value => String(value).padStart(2, '0');
    const dialog = $('#nameDialog');
    let unlocked = false;
    function tick() {
      const remaining = Math.max(0, release - Date.now());
      const total = Math.floor(remaining / 1000);
      $('#days').textContent = pad(Math.floor(total / 86400));
      $('#hours').textContent = pad(Math.floor(total % 86400 / 3600));
      $('#minutes').textContent = pad(Math.floor(total % 3600 / 60));
      $('#seconds').textContent = pad(total % 60);
      if (remaining === 0 && !unlocked) {
        unlocked = true; $('#enterButton').hidden = false;
        dialog.showModal(); $('#personName').focus();
      }
    }
    tick(); setInterval(tick, 1000);
    $('#enterButton').addEventListener('click', () => dialog.showModal());
    const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');
    $('#nameForm').addEventListener('submit', event => {
      event.preventDefault();
      if (Date.now() < release) return;
      const name = normalize($('#personName').value);
      const match = Object.entries(config.people).find(([, entry]) => entry.aliases.some(alias => normalize(alias) === name));
      if (!match) { $('#nameError').textContent = 'No encontré ese nombre. Prueba con tu primer nombre o con tu nombre y apellido.'; return; }
      sessionStorage.setItem('amigos-persona', match[0]);
      const preview = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).get('vista-previa') === '1';
      location.assign(match[1].page + (preview ? '?vista-previa=1' : ''));
    });
    const falling = $('#fallingGifts');
    let caughtGifts = 0;
    try { caughtGifts = Math.max(0, Number(sessionStorage.getItem('amigos-caught-gifts')) || 0); } catch {}
    $('#giftCatch').textContent = `${caughtGifts} atrapados`;
    for (let i = 0; i < 12; i++) {
      const gift = document.createElement('button'); gift.type = 'button'; gift.className = 'falling-gift'; gift.textContent = '🎁';
      gift.setAttribute('aria-label', 'Tocar un regalo para ver un deseo de amistad');
      gift.style.setProperty('--x', `${5 + (i * 29) % 90}%`);
      gift.style.setProperty('--delay', `${-i * 1.8}s`);
      gift.style.setProperty('--duration', `${12 + i % 4 * 2}s`);
      gift.style.setProperty('--rest', `${12 + (i * 17) % 70}%`);
      gift.addEventListener('click', () => {
        caughtGifts++; $('#giftCatch').textContent = `${caughtGifts} atrapados`;
        try { sessionStorage.setItem('amigos-caught-gifts', String(caughtGifts)); } catch {}
        announce(config.giftMilestones[caughtGifts] || config.countdownPhrases[(i + Math.floor(Math.random() * 4)) % config.countdownPhrases.length]);
      });
      falling.append(gift);
    }
    const pairsDialog = $('#pairsDialog'), pairsGrid = $('#pairsGrid');
    let firstCard = null, waiting = false, matched = 0, round = 0;
    function newPairs() {
      round++; waiting = false; firstCard = null; matched = 0; pairsGrid.replaceChildren();
      $('#pairsScore').textContent = '0 de 4 parejas';
      const symbols = ['🎄','❄️','🔔','⭐','🎄','❄️','🔔','⭐'];
      for (let i = symbols.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [symbols[i], symbols[j]] = [symbols[j], symbols[i]]; }
      symbols.forEach((symbol, i) => {
        const card = document.createElement('button'); card.type = 'button'; card.className = 'pair-card';
        card.textContent = '✦'; card.setAttribute('aria-label', `Destapar carta ${i + 1}`);
        card.addEventListener('click', () => {
          if (waiting || card.classList.contains('revealed') || card.classList.contains('matched')) return;
          card.classList.add('revealed'); card.textContent = symbol; card.setAttribute('aria-label', `Carta ${i + 1}: ${symbol}`);
          if (!firstCard) { firstCard = card; return; }
          const other = firstCard; firstCard = null;
          if (other.textContent === symbol) {
            other.classList.add('matched'); card.classList.add('matched');
            $('#pairsScore').textContent = `${++matched} de 4 parejas`;
            if (matched === 4) { $('#pairsScore').textContent = config.pairsWin; announce('¡Encontraste las cuatro parejas! ✦'); }
          } else {
            waiting = true; const currentRound = round;
            setTimeout(() => {
              if (round !== currentRound) return;
              for (const item of [other, card]) { item.classList.remove('revealed'); item.textContent = '✦'; item.setAttribute('aria-label', 'Carta tapada'); }
              waiting = false;
            }, reduced ? 250 : 600);
          }
        });
        pairsGrid.append(card);
      });
    }
    $('#pairsOpen').addEventListener('click', () => { newPairs(); pairsDialog.showModal(); });
    $('#pairsClose').addEventListener('click', () => pairsDialog.close());
    $('#pairsReset').addEventListener('click', newPairs);
    let phraseIndex = 0;
    setInterval(() => { $('#gatePhrase').textContent = config.countdownPhrases[++phraseIndex % config.countdownPhrases.length]; }, 6500);
    $('#dailyWish').addEventListener('click', () => {
      const phrase = config.countdownPhrases[Math.floor(Math.random() * config.countdownPhrases.length)];
      announce(phrase);
      if (!reduced) for (let i = 0; i < 3; i++) setTimeout(addMeteor, i * 230);
    });
    return;
  }

  // Las cuatro rutas son páginas independientes; la elección del nombre vive en la sesión.
  if (Date.now() < release || sessionStorage.getItem('amigos-persona') !== page) {
    location.replace('index.html'); return;
  }
  document.body.style.setProperty('--accent', person.color);
  document.body.style.setProperty('--secondary', person.secondary);
  if (person.gallery?.length) {
    const brand = $('.brand');
    brand.firstChild.textContent = '';
    const badge = document.createElement('img');
    badge.className = 'friend-logo'; badge.src = person.gallery[0].image;
    badge.alt = ''; badge.width = 52; badge.height = 52;
    brand.prepend(badge);
    brand.querySelector('span').innerHTML = `UNA NAVIDAD<br><b>PARA ${person.short.toUpperCase()}</b>`;
  } else if (page === 'axel') {
    const brand = $('.brand');
    brand.firstChild.textContent = '☾ ';
    brand.querySelector('span').innerHTML = 'UNA NAVIDAD<br><b>PARA AXEL</b>';
  }
  $('#personalEyebrow').textContent = `UNA NAVIDAD PARA ${person.name.toUpperCase()}`;
  $('#personalHeading').textContent = person.heading;
  $('#personalIntro').textContent = person.intro;
  $('#personalClosing').textContent = person.closing;
  const gallery = person.gallery || [];
  const feature = $('#friendFeature');
  if (feature) {
    $('#featureTitle').textContent = person.galleryTitle || 'Tu escena de Navidad';
    $('#featureIntro').textContent = person.galleryIntro || '';
    if (gallery.length) {
      const main = $('#featureImage'), caption = $('#featureCaption'), thumbs = $('#featureThumbs');
      let selected = 0;
      const show = index => {
        selected = (index + gallery.length) % gallery.length;
        main.src = gallery[selected].image;
        main.alt = gallery[selected].caption;
        caption.textContent = gallery[selected].caption;
        [...thumbs.children].forEach((button, i) => button.setAttribute('aria-current', String(i === selected)));
      };
      gallery.forEach((item, i) => {
        const button = document.createElement('button');
        button.type = 'button'; button.className = 'feature-thumb';
        button.setAttribute('aria-label', `Ver imagen ${i + 1}: ${item.caption}`);
        const image = document.createElement('img'); image.src = item.image;
        image.alt = ''; image.loading = 'lazy'; image.decoding = 'async';
        button.append(image); button.addEventListener('click', () => show(i)); thumbs.append(button);
      });
      $('#featurePrevious').addEventListener('click', () => show(selected - 1));
      $('#featureNext').addEventListener('click', () => show(selected + 1));
      show(0);
    } else {
      feature.classList.add('feature-original');
      $('#featureVisual').hidden = true;
      $('#featureThumbs').hidden = true;
      $('#featureControls').hidden = true;
    }
  }
  const savedKey = `amigos-regalos-${page}`;
  let opened = [];
  try { opened = JSON.parse(localStorage.getItem(savedKey) || '[]').filter(i => Number.isInteger(i) && i >= 0 && i < person.gifts.length); } catch {}
  const seen = new Set(opened);
  const giftDialog = $('#giftDialog');
  function update() {
    $('#giftProgress').textContent = `${seen.size} de ${person.gifts.length} abiertos`;
    $('#personalClosing').hidden = seen.size < person.gifts.length;
    [...$('#giftGrid').children].forEach((item, i) => item.classList.toggle('opened', seen.has(i)));
  }
  person.gifts.forEach(([title], index) => {
    const button = document.createElement('button'); button.type = 'button'; button.className = `present present-${index % 4}`;
    button.style.setProperty('--box', [person.color, '#9c5460', '#427978', '#a58b6c'][index % 4]);
    button.innerHTML = `<span class="lid"></span><span class="ribbon"></span><span class="number">${index + 1}</span>`;
    button.setAttribute('aria-label', `Abrir regalo ${index + 1}: ${title}`);
    button.addEventListener('click', () => {
      if (giftDialog.open || button.dataset.busy) return;
      button.dataset.busy = 'true';
      button.classList.remove('shake'); void button.offsetWidth; button.classList.add('shake');
      setTimeout(() => {
        delete button.dataset.busy;
        button.classList.remove('shake');
        if (giftDialog.open) return;
        $('#giftNumber').textContent = `REGALO ${index + 1} DE ${person.gifts.length}`;
        $('#giftTitle').textContent = person.gifts[index][0];
        $('#giftMessage').textContent = person.gifts[index][1];
        const giftImage = $('#giftImage');
        if (giftImage) {
          const picture = gallery.length ? gallery[index % gallery.length] : null;
          giftImage.hidden = !picture;
          if (picture) { giftImage.src = picture.image; giftImage.alt = picture.caption; }
          else giftImage.removeAttribute('src');
        }
        seen.add(index);
        try { localStorage.setItem(savedKey, JSON.stringify([...seen])); } catch {}
        update(); giftDialog.showModal();
      }, reduced ? 0 : 280);
    });
    $('#giftGrid').append(button);
  });
  update();
  $('#closeGift').addEventListener('click', () => giftDialog.close());
  $('#nextGift').addEventListener('click', () => giftDialog.close());
  $('#rotateTree').addEventListener('click', event => {
    const active = event.currentTarget.getAttribute('aria-pressed') === 'true';
    event.currentTarget.setAttribute('aria-pressed', String(!active));
    event.currentTarget.textContent = active ? 'Activar giro ↻' : 'Giro automático ↻';
    tree.dataset.auto = active ? 'false' : 'true';
  });
  $('#snowBurst').addEventListener('click', () => {
    if (reduced) { announce('Un deseo de invierno para ti ❄'); return; }
    for (const flake of flakes) { flake.y = -random() * height; flake.speed += 12; }
    announce('¡Una nevada para celebrar nuestra amistad! ❄');
  });
  $('#starShower').addEventListener('click', () => {
    if (!reduced) for (let i = 0; i < 7; i++) setTimeout(addMeteor, i * 190);
    announce(config.starWishes[Math.floor(Math.random() * config.starWishes.length)]);
  });
  const starField = $('#starField'), starScore = $('#starScore'), starToggle = $('#starGameToggle');
  let caught = 0;
  starToggle.addEventListener('click', () => {
    const showing = !starField.hidden;
    starField.hidden = showing; starScore.hidden = showing;
    starToggle.setAttribute('aria-expanded', String(!showing));
    starToggle.textContent = showing ? 'Atrapa estrellas ✦' : 'Cerrar juego ✦';
    if (showing || starField.childElementCount) return;
    for (let i = 0; i < 10; i++) {
      const star = document.createElement('button');
      star.type = 'button'; star.className = 'catch-star'; star.textContent = '✦';
      star.setAttribute('aria-label', `Atrapar estrella ${i + 1}`);
      star.style.setProperty('--delay', `${i * -.41}s`);
      star.addEventListener('click', () => {
        star.disabled = true; star.classList.add('caught');
        starScore.textContent = `${++caught} de 10 estrellas`;
        if (caught === 10) { announce(config.starChallenge); starScore.textContent = '¡10 de 10! ' + config.starChallenge; if (!reduced) for (let n = 0; n < 6; n++) setTimeout(addMeteor, n * 150); }
      });
      starField.append(star);
    }
  });
})();
