import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api, getToken } from '../api/client';
import ReservaForm from '../components/ReservaForm';
import { EMPTY_RESERVA, formatMoney, formatDate, formatTime } from '../constants';

const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

function toFormData(reserva) {
  if (!reserva) return { ...EMPTY_RESERVA };
  const fecha = reserva.fecha ? reserva.fecha.split('T')[0] : '';
  const hora = reserva.hora ? reserva.hora.slice(0, 5) : '';
  return {
    fecha,
    hora,
    nino: reserva.nino || '',
    sena: reserva.sena ?? '',
    talle_nino: reserva.talle_nino || '',
    entrada: reserva.entrada || '',
    menu_1: reserva.menu_1 || '',
    menu_2: reserva.menu_2 || '',
    cantidad_ninos: reserva.cantidad_ninos ?? '',
    cantidad_adultos: reserva.cantidad_adultos ?? '',
    edad: reserva.edad ?? '',
    costos: reserva.costos ?? '',
    notas: reserva.notas || '',
  };
}

function toPayload(form) {
  return {
    ...form,
    sena: form.sena === '' ? 0 : Number(form.sena),
    costos: form.costos === '' ? 0 : Number(form.costos),
    cantidad_ninos: form.cantidad_ninos === '' ? 0 : Number(form.cantidad_ninos),
    cantidad_adultos: form.cantidad_adultos === '' ? 0 : Number(form.cantidad_adultos),
    edad: form.edad === '' ? null : Number(form.edad),
  };
}

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, username: user } = await api.login(username, password);
      localStorage.setItem('fp_token', token);
      localStorage.setItem('fp_user', user);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card">
      <h2>Agenda Fashion Party</h2>
      {error && <div className="form-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Usuario</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        <Link to="/" style={{ color: 'var(--pink)', fontWeight: 600 }}>← Volver al sitio</Link>
      </p>
    </div>
  );
}

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(!!getToken());
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ ...EMPTY_RESERVA });

  const now = new Date();
  const [mes, setMes] = useState(now.getMonth() + 1);
  const [anio, setAnio] = useState(now.getFullYear());

  const loadReservas = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getReservas(mes, anio);
      setReservas(data);
    } catch (err) {
      if (err.message.includes('autorizado') || err.message.includes('Token')) {
        localStorage.removeItem('fp_token');
        setLoggedIn(false);
      }
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [mes, anio]);

  useEffect(() => {
    if (loggedIn) loadReservas();
  }, [loggedIn, loadReservas]);

  const handleLogout = () => {
    localStorage.removeItem('fp_token');
    localStorage.removeItem('fp_user');
    setLoggedIn(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = toPayload(form);
      if (editingId) {
        await api.updateReserva(editingId, payload);
      } else {
        await api.createReserva(payload);
      }
      setForm({ ...EMPTY_RESERVA });
      setEditingId(null);
      setShowForm(false);
      loadReservas();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (reserva) => {
    setForm(toFormData(reserva));
    setEditingId(reserva.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta reserva?')) return;
    try {
      await api.deleteReserva(id);
      loadReservas();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCancel = () => {
    setForm({ ...EMPTY_RESERVA });
    setEditingId(null);
    setShowForm(false);
  };

  if (!loggedIn) {
    return (
      <div className="admin-page">
        <div className="container">
          <LoginForm onLogin={() => setLoggedIn(true)} />
        </div>
      </div>
    );
  }

  const totalCostos = reservas.reduce((sum, r) => sum + Number(r.costos || 0), 0);
  const totalSenas = reservas.reduce((sum, r) => sum + Number(r.sena || 0), 0);

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1>Agenda de Eventos</h1>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => { setShowForm(!showForm); if (showForm) handleCancel(); }}
            >
              {showForm ? 'Cerrar formulario' : '+ Nueva reserva'}
            </button>
            <Link to="/" className="btn btn-outline btn-sm">Ver sitio</Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Salir</button>
          </div>
        </div>

        {error && <div className="form-error">{error}</div>}

        {showForm && (
          <ReservaForm
            reserva={form}
            onChange={setForm}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            editing={!!editingId}
          />
        )}

        <div className="filter-bar">
          <label>
            Mes:{' '}
            <select value={mes} onChange={(e) => setMes(Number(e.target.value))}>
              {MESES.map((m, i) => (
                <option key={m} value={i + 1}>{m}</option>
              ))}
            </select>
          </label>
          <label>
            Año:{' '}
            <select value={anio} onChange={(e) => setAnio(Number(e.target.value))}>
              {[anio - 1, anio, anio + 1].map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="stats-bar">
          <div className="stat-card">
            <div className="stat-value">{reservas.length}</div>
            <div className="stat-label">Reservas del mes</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatMoney(totalSenas)}</div>
            <div className="stat-label">Total señas</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatMoney(totalCostos)}</div>
            <div className="stat-label">Total costos</div>
          </div>
        </div>

        <div className="reservas-table-wrap">
          {loading ? (
            <div className="empty-state">Cargando...</div>
          ) : reservas.length === 0 ? (
            <div className="empty-state">
              <span>🎈</span>
              No hay reservas para {MESES[mes - 1]} {anio}
            </div>
          ) : (
            <table className="reservas-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Niño/a</th>
                  <th>Edad</th>
                  <th>Talle</th>
                  <th>Entrada</th>
                  <th>Menú 1</th>
                  <th>Menú 2</th>
                  <th>Niños</th>
                  <th>Adultos</th>
                  <th>Seña</th>
                  <th>Costos</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reservas.map((r) => (
                  <tr key={r.id}>
                    <td>{formatDate(r.fecha)}</td>
                    <td>{formatTime(r.hora)}</td>
                    <td><strong>{r.nino}</strong></td>
                    <td>{r.edad ?? '-'}</td>
                    <td>{r.talle_nino || '-'}</td>
                    <td>{r.entrada || '-'}</td>
                    <td>{r.menu_1 || '-'}</td>
                    <td>{r.menu_2 || '-'}</td>
                    <td>{r.cantidad_ninos}</td>
                    <td>{r.cantidad_adultos}</td>
                    <td>{formatMoney(r.sena)}</td>
                    <td>{formatMoney(r.costos)}</td>
                    <td>
                      <div className="table-actions">
                        <button className="btn btn-outline btn-sm" onClick={() => handleEdit(r)}>Editar</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r.id)}>Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
