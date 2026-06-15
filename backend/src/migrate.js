require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./db');

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS reservas (
        id SERIAL PRIMARY KEY,
        fecha DATE NOT NULL,
        hora TIME NOT NULL,
        nino VARCHAR(255) NOT NULL,
        sena DECIMAL(10, 2) DEFAULT 0,
        talle_nino VARCHAR(50),
        entrada VARCHAR(255),
        menu_1 VARCHAR(255),
        menu_2 VARCHAR(255),
        cantidad_ninos INTEGER DEFAULT 0,
        cantidad_adultos INTEGER DEFAULT 0,
        edad INTEGER,
        costos DECIMAL(10, 2) DEFAULT 0,
        notas TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_reservas_fecha ON reservas(fecha)
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    const adminUser = process.env.ADMIN_USERNAME || 'admin';
    const adminPass = process.env.ADMIN_PASSWORD || 'fashionparty2025';
    const existing = await client.query(
      'SELECT id FROM admin_users WHERE username = $1',
      [adminUser]
    );

    if (existing.rows.length === 0) {
      const hash = await bcrypt.hash(adminPass, 10);
      await client.query(
        'INSERT INTO admin_users (username, password_hash) VALUES ($1, $2)',
        [adminUser, hash]
      );
      console.log(`Usuario admin creado: ${adminUser}`);
    }

    console.log('Migración completada.');
  } finally {
    client.release();
    await pool.end();
  }
}

migrate().catch((err) => {
  console.error('Error en migración:', err);
  process.exit(1);
});
