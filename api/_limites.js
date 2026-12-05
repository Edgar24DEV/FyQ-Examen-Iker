'use strict';
/* Límites básicos para proteger la cuota gratuita. En Vercel cada instancia tiene su propia memoria,
   así que es un freno razonable, no una garantía absoluta (la cuota de Gemini sigue siendo el tope real). */
const porIp = new Map();
let dia = { fecha: '', n: 0 };

function limitar(ip, { maxHora = 40, maxDia = 400, ahora = Date.now() } = {}) {
  const hoy = new Date(ahora).toISOString().slice(0, 10);
  if (dia.fecha !== hoy) dia = { fecha: hoy, n: 0 };
  if (dia.n >= maxDia) return { ok: false, motivo: 'dia' };
  const marcas = (porIp.get(ip) || []).filter((t) => ahora - t < 3600000);
  if (marcas.length >= maxHora) { porIp.set(ip, marcas); return { ok: false, motivo: 'hora' }; }
  marcas.push(ahora); porIp.set(ip, marcas); dia.n++;
  if (porIp.size > 500) for (const [k, v] of porIp) if (!v.some((t) => ahora - t < 3600000)) porIp.delete(k);
  return { ok: true };
}
const reiniciar = () => { porIp.clear(); dia = { fecha: '', n: 0 }; };
module.exports = { limitar, reiniciar };
