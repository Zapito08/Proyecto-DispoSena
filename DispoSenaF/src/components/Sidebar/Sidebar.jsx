import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
// Se mantienen los iconos de Fi, pero se les asigna la clase 'icon'
import { FiHome, FiUserPlus, FiUserCheck, FiUserX, FiEdit, FiLogOut, FiUsers, FiGrid, FiBox, FiChevronDown } from 'react-icons/fi';
import './Sidebar.css'; // Usará el CSS unificado
import { AuthContext } from '../AuthContext/AuthContext';


const Sidebar = ({ onLogout, isCollapsed }) => {
    const { usuario } = useContext(AuthContext);
    const location = useLocation();
    const [isGestionUsuariosOpen, setGestionUsuariosOpen] = useState(false);

    const toggleGestionUsuarios = () => {
      if (!isCollapsed) {
        setGestionUsuariosOpen(!isGestionUsuariosOpen);
      }
    };
    useEffect(() => {
        if (!isCollapsed) {
            const isInSubmenu = ['/crear', '/editar', '/eliminar'].includes(location.pathname);
            setGestionUsuariosOpen(isInSubmenu);
        }
    // Se ejecuta cuando cambia la ruta o el estado de colapso
    }, [location.pathname, isCollapsed]);

    // Extraer nombre de usuario si existe
    const nombreUsuario = usuario?.nombre || usuario?.email?.split('@')[0] || '';
    const rol = usuario?.Rol?.nombre?.toLowerCase() || '';
    
    // Función de ayuda para aplicar la clase activa
    const getLinkClass = (path) => 
        location.pathname === path ? 'sidebar-nav-item active' : 'sidebar-nav-item';

    const renderMenuCoordinador = () => (
      <>
        <li>
          <Link to="/" className={getLinkClass('/')}><FiHome className="icon"/>{isCollapsed ? null : <span className="text">Inicio</span>}</Link>
        </li>
        <li>
          <Link to="/ambiente" className={getLinkClass('/ambiente')}><FiGrid className="icon"/>{isCollapsed ? null : <span className="text">Ambiente</span>}</Link>
        </li>
        <li>
          <Link to="/inventario" className={getLinkClass('/inventario')}><FiBox className="icon"/>{isCollapsed ? null : <span className="text">Gestión de Elementos</span>}</Link>
        </li>
        
        {/* GESTIÓN DE USUARIOS (Submenú) */}
        <li className={`has-submenu ${isGestionUsuariosOpen && !isCollapsed ? 'open' : ''} ${['/crear', '/editar', '/eliminar'].some(p => location.pathname.startsWith(p)) ? 'active-parent' : ''}`}>
          <a onClick={toggleGestionUsuarios} className="sidebar-nav-item" style={{cursor: 'pointer'}}>
            <FiUsers className="icon"/>
            {isCollapsed ? null : <span className="text">Gestión de Usuarios</span>}
            {!isCollapsed && <FiChevronDown className="submenu-arrow" />}
          </a>
          <ul className="submenu">
            <li>
              <Link to="/crear" className={getLinkClass('/crear')}><FiUserPlus className="icon"/>{isCollapsed ? null : <span className="text">Crear Cuenta</span>}</Link>
            </li>
            <li>
              <Link to="/editar" className={getLinkClass('/editar')}><FiUserCheck className="icon"/>{isCollapsed ? null : <span className="text">Editar Usuario</span>}</Link>
            </li>
            <li>
              <Link to="/eliminar" className={getLinkClass('/eliminar')}><FiUserX className="icon"/>{isCollapsed ? null : <span className="text">Eliminar Usuario</span>}</Link>
            </li>
          </ul>
        </li>
      </>
    );
    const renderMenuAprendiz = () => (
      <>
        <li>
          <Link to="/" className={getLinkClass('/')}><FiBox className="icon" />{isCollapsed ? null : <span className="text">Solicitar Préstamo</span>}</Link>
        </li>
      </>
    );
    return (
      <aside className={`sidebar ${isCollapsed ? 'closed' : ''}`}>
        {/* HEADER (Ajustado para el logo y el texto de bienvenida) */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src="https://www.sena.edu.co/Style%20Library/alayout/images/logoSena.png?rev=40" alt="Logo SENA" className="sena-logo" />
          </div>
          {isCollapsed ? null : (
            <p className="welcome-text">
              Bienvenido, <strong>{nombreUsuario}</strong>
            </p>
          )}
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            {rol === 'coordinador' && renderMenuCoordinador()}
            {rol === 'aprendiz' && renderMenuAprendiz()}
          </ul>
        </nav>

        {/* FOOTER (Ajustado para usar el mismo estilo de botón) */}
        <div className="sidebar-footer">
          <ul>
            <li>
              {/* Botón Perfil */}
              <Link to="/perfil" className="btn-profile" data-tooltip="Perfil">
                <FiEdit className="icon"/>
                {isCollapsed ? null : <span className="text">Editar Perfil</span>}
              </Link>
            </li>
            <li>
              {/* Botón Cerrar Sesión */}
              <button onClick={onLogout} className="btn-logout" data-tooltip="Cerrar sesión">
                <FiLogOut className="icon"/>
                {isCollapsed ? null : <span className="text">Cerrar Sesión</span>}
              </button>
            </li>
          </ul>
        </div>
      </aside>
    );
  };

  export default Sidebar;