import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// Ejemplos de rutas protegidas por rol. Aquí irán las citas, barberos, etc.
router.get('/user/summary', requireAuth, requireRole('user'), async (req, res) => {
  const { rows } = await query('SELECT id, username, email, created_at FROM users WHERE id = $1', [req.auth.id]);
  res.json({ profile: rows[0] });
});

router.get('/admin/summary', requireAuth, requireRole('admin'), async (req, res) => {
  const { rows } = await query('SELECT role, COUNT(*)::int AS total FROM users GROUP BY role');
  res.json({ users: Object.fromEntries(rows.map((r) => [r.role, r.total])) });
});

export default router;