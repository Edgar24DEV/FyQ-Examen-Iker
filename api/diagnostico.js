'use strict';
const crypto = require('crypto');
const { MODELO_DEFECTO } = require('./_gemini');
const { limitar } = require('./_limites');

const igual = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const corto = (s) => String(s || '').replace(/\s+/g, ' ').slice(0, 220);

/* GET /api/diagnostico[?codigo=…]
   Hace UNA llamada mínima a Gemini y cuenta qué ha pasado (sin enseñar nunca la clave).
   Sirve para saber por qué «el búho no responde»: clave mal puesta, modelo que no existe, etc. */
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const clave = process.env.GEMINI_API_KEY;
  const esperado = process.env.ACCESS_CODE;
  const codigo = (req.query && req.query.codigo) || '';
  if (esperado && !igual(codigo, esperado)) return res.status(401).json({ error: 'codigo', mensaje: 'Añade ?codigo=TU_CODIGO a la dirección.' });

  const ip = 'diag:' + String((req.headers && (req.headers['x-forwarded-for'] || req.headers['x-real-ip'])) || 'local').split(',')[0].trim();
  if (!limitar(ip, { maxHora: 12, maxDia: 40 }).ok) return res.status(429).json({ error: 'limite', mensaje: 'Demasiadas pruebas seguidas: espera un rato.' });

  const info = {
    clave_configurada: !!clave,
    clave_forma: clave ? `${clave.length} caracteres, empieza por «${clave.slice(0, 2)}»` : null,
    codigo_de_acceso_activo: !!esperado,
    modelo: process.env.GEMINI_MODEL || MODELO_DEFECTO,
    node: process.version,
  };
  if (!clave) return res.status(200).json({ ...info, resultado: 'FALTA la variable GEMINI_API_KEY en Vercel (o falta redesplegar tras añadirla).' });

  const cuerpo = JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Responde solo: hola' }] }], generationConfig: { maxOutputTokens: 16 } });
  const probar = async (nombre, url) => {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': clave }, body: cuerpo, signal: ctl.signal });
      let msg = ''; try { const j = await r.json(); msg = r.ok ? 'ok' : (j.error && (j.error.message || j.error.status)) || ''; } catch (_) { /* sin cuerpo */ }
      return { prueba: nombre, estado: r.status, ok: r.ok, mensaje: corto(msg) };
    } catch (e) { return { prueba: nombre, estado: 0, ok: false, mensaje: corto(e && e.name === 'AbortError' ? 'tiempo agotado' : e && e.message) }; }
    finally { clearTimeout(t); }
  };
  const m = encodeURIComponent(info.modelo);
  const pruebas = [
    await probar(`Gemini API · ${info.modelo}`, `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`),
    await probar('Gemini API · gemini-flash-latest', 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent'),
  ];
  if (clave.startsWith('AQ.')) pruebas.push(await probar('Vertex AI (clave de modo exprés) · gemini-2.5-flash', 'https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent'));
  const buena = pruebas.find((p) => p.ok);
  const sugerencia = buena && !pruebas[0].ok && !pruebas[1].ok ? 'La clave solo funciona con Vertex AI, no con la API de Gemini que usa la web. Créala de nuevo en Google AI Studio (aistudio.google.com/apikey).'
    : buena ? (pruebas[0].ok ? 'Todo bien: la IA debería responder.' : 'El modelo configurado no responde pero «gemini-flash-latest» sí: pon GEMINI_MODEL=gemini-flash-latest en Vercel.')
    : pruebas.some((p) => p.estado === 400 || p.estado === 401 || p.estado === 403) ? 'Google rechaza la clave: créala de nuevo en Google AI Studio (aistudio.google.com/apikey) y pégala en GEMINI_API_KEY sin espacios ni comillas.'
    : pruebas.some((p) => p.estado === 429) ? 'Se ha agotado la cuota gratuita: espera un poco.' : 'Gemini no responde: mira los mensajes de arriba.';
  return res.status(200).json({ ...info, pruebas, resultado: sugerencia });
};
