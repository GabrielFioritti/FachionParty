const { Pool } = require('pg');
const path = require('path');

const usePgLite = process.env.USE_PGLITE === 'true' || !process.env.DATABASE_URL;

let pool;

if (usePgLite) {
  const { PGlite } = require('@electric-sql/pglite');

  const db = new PGlite(path.join(__dirname, '..', 'pgdata'));

  pool = {
    query: (text, params) => db.query(text, params),
    connect: async () => ({
      query: (text, params) => db.query(text, params),
      release: () => {},
    }),
    end: () => db.close(),
  };

  console.log('Usando PGlite (Postgres local embebido)');
} else {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });
}

module.exports = pool;
