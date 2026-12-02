import { isProd } from '../config/env.js';

export const apiNotFound = (req, res) => res.status(404).json({ error: 'Ruta no encontrada.' });

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'El cuerpo de la petición no es JSON válido.' });
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'La petición es demasiado grande.' });
  console.error(err);
  res.status(500).json({ error: isProd ? 'Error interno del servidor.' : err.message });
}