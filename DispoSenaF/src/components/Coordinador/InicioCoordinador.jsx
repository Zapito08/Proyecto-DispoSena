import React from 'react';
import { FiGrid } from 'react-icons/fi'; // Importamos un icono para la bienvenida
import '../style/Coordinador/InicioCoordinador.css';

const InicioCoordinador = () => {
  return (
    <div className="coordinador-view-container">
      <FiGrid className="coordinador-welcome-icon" />
      <div className="welcome-text-content">
        <h2>Bienvenido al Panel del Coordinador</h2>
        <p>Selecciona una opción del menú lateral para comenzar a gestionar los recursos y usuarios.</p>
      </div>
    </div>
  );
};

export default InicioCoordinador;
