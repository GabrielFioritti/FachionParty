import { EMPTY_RESERVA } from '../constants';

export default function ReservaForm({ reserva, onChange, onSubmit, onCancel, editing }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...reserva, [name]: value });
  };

  return (
    <form className="reserva-form" onSubmit={onSubmit}>
      <h3>{editing ? 'Editar reserva' : 'Nueva reserva'}</h3>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="fecha">Fecha *</label>
          <input type="date" id="fecha" name="fecha" value={reserva.fecha} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="hora">Hora *</label>
          <input type="time" id="hora" name="hora" value={reserva.hora} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="nino">Niño/a *</label>
          <input type="text" id="nino" name="nino" value={reserva.nino} onChange={handleChange} required placeholder="Nombre del cumpleañero/a" />
        </div>
        <div className="form-group">
          <label htmlFor="edad">Edad</label>
          <input type="number" id="edad" name="edad" value={reserva.edad} onChange={handleChange} min="0" placeholder="Años" />
        </div>
        <div className="form-group">
          <label htmlFor="talle_nino">Talle niño</label>
          <input type="text" id="talle_nino" name="talle_nino" value={reserva.talle_nino} onChange={handleChange} placeholder="Ej: 6, M, 8" />
        </div>
        <div className="form-group">
          <label htmlFor="entrada">Entrada</label>
          <input type="text" id="entrada" name="entrada" value={reserva.entrada} onChange={handleChange} placeholder="Tipo de entrada / decoración" />
        </div>
        <div className="form-group">
          <label htmlFor="menu_1">Menú 1</label>
          <input type="text" id="menu_1" name="menu_1" value={reserva.menu_1} onChange={handleChange} placeholder="Primer menú" />
        </div>
        <div className="form-group">
          <label htmlFor="menu_2">Menú 2</label>
          <input type="text" id="menu_2" name="menu_2" value={reserva.menu_2} onChange={handleChange} placeholder="Segundo menú" />
        </div>
        <div className="form-group">
          <label htmlFor="cantidad_ninos">Cant. niños</label>
          <input type="number" id="cantidad_ninos" name="cantidad_ninos" value={reserva.cantidad_ninos} onChange={handleChange} min="0" />
        </div>
        <div className="form-group">
          <label htmlFor="cantidad_adultos">Cant. adultos</label>
          <input type="number" id="cantidad_adultos" name="cantidad_adultos" value={reserva.cantidad_adultos} onChange={handleChange} min="0" />
        </div>
        <div className="form-group">
          <label htmlFor="sena">Seña ($)</label>
          <input type="number" id="sena" name="sena" value={reserva.sena} onChange={handleChange} min="0" step="0.01" />
        </div>
        <div className="form-group">
          <label htmlFor="costos">Costos totales ($)</label>
          <input type="number" id="costos" name="costos" value={reserva.costos} onChange={handleChange} min="0" step="0.01" />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="notas">Notas adicionales</label>
        <textarea id="notas" name="notas" value={reserva.notas || ''} onChange={handleChange} rows="2" placeholder="Observaciones, alergias, preferencias..." />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editing ? 'Guardar cambios' : 'Agregar reserva'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export { EMPTY_RESERVA };
