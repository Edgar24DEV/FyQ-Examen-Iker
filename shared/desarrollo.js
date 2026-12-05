/* =========================================================
   Examen de desarrollo corregido por IA (compartido por asignaturas).
   Cada página define:
     window.DESARROLLO = { materia: 'historia', prefijo: 'mhist_', titulo: 'Historia · Tema 3', volver: './' };
   Necesita las funciones /api/preguntas y /api/corregir (Vercel).
   El progreso se guarda en el navegador (localStorage).
   ========================================================= */
(function () {
  'use strict';
  const CFG = window.DESARROLLO;
  const app = document.getElementById('app');
  const KEY = CFG.prefijo + 'desarrollo';
  document.documentElement.dataset.m = String(CFG.prefijo || '').replace(/[_\d]/g, '');
  const LS = (k, v) => {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ }
    return null;
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
  const nombre = (LS('mision_nombre') || '').trim();
  const MAX_LETRAS = 1200;
  /* El tutor de la IA: para cambiarle el nombre o el dibujo, basta con tocar estas dos líneas
     (o definir `profe: { nombre, avatar }` dentro de window.DESARROLLO). */
  const PROFE = Object.assign({ nombre: 'Profe Búho', avatar: '🦉' }, CFG.profe || {});
  const burbuja = (html, extra) => `<div class="profe ${extra || ''}"><span class="profe-av" aria-hidden="true">${PROFE.avatar}</span><div class="profe-txt"><b class="profe-nombre">${esc(PROFE.nombre)}</b>${html}</div></div>`;

  let datos = {};
  try { datos = JSON.parse(LS(KEY) || '{}') || {}; } catch (e) { datos = {}; }
  const guardar = () => LS(KEY, JSON.stringify(datos));
  const reg = (id) => (datos[id] = datos[id] || { mejor: 0, intentos: [] });

  let estado = { preguntas: [], codigo: false, ia: true };
  let codigo = LS('mision_codigo') || '';
  let aviso = '';
  let ocupado = false;
  let reconocimiento = null;

  /* ---------- red ---------- */
  async function api(ruta, cuerpo) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 60000);
    try {
      const r = await fetch(ruta, cuerpo
        ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(cuerpo), signal: ctl.signal }
        : { signal: ctl.signal });
      let j = null;
      try { j = await r.json(); } catch (e) { /* no era JSON */ }
      if (!r.ok) { const e = new Error((j && j.mensaje) || 'Algo ha fallado.'); e.codigo = j && j.error; e.status = r.status; e.sinJson = !j; throw e; }
      return j;
    } catch (e) {
      if (e.status) throw e;
      const x = new Error(e.name === 'AbortError' ? 'Está tardando demasiado. Prueba otra vez.' : 'No consigo conectar con el corrector. Comprueba tu conexión.');
      x.codigo = 'red'; throw x;
    } finally { clearTimeout(t); }
  }

  /* ---------- vistas ---------- */
  const cab = (izq, centro, der) => `<header class="hud">${izq}${centro}${der || ''}</header>`;
  const volverLista = '<button class="icon-btn" id="atras" aria-label="Volver a la lista">←</button>';

  function lista() {
    stopMic(); ocupado = false;
    const total = estado.preguntas.reduce((a, q) => a + q.puntos, 0);
    const logrado = estado.preguntas.reduce((a, q) => a + ((datos[q.id] && datos[q.id].mejor) || 0), 0);
    const hechas = estado.preguntas.filter((q) => datos[q.id] && datos[q.id].intentos.length).length;
    const pideCodigo = estado.codigo && !codigo;
    app.innerHTML = `
      ${cab(`<a class="icon-btn" href="${esc(CFG.volver)}" aria-label="Volver" style="display:grid;place-items:center;text-decoration:none">←</a>`, '<span class="brand">Examen de desarrollo</span>')}
      <p class="kicker">${esc(CFG.titulo)}</p>
      <h1>${nombre ? esc(nombre) + ', r' : 'R'}esponde con tus palabras</h1>
      ${burbuja(`<p>${nombre ? '¡Hola, ' + esc(nombre) + '!' : '¡Hola!'} Soy ${esc(PROFE.nombre)}, una IA. Te corrijo por apartados y te doy pistas. Mejora cada respuesta las veces que quieras: se guarda tu mejor nota.</p>`)}
      ${aviso ? `<p class="des-aviso" role="alert">${esc(aviso)}</p>` : ''}
      ${!estado.ia ? '<p class="des-aviso" role="alert">La IA todavía no está activada en esta web (falta la clave de Gemini). Avisa a Edgar.</p>' : ''}
      ${pideCodigo ? `
        <form class="des-codigo" id="f-codigo">
          <label for="codigo">Código de acceso</label>
          <input id="codigo" type="password" autocomplete="off" inputmode="text" placeholder="Pídeselo a Edgar" required>
          <button class="btn primary" type="submit">Entrar</button>
        </form>` : `
        <div class="des-total" aria-label="Progreso">
          <span><b class="num">${num(logrado)}</b> / ${num(total)} puntos</span>
          <span>${hechas} de ${estado.preguntas.length} preguntas intentadas</span>
        </div>
        <ol class="des-lista">
          ${estado.preguntas.map((q, i) => {
            const r = datos[q.id]; const n = r && r.intentos.length;
            const pct = n ? r.mejor / q.puntos : 0;
            const cls = !n ? '' : pct >= 0.9 ? 'ok' : pct >= 0.5 ? 'medio' : 'bajo';
            return `<li><button class="des-item ${cls}" data-i="${i}">
              <span class="des-num">${i + 1}</span>
              <span class="des-txt"><b>${esc(q.enunciado)}</b><small>${esc(q.tema)} · ${num(q.puntos)} ${q.puntos === 1 ? 'punto' : 'puntos'}${n ? ` · ${n} ${n === 1 ? 'intento' : 'intentos'}` : ''}</small></span>
              <span class="des-mejor">${n ? `${num(r.mejor)}<small>/${num(q.puntos)}</small>` : '›'}</span>
            </button></li>`;
          }).join('')}
        </ol>`}
      <footer class="foot"><span>Tus respuestas y notas se guardan solo en este dispositivo.</span></footer>`;
    aviso = '';
    const f = document.getElementById('f-codigo');
    if (f) f.addEventListener('submit', (e) => { e.preventDefault(); codigo = document.getElementById('codigo').value.trim(); LS('mision_codigo', codigo); lista(); });
    app.querySelectorAll('.des-item').forEach((b) => b.addEventListener('click', () => pregunta(+b.dataset.i)));
    if (pideCodigo) document.getElementById('codigo').focus();
  }

  function pregunta(i, textoInicial) {
    stopMic(); ocupado = false;
    const q = estado.preguntas[i]; const r = reg(q.id);
    const ultimo = r.intentos.length ? r.intentos[r.intentos.length - 1].texto : '';
    const texto = textoInicial != null ? textoInicial : (r.borrador || ultimo || '');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    app.innerHTML = `
      ${cab(volverLista, `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${estado.preguntas.length}" aria-valuenow="${i + 1}"><i style="width:${((i + 1) / estado.preguntas.length) * 100}%"></i></div>`, `<span class="pill-star">${num(q.puntos)} p</span>`)}
      <p class="kicker">Pregunta ${i + 1} de ${estado.preguntas.length} · ${esc(q.tema)}${r.intentos.length ? ` · mejor nota: ${num(r.mejor)}/${num(q.puntos)}` : ''}</p>
      <h1 class="des-enun" id="enun">${esc(q.enunciado)}</h1>
      <label class="sr-only" for="resp">Tu respuesta</label>
      <textarea id="resp" class="des-texto" rows="9" maxlength="${MAX_LETRAS}" placeholder="Escribe aquí con tus palabras. Una idea por frase es suficiente." aria-describedby="enun">${esc(texto)}</textarea>
      <div class="des-meta">
        <span id="cuenta" class="num"></span>
        ${SR ? '<button class="icon-btn" id="mic" type="button" aria-pressed="false" aria-label="Dictar con la voz">🎤</button>' : ''}
      </div>
      <div id="ayuda" class="des-card" hidden></div>
      <div class="actions">
        <button class="btn ghost" id="b-ayuda" type="button">💡 Ayúdame</button>
        <button class="btn primary" id="b-corregir" type="button">✅ Corregir</button>
      </div>
      <p id="estado" class="des-estado" role="status" aria-live="polite"></p>`;
    const ta = document.getElementById('resp');
    const cuenta = () => { document.getElementById('cuenta').textContent = `${ta.value.length} / ${MAX_LETRAS}`; };
    let t0; ta.addEventListener('input', () => { cuenta(); clearTimeout(t0); t0 = setTimeout(() => { reg(q.id).borrador = ta.value; guardar(); }, 400); });
    cuenta();
    document.getElementById('atras').addEventListener('click', () => { reg(q.id).borrador = ta.value; guardar(); lista(); });
    document.getElementById('b-corregir').addEventListener('click', () => corregir(i, ta.value));
    document.getElementById('b-ayuda').addEventListener('click', () => ayuda(i, ta.value));
    if (SR) document.getElementById('mic').addEventListener('click', () => mic(ta, SR, cuenta));
    ta.focus({ preventScroll: true });
  }

  function bloquear(si, msg) {
    ocupado = si;
    ['b-corregir', 'b-ayuda', 'resp'].forEach((id) => { const el = document.getElementById(id); if (el) el.disabled = si; });
    const e = document.getElementById('estado'); if (e) e.textContent = msg || '';
  }

  function falloRed(e, i) {
    if (e.codigo === 'codigo') { codigo = ''; LS('mision_codigo', null); aviso = 'El código de acceso no es correcto. Vuelve a escribirlo.'; lista(); return; }
    if (e.status === 404 && e.sinJson) { bloquear(false, 'Esta función necesita la versión de la web en Vercel: en GitHub Pages no hay corrector.'); return; }
    bloquear(false, e.message || 'No he podido corregir ahora.');
  }

  async function corregir(i, texto) {
    if (ocupado) return;
    const q = estado.preguntas[i]; const r = reg(q.id);
    if (texto.trim().length < 10) { document.getElementById('estado').textContent = 'Escribe una respuesta un poco más larga (al menos una frase) y la corrijo.'; document.getElementById('resp').focus(); return; }
    bloquear(true, `${PROFE.avatar} ${PROFE.nombre} está leyendo tu respuesta… puede tardar unos segundos.`);
    try {
      const j = await api('/api/corregir', { materia: CFG.materia, id: q.id, respuesta: texto, accion: 'corregir', intento: r.intentos.length + 1, codigo });
      if (j.vacia) { bloquear(false, j.mensaje); document.getElementById('resp').focus(); return; }
      const c = j.correccion;
      if (c.manipulacion) { bloquear(false, 'No he podido corregir eso: la respuesta tiene que ser sobre la pregunta. Inténtalo con tus palabras 🙂'); return; }
      const anterior = r.mejor; const hubo = r.intentos.length;
      r.intentos.push({ t: Date.now(), nota: c.nota, texto: texto.slice(0, MAX_LETRAS) });
      if (r.intentos.length > 12) r.intentos.shift();
      r.mejor = Math.max(r.mejor, c.nota); r.borrador = ''; guardar();
      resultado(i, c, j.modelo, texto, { anterior: hubo ? anterior : null, n: hubo + 1 });
    } catch (e) { falloRed(e, i); }
  }

  async function ayuda(i, texto) {
    if (ocupado) return;
    const q = estado.preguntas[i];
    bloquear(true, `${PROFE.avatar} ${PROFE.nombre} está pensando una pista…`);
    try {
      const j = await api('/api/corregir', { materia: CFG.materia, id: q.id, respuesta: texto, accion: 'ayuda', codigo });
      const a = j.ayuda; const caja = document.getElementById('ayuda');
      caja.hidden = false;
      caja.innerHTML = burbuja(`${a.animo ? `<p>${esc(a.animo)}</p>` : ''}<p class="des-guia">🧭 ${esc(a.pregunta)}</p>${a.pasos.length ? `<ol>${a.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>` : ''}`);
      bloquear(false, '');
      caja.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } catch (e) { falloRed(e, i); }
  }

  function resultado(i, c, modelo, texto, info) {
    stopMic(); ocupado = false;
    const q = estado.preguntas[i]; const r = reg(q.id);
    const pct = c.max ? c.nota / c.max : 0;
    const hola = nombre ? `${esc(nombre)}, ` : '';
    const msg = pct >= 0.9 ? `${hola}¡respuesta de matrícula! 🏆` : pct >= 0.7 ? `${hola}¡muy bien! Ya casi lo tienes 💪` : pct >= 0.4 ? `${hola}vas por buen camino 🚀` : `${hola}primer paso hecho: ahora vamos a mejorarla 🌱`;
    const revelar = info.n >= 2 || pct >= 1;
    const mejora = info.anterior != null && c.nota > info.anterior ? `<p class="des-mejora">📈 ¡Has mejorado! +${num(c.nota - info.anterior)} respecto a tu mejor nota.</p>` : '';
    app.innerHTML = `
      ${cab(volverLista, `<div class="bar" aria-hidden="true"><i style="width:${Math.round(pct * 100)}%"></i></div>`, `<span class="pill-star">${num(c.nota)}/${num(c.max)}</span>`)}
      <p class="kicker">Intento ${info.n} · pregunta ${i + 1}</p>
      <h1 id="res-titulo" tabindex="-1" class="des-gran"><span class="num">${num(c.nota)}</span><small> / ${num(c.max)}</small></h1>
      <div class="des-msg" role="status">${burbuja(`<p>${msg}</p>`)}</div>
      ${mejora}
      <ul class="des-crit">
        ${c.criterios.map((k, n) => {
          const t = k.puntos >= k.max ? 'ok' : k.puntos > 0 ? 'medio' : 'mal';
          const ico = t === 'ok' ? '✔' : t === 'medio' ? '◐' : '○';
          const titulo = t === 'ok' || revelar ? esc(k.t) : `Apartado ${n + 1}`;
          return `<li class="${t}"><div class="des-crit-top"><span class="des-ico" aria-hidden="true">${ico}</span><span class="des-crit-t">${titulo}</span><b class="num">${num(k.puntos)}/${num(k.max)}</b></div>${k.comentario ? `<p>${esc(k.comentario)}</p>` : ''}</li>`;
        }).join('')}
      </ul>
      ${c.bien ? `<div class="des-card bien"><b>👍 Lo mejor</b><p>${esc(c.bien)}</p></div>` : ''}
      ${c.falta && pct < 1 ? `<div class="des-card falta"><b>🔎 Lo que te falta</b><p>${esc(c.falta)}</p></div>` : ''}
      ${c.pista && pct < 1 ? `<div class="des-card pista"><b>🧭 Pista para mejorar</b><p>${esc(c.pista)}</p></div>` : ''}
      <div class="actions">
        ${pct < 1 ? '<button class="btn primary" id="mejorar">✏️ Mejorar mi respuesta</button>' : ''}
        <button class="btn ${pct < 1 ? 'ghost' : 'primary'}" id="sig">${i + 1 < estado.preguntas.length ? 'Siguiente pregunta →' : 'Ver mis notas'}</button>
      </div>
      ${revelar ? `<details class="des-modelo"><summary>👀 Ver la respuesta modelo</summary><p>${esc(modelo)}</p></details>` : '<p class="des-nota-pie">La respuesta modelo se desbloquea al 2.º intento o con la nota máxima.</p>'}
      <p class="des-nota-pie">${esc(PROFE.nombre)} es una IA y a veces se equivoca. Si una nota no te cuadra, enséñasela a tu profe.</p>
      <details class="des-modelo"><summary>📝 Mi respuesta</summary><p>${esc(texto)}</p></details>`;
    document.getElementById('atras').addEventListener('click', lista);
    const m = document.getElementById('mejorar'); if (m) m.addEventListener('click', () => pregunta(i, texto));
    document.getElementById('sig').addEventListener('click', () => (i + 1 < estado.preguntas.length ? pregunta(i + 1) : lista()));
    document.getElementById('res-titulo').focus({ preventScroll: false });
    window.scrollTo(0, 0);
  }

  /* ---------- dictado por voz ---------- */
  function stopMic() { try { if (reconocimiento) reconocimiento.stop(); } catch (e) { /* nada */ } reconocimiento = null; }
  function mic(ta, SR, cuenta) {
    const b = document.getElementById('mic');
    if (reconocimiento) { stopMic(); b.setAttribute('aria-pressed', 'false'); b.classList.remove('on'); return; }
    try {
      const r = new SR(); r.lang = 'es-ES'; r.continuous = true; r.interimResults = false;
      r.onresult = (ev) => {
        for (let k = ev.resultIndex; k < ev.results.length; k++) if (ev.results[k].isFinal) {
          const t = ev.results[k][0].transcript.trim();
          ta.value = (ta.value + (ta.value && !/\s$/.test(ta.value) ? ' ' : '') + t).slice(0, MAX_LETRAS);
        }
        ta.dispatchEvent(new Event('input')); cuenta();
      };
      r.onend = () => { reconocimiento = null; if (b) { b.setAttribute('aria-pressed', 'false'); b.classList.remove('on'); } };
      r.onerror = () => { reconocimiento = null; if (b) { b.setAttribute('aria-pressed', 'false'); b.classList.remove('on'); } };
      r.start(); reconocimiento = r; b.setAttribute('aria-pressed', 'true'); b.classList.add('on');
    } catch (e) { /* el navegador no deja dictar */ }
  }

  /* ---------- arranque ---------- */
  (async function init() {
    app.innerHTML = '<p>Cargando el examen…</p>';
    try {
      estado = await api('/api/preguntas?materia=' + encodeURIComponent(CFG.materia));
      lista();
    } catch (e) {
      const sinVercel = e.status === 404 && e.sinJson;
      app.innerHTML = `
        ${cab(`<a class="icon-btn" href="${esc(CFG.volver)}" aria-label="Volver" style="display:grid;place-items:center;text-decoration:none">←</a>`, '<span class="brand">Examen de desarrollo</span>')}
        <h1>${sinVercel ? 'Esta función necesita Vercel' : 'No puedo cargar el examen'}</h1>
        <p class="des-sub">${sinVercel ? 'El corrector con IA solo funciona en la versión de la web alojada en Vercel (en GitHub Pages no hay servidor).' : esc(e.message)}</p>
        <div class="actions"><button class="btn primary" onclick="location.reload()">Reintentar</button></div>`;
    }
  })();
})();
