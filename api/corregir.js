'use strict';
const crypto = require('crypto');
const { buscar } = require('./_banco');
const { corregir, ayudar, MODELO_DEFECTO, MAX_RESPUESTA } = require('./_gemini');
const { limitar } = require('./_limites');

const igual = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const err = (res, status, error, mensaje) => res.status(status).json({ error, mensaje });

/* POST /api/corregir  { materia, id, respuesta, accion: 'corregir' | 'ayuda', intento, codigo } */
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return err(res, 405, 'metodo', 'Método no permitido.');
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (_) { b = null; } }
  if (!b || typeof b !== 'object') return err(res, 400, 'pregunta', 'Petición no válida.');

  const clave = process.env.GEMINI_API_KEY;
  if (!clave) return err(res, 503, 'sin_clave', 'La IA todavía no está configurada (falta la clave de Gemini en Vercel).');
  const esperado = process.env.ACCESS_CODE;
  if (esperado && !igual(b.codigo || '', esperado)) return err(res, 401, 'codigo', 'El código de acceso no es correcto.');

  const preg = buscar(String(b.materia || ''), String(b.id || ''));
  if (!preg) return err(res, 404, 'pregunta', 'No encuentro esa pregunta.');
  const respuesta = typeof b.respuesta === 'string' ? b.respuesta : '';
  if (respuesta.length > MAX_RESPUESTA * 2) return err(res, 413, 'largo', `La respuesta es demasiado larga (máximo ${MAX_RESPUESTA} letras).`);

  const ip = String((req.headers && (req.headers['x-forwarded-for'] || req.headers['x-real-ip'])) || 'local').split(',')[0].trim();
  const lim = limitar(ip, { maxHora: Number(process.env.MAX_POR_HORA) || 40, maxDia: Number(process.env.MAX_POR_DIA) || 400 });
  if (!lim.ok) return err(res, 429, 'limite', lim.motivo === 'hora' ? 'Has pedido muchas correcciones seguidas. Descansa un rato y vuelve en unos minutos 🙂' : 'Hoy se ha agotado el límite de correcciones. Mañana seguimos.');

  const modelo = process.env.GEMINI_MODEL || MODELO_DEFECTO;
  try {
    if (b.accion === 'ayuda') return res.status(200).json({ ok: true, ayuda: await ayudar({ preg, respuesta, clave, modelo }) });
    const intento = Math.min(Math.max(parseInt(b.intento, 10) || 1, 1), 20);
    const c = await corregir({ preg, respuesta, intento, clave, modelo });
    if (c.vacia) return res.status(200).json({ ok: true, vacia: true, mensaje: 'Escribe una respuesta un poco más completa (al menos una frase) y la corrijo.' });
    return res.status(200).json({ ok: true, correccion: c, modelo: preg.modelo });
  } catch (e) {
    const s = e && e.status;
    console.error('corregir', s || '', e && e.message);
    if (s === 429) return err(res, 503, 'ocupada', 'La IA está ocupada ahora mismo. Prueba otra vez en un minuto.');
    if (s === 401 || s === 403) return err(res, 503, 'clave', 'La clave de Gemini no es válida o no tiene permiso. Revisa la variable GEMINI_API_KEY en Vercel.');
    if (s === 504) return err(res, 504, 'tiempo', 'Gemini no contesta (tarda demasiado). Avisa a Edgar: puede ser la clave o el modelo (abre /api/diagnostico).');
    if (s === 400) return err(res, 503, 'ia', 'Gemini ha rechazado la petición (revisa el modelo en GEMINI_MODEL).');
    if (s === 422) return err(res, 422, 'bloqueado', 'La IA no ha podido revisar esa respuesta. Prueba a escribirla de otra forma.');
    return err(res, 502, 'ia', 'No he podido corregir ahora. Prueba otra vez en un momento.');
  }
};
