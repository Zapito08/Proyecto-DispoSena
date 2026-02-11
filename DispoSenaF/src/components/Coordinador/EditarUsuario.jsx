import React, { useState } from 'react';
import '../style/Coordinador/EditarUsuario.css';

const EditarUsuario = () => {
  const [Tipodoc, setTipodoc] = useState('')
  const [documento, setDocumento] = useState('');
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [rol, setRol] = useState('');

  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      setError('⚠️ Debes iniciar sesión primero.');
      return;
    }

    try {
      const response = await fetch(`/MesaAyuda/funcionario/${documento}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          tipoDoc: Tipodoc,
          nombre: nuevoNombre,
          telefono,
          correo,
          rol
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje(data.mensaje || '✅ Usuario actualizado correctamente');
      } else {
        setError(data.error || '❌ Error al actualizar usuario');
      }
    } catch (err) {
      console.error('Error de conexión:', err);
      setError('🚨 No se pudo conectar con el servidor.');
    }
  };

  return (
    <form className="editar-usuario" onSubmit={handleSubmit}>
      <h2>Editar Usuario</h2>

      <select 
        name="Tipodoc" 
        id="Tipodoc"
        value={Tipodoc}
        onChange={(e) => setTipodoc(e.target.value)}
        required
      >
        <option value="">Seleccione tipo</option>
        <option value="CC">C.C</option>
        <option value="TI">T.I</option>
        <option value="CE">C.E</option>
      </select>

      <input
        placeholder="Número de documento"
        value={documento}
        onChange={(e) => setDocumento(e.target.value)}
        required
      />
      <input
        placeholder="Nuevo nombre"
        value={nuevoNombre}
        onChange={(e) => setNuevoNombre(e.target.value)}
      />
      <input
        type="email"
        placeholder="Correo electrónico"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />
      <input
        type="tel"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />

      <select value={rol} onChange={(e) => setRol(e.target.value)}>
        <option value="">Seleccione un rol</option>
        <option value="administrador">Administrador educativo</option>
        <option value="coordinador">Coordinador</option>
        <option value="instructor">Instructor</option>
        <option value="Aprendiz">Aprendiz</option>
        <option value="MesaAyuda">Mesa de ayuda</option>
      </select>

      <button type="submit">Actualizar</button>

      {/* 🔔 Alertas */}
      {mensaje && <div className="alerta-exito">{mensaje}</div>}
      {error && <div className="alerta-error">{error}</div>}
    </form>
  );
};

export default EditarUsuario;
