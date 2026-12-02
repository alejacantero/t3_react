import jwt from 'jsonwebtoken';
import { env, isProd } from '../config/env.js';

export const COOKIE_NAME = 'barber_token';

// Cookie httpOnly: JavaScript del navegador no puede leer el token
export const cookieOptions = { httpOnly: true, secure: isProd, sameSite: 'lax', path: '/' };

export function setSessionCookie(res, user) {
  const token = jwt.sign({ role: user.role }, env.JWT_SECRET, {
    subject: String(user.id),
    expiresIn: `${env.SESSION_HOURS}h`,
    algorithm: 'HS256',
  });
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: env.SESSION_HOURS * 3600 * 1000 });
}

export function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return res.status(401).json({ error: 'Debes iniciar sesión.' });
  try {
    const payload = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
    req.auth = { id: payload.sub, role: payload.role };
    next();
  } catch {
    res.status(401).json({ error: 'Tu sesión expiró. Inicia sesión de nuevo.' });
  }
}

export const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.auth?.role)
    ? next()
    : res.status(403).json({ error: 'No tienes permiso para acceder a este recurso.' });