import React, { useState } from 'react';
import '../style/Coordinador/EliminarUsuario.css';

const EliminarUsuario = () => {
  const [documento, setDocumento] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [confirmar, setConfirmar] = useState(false);
  const [animarExito, setAnimarExito] = useState(false);

  const handleDelete = async () => {
    setMensaje('');
    setError('');
    const token = localStorage.getItem('token');

    if (!token) {
      setError('Debes iniciar sesión primero.');
      setConfirmar(false);
      return;
    }

    try {
      const response = await fetch(`/MesaAyuda/funcionario/${documento}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje(data.mensaje || 'Usuario eliminado correctamente.');
        setDocumento('');
        setAnimarExito(true);
        setTimeout(() => setAnimarExito(false), 5000);
      } else {
        setError(data.error || 'Error al eliminar el usuario.');
      }
    } catch (err) {
      console.error('Error de conexión:', err);
      setError('No se pudo conectar con el servidor.');
    }

    setConfirmar(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setMensaje('');
    setError('');
    setConfirmar(true);
  };

  return (
    <div className="eliminar-usuario">
      <h2>Eliminar Usuario</h2>

      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Número de documento"
          value={documento}
          onChange={(e) => setDocumento(e.target.value)}
          required
        />
        <button type="submit">Eliminar</button>
      </form>

      {/* Confirmación modal animada */}
      {confirmar && (
        <div className="modal">
          <div className="modal-content animate">
            <p>¿Seguro que quieres eliminar el usuario con documento <strong>{documento}</strong>?</p>
            <div className="modal-buttons">
              <button onClick={() => setConfirmar(false)}>Cancelar</button>
              <button className="btn-danger" onClick={handleDelete}>Sí, eliminar</button>
            </div>
          </div>
        </div>
      )}

      {/* Alertas */}
      {mensaje && (
        <p className={`mensaje-exito ${animarExito ? 'animar' : ''}`}>
          {mensaje}
        </p>
      )}
      {error && <p className="mensaje-error">{error}</p>}
    </div>
  );
};

export default EliminarUsuario;
