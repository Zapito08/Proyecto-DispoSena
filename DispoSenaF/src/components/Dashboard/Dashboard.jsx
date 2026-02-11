// src/components/Dashboard.jsx
import React from 'react';
import { useLocation, Navigate } from 'react-router-dom';

const Dashboard = () => {
  const location = useLocation();
  const { rol } = location.state || {};

  switch (rol) {
    case 'coordinador':
      return <Navigate to="/coordinador" />;
    case 'Aprendiz':
      return <Navigate to="/Aprendiz" />;
    case 'MesaAyuda':
      return <Navigate to="/MesaAyuda" />;
    case 'instructor':
      return <Navigate to="/instructor" />;
    case 'admin':
      return <Navigate to="/admin" />;
    case 'vigilante':
      return <Navigate to="/vigilante" />;
    default:
      return <p>No autorizado o rol desconocido</p>;
  }
};

export default Dashboard;
