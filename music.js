/* Reproductor compartido por la portada y los cuatro rincones. El sonido empieza solo tras un toque. */
(() => {
  'use strict';
  const tracks = [
    {name: 'Campanitas de invierno · instrumental', notes: [523,659,784,659,587,659,698,659,523,659,784,988,784,659]},
    {name: 'Noche de estrellas · instrumental', notes: [392,494,587,494,440,523,659,523,392,494,587,784,659,494]},
    {name: 'Vals navideño · instrumental', notes: [440,523,659,523,392,494,587,494,349,440,523,440]},
    ...window.NAVIDAD_AMIGOS.musicTracks
  ];
  const $ = selector => document.querySelector(selector);
  const button = $('#musicButton'), panel = $('#musicPanel'), playButton = $('#musicPlay');
  const selector = $('#musicSelect'), status = $('#musicStatus'), volume = $('#musicVolume');
  let index = 0, segment = 0, playing = false, audio = null, context = null, timer = null, noteIndex = 0, fileURL = null;
  try {
    const saved = Number(localStorage.getItem('amigos-music-track'));
    if (Number.isInteger(saved) && saved >= 0 && saved < tracks.length) index = saved;
    volume.value = localStorage.getItem('amigos-music-volume') || '35';
  } catch {}
  tracks.forEach((track, i) => { const option = new Option(track.name, String(i)); selector.add(option); });
  selector.value = String(index);
  function label(message) { status.textContent = message; playButton.textContent = playing ? 'Pausar música ❚❚' : 'Reproducir música ▶'; button.textContent = playing ? '♫ Música encendida' : '♫ Música'; }
  label('Elige una canción y pulsa Reproducir.');
  function stop() {
    playing = false;
    if (audio) { audio.pause(); audio.onended = null; audio.removeAttribute('src'); audio.load(); audio = null; }
    clearInterval(timer); timer = null;
    label('Música en pausa.');
  }
  function pause() {
    playing = false; clearInterval(timer); timer = null;
    if (audio) audio.pause();
    label('Música en pausa.');
  }
  function bell(frequency) {
    if (!context) return;
    const oscillator = context.createOscillator(), gain = context.createGain(), now = context.currentTime;
    oscillator.type = 'sine'; oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(.0002, Number(volume.value) / 100 * .12), now + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .65);
    oscillator.connect(gain).connect(context.destination); oscillator.start(now); oscillator.stop(now + .7);
  }
  async function start() {
    const track = tracks[index]; playing = true;
    if (audio) {
      try { await audio.play(); label(`Suena: ${track.name}`); }
      catch { stop(); label('No se pudo reanudar esta canción.'); }
      return;
    }
    if (track.notes) {
      try {
        context ||= new (window.AudioContext || window.webkitAudioContext)();
        await context.resume();
        const tick = () => bell(track.notes[noteIndex++ % track.notes.length]);
        tick(); timer = setInterval(tick, 440);
      } catch { playing = false; label('Este navegador no admite campanitas. Prueba otra pista.'); return; }
    } else {
      audio = new Audio(track.segments ? track.segments[segment] : track.src);
      audio.preload = 'none'; audio.volume = Number(volume.value) / 100;
      audio.onended = async () => {
        if (!playing) return;
        if (track.segments && segment + 1 < track.segments.length) {
          segment++; audio.src = track.segments[segment];
          try { await audio.play(); } catch { stop(); label('No se pudo continuar la canción. Pulsa Reproducir.'); }
        } else {
          stop(); index = (index + 1) % tracks.length; segment = 0; selector.value = String(index); remember(); await start();
        }
      };
      try { await audio.play(); } catch { stop(); label('No se pudo cargar esta pista. Elige otra o un archivo tuyo.'); return; }
    }
    label(`Suena: ${track.name}`);
  }
  function remember() {
    try { if (index < tracks.length - (fileURL ? 1 : 0)) localStorage.setItem('amigos-music-track', String(index)); } catch {}
  }
  async function choose(next) {
    const wasPlaying = playing; stop(); index = next; segment = 0; noteIndex = 0; selector.value = String(index); remember();
    label(`Seleccionada: ${tracks[index].name}`);
    if (wasPlaying) await start();
  }
  button.addEventListener('click', () => {
    panel.hidden = !panel.hidden; button.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) selector.focus();
  });
  $('#musicClose').addEventListener('click', () => { panel.hidden = true; button.setAttribute('aria-expanded', 'false'); button.focus(); });
  playButton.addEventListener('click', () => playing ? pause() : start());
  $('#musicNext').addEventListener('click', () => choose((index + 1) % tracks.length));
  selector.addEventListener('change', () => choose(Number(selector.value)));
  volume.addEventListener('input', () => {
    if (audio) audio.volume = Number(volume.value) / 100;
    $('#musicVolumeText').textContent = `${volume.value}%`;
    try { localStorage.setItem('amigos-music-volume', volume.value); } catch {}
  });
  $('#musicVolumeText').textContent = `${volume.value}%`;
  $('#musicFile').addEventListener('change', event => {
    const file = event.target.files?.[0]; if (!file) return;
    if (!file.type.startsWith('audio/')) { label('Selecciona un archivo de audio.'); return; }
    if (fileURL) { const old = tracks.pop(); URL.revokeObjectURL(old.src); selector.remove(selector.options.length - 1); }
    fileURL = URL.createObjectURL(file);
    tracks.push({name: `Mi audio: ${file.name}`, src: fileURL});
    selector.add(new Option(tracks.at(-1).name, String(tracks.length - 1)));
    choose(tracks.length - 1);
  });
})();
