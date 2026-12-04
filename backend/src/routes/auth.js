import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { env } from '../config/env.js';
import { query } from '../db/pool.js';
import { COOKIE_NAME, cookieOptions, setSessionCookie } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

/* ---------- Esquemas de validación ---------- */
const email = z.string().trim().toLowerCase().email('Escribe un correo válido.').max(254);
const password = z
  .string()
  .min(8, 'La contraseña debe tener al menos 8 caracteres.')
  .max(72, 'La contraseña no puede tener más de 72 caracteres.'); // límite de bcrypt

const loginSchema = z.object({ email, password, role: z.enum(['user', 'admin']) });
const registerSchema = z.object({
  username: z.string().trim().min(2, 'Escribe tu nombre.').max(60, 'El nombre es demasiado largo.'),
  email,
  password,
}); // zod descarta cualquier otro campo: aquí nunca se acepta "role"
const recoverSchema = z.object({ email });

/* ---------- Límite de intentos ---------- */
const limiter = ({ minutes, limit, message, skipSuccessfulRequests = false }) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit,
    skipSuccessfulRequests,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: message },
  });

const loginLimiter = limiter({ minutes: 15, limit: 10, skipSuccessfulRequests: true, message: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.' });
const registerLimiter = limiter({ minutes: 60, limit: 20, message: 'Demasiados registros desde esta conexión. Inténtalo más tarde.' });
const recoverLimiter = limiter({ minutes: 60, limit: 10, message: 'Demasiadas solicitudes. Inténtalo más tarde.' });

const publicUser = ({ id, username, email, role }) => ({ id, username, email, role });

// Hash de relleno: así el tiempo de respuesta no revela si el correo existe
const DUMMY_HASH = bcrypt.hashSync('relleno-para-igualar-tiempos', 12);

/* ---------- Rutas ---------- */
router.post('/login', loginLimiter, validate(loginSchema), async (req, res) => {
  const { email, password, role } = req.body;
  const { rows } = await query('SELECT id, username, email, password_hash, role FROM users WHERE email = $1', [email]);
  const user = rows[0];

  const validPassword = await bcrypt.compare(password, user?.password_hash ?? DUMMY_HASH);
  // Mismo mensaje si falla el correo, la contraseña o el rol elegido
  if (!user || !validPassword || user.role !== role) {
    return res.status(401).json({
      error: role === 'admin' ? 'Credenciales de administrador incorrectas.' : 'Correo o contraseña incorrectos.',
    });
  }

  setSessionCookie(res, user);
  res.json({ user: publicUser(user) });
});

// Solo crea clientes: el rol es fijo 'user' en el servidor
router.post('/register', registerLimiter, validate(registerSchema), async (req, res) => {
  const { username, email, password } = req.body;
  const hash = await bcrypt.hash(password, 12);
  try {
    const { rows } = await query(
      `INSERT INTO users (username, email, password_hash, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, username, email, role`,
      [username, email, hash],
    );
    res.status(201).json({ user: publicUser(rows[0]) });
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Ya existe una cuenta con ese correo.' });
    throw err;
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, cookieOptions);
  res.json({ ok: true });
});

// Siempre responde 200: sin sesión devuelve { user: null } (así la consola del navegador no muestra un 401)
router.get('/me', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return res.json({ user: null });

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    res.clearCookie(COOKIE_NAME, cookieOptions);
    return res.json({ user: null });
  }

  const { rows } = await query('SELECT id, username, email, role FROM users WHERE id = $1', [payload.sub]);
  if (!rows[0]) {
    res.clearCookie(COOKIE_NAME, cookieOptions);
    return res.json({ user: null });
  }
  res.json({ user: publicUser(rows[0]) });
});

// Respuesta genérica (no revela si el correo existe). Pendiente: generar token de un solo uso y enviar el correo (Resend, etc.).
router.post('/recover', recoverLimiter, validate(recoverSchema), (req, res) => {
  res.json({ message: 'Si el correo pertenece a una cuenta, recibirás las instrucciones en unos minutos.' });
});

export default router;