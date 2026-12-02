import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { pool } from './pool.js';

// Usuarios iniciales (solo para desarrollo/demostración). Todas las contraseñas tienen 8+ caracteres.
// Si defines SEED_ADMIN_PASSWORD / SEED_USER_PASSWORD en el entorno, se usan en lugar de estas.
const USERS = [
  { username: 'admin',     email: 'admin@navajaazul.com',   password: 'Admin2026*',   role: 'admin' },
  { username: 'gerente',   email: 'gerente@navajaazul.com', password: 'Gerente2026*', role: 'admin' },
  { username: 'juanperez', email: 'juan@correo.com',        password: 'Juan2026*',    role: 'user' },
  { username: 'luisgomez', email: 'luis@correo.com',        password: 'Luis2026*',    role: 'user' },
  { username: 'mateorios', email: 'mateo@correo.com',       password: 'Mateo2026*',   role: 'user' },
];

try {
  for (const u of USERS) {
    const plain = (u.role === 'admin' ? env.SEED_ADMIN_PASSWORD : env.SEED_USER_PASSWORD) ?? u.password;
    if (plain.length < 8) throw new Error(`La contraseña de ${u.email} debe tener mínimo 8 caracteres.`);
    const hash = await bcrypt.hash(plain, 12);
    await pool.query(
      `INSERT INTO users (username, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO UPDATE
         SET username = EXCLUDED.username, password_hash = EXCLUDED.password_hash, role = EXCLUDED.role`,
      [u.username, u.email, hash, u.role],
    );
    console.log(`  ${u.role.padEnd(5)} ${u.email}`);
  }
  console.log('Usuarios iniciales listos.');
} catch (err) {
  console.error('Error al crear usuarios:', err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}