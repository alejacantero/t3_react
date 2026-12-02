import pg from 'pg';
import { env } from '../config/env.js';

export const pool = new pg.Pool({
  connectionString: env.DATABASE_URL, // Neon: usa la URL con "-pooler"
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000, // Neon puede tardar unos segundos si estaba en reposo
});

pool.on('error', (err) => console.error('Error inesperado en el pool de PostgreSQL:', err.message));

// Siempre consultas parametrizadas: query('... WHERE email = $1', [email])
export const query = (text, params) => pool.query(text, params);