
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './pool.js';

const sql = await readFile(
  fileURLToPath(new URL('./schema.sql', import.meta.url)),
  'utf8'
);

try {
  await pool.query(sql);
  console.log('Tablas creadas / actualizadas correctamente.');

  const { rows } = await pool.query(
    `SELECT schemaname, indexname, indexdef
     FROM pg_indexes
     WHERE tablename = 'users'`
  );

  console.log('Índices de users:');

  for (const row of rows) {
    console.log(`  [${row.schemaname}] ${row.indexdef}`);
  }
} catch (error) {
  console.error('Error en la migración:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
