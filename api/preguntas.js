'use strict';
const { publicas } = require('./_banco');

/* GET /api/preguntas?materia=historia → enunciados (sin respuestas ni criterios) + estado de la IA */
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const lista = publicas(String((req.query && req.query.materia) || 'historia'));
  if (!lista) return res.status(404).json({ error: 'materia', mensaje: 'Esa asignatura todavía no tiene examen de desarrollo.' });
  res.status(200).json({ ia: !!process.env.GEMINI_API_KEY, codigo: !!process.env.ACCESS_CODE, preguntas: lista });
};
