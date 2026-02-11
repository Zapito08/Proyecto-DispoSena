import React from 'react';

const InterfazCoordinador = ({ usuario, cerrarSesion }) => {
  return (
    <div>
      <h2>Bienvenido, {usuario.nombre} (Coordinador)</h2>
      <p>Esta es la interfaz especial del coordinador.</p>
      <button onClick={cerrarSesion}>Cerrar sesión</button>
    </div>
  );
};

export default InterfazCoordinador;
