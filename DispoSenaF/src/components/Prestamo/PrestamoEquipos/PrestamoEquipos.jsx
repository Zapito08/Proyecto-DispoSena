import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PrestamoEquipos.css';

const PrestamoEquipos = () => {
  const [mostrarPrestamo, setMostrarPrestamo] = useState(false);
  const navigate = useNavigate();
  
  return (
    <div className="menu-inicio">
      <div className="card-container">
        <h1 className="titulo">Bienvenido al sistema</h1>
        <div className="botones-menu">
          <div className="card-button" onClick={() => navigate('/inventa')}>
            <span>Inventario</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrestamoEquipos;
