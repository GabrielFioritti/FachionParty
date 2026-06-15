require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const { authMiddleware, login } = require('./auth');

const app = express();
const PORT = process.env.PORT || 3001;

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        callback(null, true);
      } else {
        callback(new Error('CORS no permitido'));
      }
    },
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Fashion Party API' });
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
    }
    const result = await login(username, password);
    if (!result) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

app.get('/api/reservas', authMiddleware, async (req, res) => {
  try {
    const { mes, anio } = req.query;
    let query = 'SELECT * FROM reservas';
    const params = [];

    if (mes && anio) {
      query += ' WHERE EXTRACT(MONTH FROM fecha) = $1 AND EXTRACT(YEAR FROM fecha) = $2';
      params.push(parseInt(mes), parseInt(anio));
    }

    query += ' ORDER BY fecha ASC, hora ASC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener reservas' });
  }
});

app.get('/api/reservas/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM reservas WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener reserva' });
  }
});

app.post('/api/reservas', authMiddleware, async (req, res) => {
  try {
    const {
      fecha, hora, nino, sena, talle_nino, entrada,
      menu_1, menu_2, cantidad_ninos, cantidad_adultos, edad, costos, notas,
    } = req.body;

    if (!fecha || !hora || !nino) {
      return res.status(400).json({ error: 'Fecha, hora y nombre del niño son obligatorios' });
    }

    const result = await pool.query(
      `INSERT INTO reservas (
        fecha, hora, nino, sena, talle_nino, entrada,
        menu_1, menu_2, cantidad_ninos, cantidad_adultos, edad, costos, notas
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      RETURNING *`,
      [
        fecha, hora, nino,
        sena ?? 0, talle_nino ?? null, entrada ?? null,
        menu_1 ?? null, menu_2 ?? null,
        cantidad_ninos ?? 0, cantidad_adultos ?? 0,
        edad ?? null, costos ?? 0, notas ?? null,
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear reserva' });
  }
});

app.put('/api/reservas/:id', authMiddleware, async (req, res) => {
  try {
    const {
      fecha, hora, nino, sena, talle_nino, entrada,
      menu_1, menu_2, cantidad_ninos, cantidad_adultos, edad, costos, notas,
    } = req.body;

    const result = await pool.query(
      `UPDATE reservas SET
        fecha = $1, hora = $2, nino = $3, sena = $4, talle_nino = $5,
        entrada = $6, menu_1 = $7, menu_2 = $8, cantidad_ninos = $9,
        cantidad_adultos = $10, edad = $11, costos = $12, notas = $13,
        updated_at = NOW()
      WHERE id = $14 RETURNING *`,
      [
        fecha, hora, nino,
        sena ?? 0, talle_nino ?? null, entrada ?? null,
        menu_1 ?? null, menu_2 ?? null,
        cantidad_ninos ?? 0, cantidad_adultos ?? 0,
        edad ?? null, costos ?? 0, notas ?? null,
        req.params.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar reserva' });
  }
});

app.delete('/api/reservas/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM reservas WHERE id = $1 RETURNING id',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar reserva' });
  }
});

async function start() {
  if (process.env.RUN_MIGRATE_ON_START === 'true') {
    const { execSync } = require('child_process');
    execSync('node src/migrate.js', { stdio: 'inherit' });
  }

  app.listen(PORT, () => {
    console.log(`Fashion Party API corriendo en puerto ${PORT}`);
  });
}

start().catch(console.error);
