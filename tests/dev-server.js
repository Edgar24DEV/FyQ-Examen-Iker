'use strict';
/* Servidor local para probar la web + las funciones de /api sin Vercel.
     Con la clave real:   GEMINI_API_KEY=tu_clave node tests/dev-server.js
     Sin clave (Gemini simulado): MOCK_GEMINI=1 node tests/dev-server.js
   Abre http://localhost:3000 */
const http = require('http'); const fs = require('fs'); const path = require('path'); const url = require('url');
const RAIZ = path.join(__dirname, '..'); const PUERTO = process.env.PORT || 3000;
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };

if (process.env.MOCK_GEMINI) {                         // Gemini de mentira: puntúa según cuántas palabras clave aparecen
  process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'mock';
  global.fetch = async (u, o) => {
    const cuerpo = JSON.parse(o.body); const user = cuerpo.contents[0].parts[0].text;
    const texto = (user.match(/<alumno>([\s\S]*)<\/alumno>/) || [, ''])[1].toLowerCase();
    const sis = cuerpo.systemInstruction.parts[0].text;
    let out;
    if (/ayuda a un alumno/.test(sis)) out = { animo: '¡Tú puedes!', pregunta_guia: '¿Qué recuerdas de la palabra clave de la pregunta?', pasos: ['Piensa en las ideas principales', 'Escribe una frase por idea'] };
    else {
      const claves = ['corán', 'sunna', 'libro', 'mahoma', 'alá', 'enseñanzas', 'dichos'];
      const hits = claves.filter((k) => texto.includes(k)).length;
      const n = (user.match(/^\d+\. \(máx/gm) || []).length;
      out = { manipulacion: false, criterios: Array.from({ length: n }, (_, i) => ({ puntos: i === 0 ? Math.min(0.5, hits * 0.1) : Math.min(0.5, Math.max(0, hits - 3) * 0.125), comentario: i === 0 ? 'Vas bien con esta idea.' : 'Aquí te falta algo de detalle.' })), bien: 'Has recordado ideas importantes.', falta: 'Concreta un poco más cada idea.', pista: '¿Qué dice la sunna sobre Mahoma?' };
    }
    return { ok: true, status: 200, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify(out) }] } }] }) };
  };
}

http.createServer((req, res) => {
  const u = url.parse(req.url, true); let p = decodeURIComponent(u.pathname);
  if (p.startsWith('/api/') && !path.basename(p).startsWith('_')) {
    const f = path.join(RAIZ, p + '.js');
    if (!fs.existsSync(f)) { res.writeHead(404, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ error: 'ruta' })); }
    let cuerpo = '';
    req.on('data', (c) => (cuerpo += c));
    req.on('end', () => {
      try { req.body = cuerpo ? JSON.parse(cuerpo) : undefined; } catch (e) { req.body = cuerpo; }
      req.query = u.query;
      res.status = (c) => { res.statusCode = c; return res; };
      res.json = (o) => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(o)); return res; };
      Promise.resolve(require(f)(req, res)).catch((e) => { console.error(e); res.status(500).json({ error: 'interno' }); });
    });
    return;
  }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(RAIZ, p);
  if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404, { 'content-type': 'text/html' }); return res.end('<h1>404</h1>'); }
  res.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(PUERTO, () => console.log(`http://localhost:${PUERTO}  (${process.env.MOCK_GEMINI ? 'Gemini SIMULADO' : process.env.GEMINI_API_KEY ? 'Gemini real' : 'sin clave: la IA saldrá desactivada'})`));
