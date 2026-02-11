import React, { useState, useContext, useEffect } from 'react';
import Sidebar from './SidebarAprendiz';
import PrestamoAprendiz from '../PrestamoAprendiz/PrestamoForm';
import { AuthContext } from '../../AuthContext/AuthContext';
import logoSena from '../../../assets/logoSenaNaranja.png';
import '../../style/Aprendiz/AprendizLayout.css';

const AprendizLayout = ({ onLogout }) => {
  const { usuario } = useContext(AuthContext);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [iniciales, setIniciales] = useState('');

  useEffect(() => {
    if (usuario) {
      const nombreCompleto = usuario.nombre || '';
      const apellidoCompleto = usuario.apellido || '';
      setNombreUsuario(nombreCompleto);

      const primerNombre = nombreCompleto.split(' ')[0];
      const primerApellido = apellidoCompleto.split(' ')[0];
      
      let ini = '';
      if (primerNombre) {
        ini += primerNombre[0];
      }
      if (primerApellido) {
        ini += primerApellido[0];
      }

      // Si no hay apellido, usamos las dos primeras letras del nombre
      if (ini.length < 2 && primerNombre.length > 1) {
        ini = primerNombre.substring(0, 2);
      }

      setIniciales(ini.toUpperCase());
    }
  }, [usuario]);

  const toggleSidebar = () => {
    setSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className={`aprendiz-layout-container ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <header className="main-header">
        <div className="navbar-left">
          <button 
            className={`sidebar-toggle-btn ${!isSidebarCollapsed ? 'open' : ''}`} 
            onClick={toggleSidebar} 
            aria-label="Toggle sidebar"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
          <img src={logoSena} alt="Logo SENA" className="navbar-logo-img" />
        </div>
        <div className="navbar-right">
          <div className="user-info">
            <span className="user-name">
              Bienvenido, <strong>{nombreUsuario}</strong>
            </span>
            <span className="user-email">{usuario?.email}</span>
          </div>
          <div className="avatar">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(iniciales)}&background=39A900&color=fff&size=40`} 
              alt="Avatar" 
            />
          </div>
        </div>
      </header>
      <div className="main-body">
        <Sidebar onLogout={onLogout} isCollapsed={isSidebarCollapsed} />
        <main className="main-content">
        <div className="content-area">
          <PrestamoAprendiz />
        </div>
      </main>
      </div>
    </div>
  );
};

export default AprendizLayout;