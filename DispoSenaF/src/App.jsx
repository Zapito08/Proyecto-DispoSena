import React, { useContext, useState, useEffect } from 'react';
import { Routes, Route, Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import LoginForm from './components/Login/LoginForm/LoginForm';
import RegisterForm from './components/Login/Resgristro/RegisterForm';
import ForgotPasswordForm from './components/Login/Resgristro/ForgotPasswordForm';
import logoSena from './assets/logoSenaNaranja.png'; 
import { FiHome, FiUserPlus, FiUserCheck, FiUserX, FiArchive, FiEdit, FiLogOut, FiUsers, FiGrid, FiBox, FiChevronDown } from 'react-icons/fi';
import PrestamoEquipos from './components/Prestamo/PrestamoEquipos/PrestamoEquipos';
import Inventa from './components/Prestamo/Inventa/inventa';
import CrearUsuario from './components/Coordinador/CrearUsuario';
import EditarUsuario from './components/Coordinador/EditarUsuario';
import EliminarUsuario from './components/Coordinador/EliminarUsuario';
import InicioCoordinador from './components/Coordinador/InicioCoordinador';
import EditarPerfil from './components/EditPerfil/EditPerfil';
import PrestamoAprendiz from './components/Aprendiz/PrestamoAprendiz/PrestamoForm';
import NavbarMesaAyuda from './components/MesaDeAyuda/MesaAyudaLogin';
import Historial from './components/MesaDeAyuda/HistorialMesaAyuda';
import Peticiones from './components/MesaDeAyuda/PeticionesMesaAyuda';
import { AuthContext } from './components/AuthContext/AuthContext'; 
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import './components/style/Aprendiz/AprendizLayout.css';

// =====================================================================
// 1. PÁGINA DE AUTENTICACIÓN (LOGIN, REGISTRO, ETC.)
// =====================================================================
const AuthPage = () => {
  const [formularioActual, setFormularioActual] = useState('login');
  const { login } = useContext(AuthContext);

  const mostrarFormularioLogin = () => setFormularioActual('login');
  const mostrarFormularioRegistro = () => setFormularioActual('registro');
  const mostrarFormularioRecuperar = () => setFormularioActual('recuperar');

  const manejarLoginExitoso = (usuarioLogueado, token) => {
    login(token, usuarioLogueado);
  };

  return (
    <div className="auth-page-container">
      <div className="auth-panel">
        <div className="auth-form-container">
          <div className={`form-wrapper ${formularioActual === 'login' ? 'active' : 'inactive'}`}>
            <LoginForm
              onLoginExitoso={manejarLoginExitoso}
              onMostrarRegistro={mostrarFormularioRegistro}
              onMostrarRecuperarPassword={mostrarFormularioRecuperar}
            />
          </div>
          <div className={`form-wrapper ${formularioActual === 'registro' ? 'active' : 'inactive'}`}>
            <RegisterForm onVolver={mostrarFormularioLogin} />
          </div>
          <div className={`form-wrapper ${formularioActual === 'recuperar' ? 'active' : 'inactive'}`}>
            <ForgotPasswordForm onVolver={mostrarFormularioLogin} />
          </div>
        </div>
      </div>
      <div className="image-panel"><div className="image-overlay"></div></div>
    </div>
  );
};

// =====================================================================
// 2. LAYOUT PRINCIPAL (REUTILIZABLE PARA APRENDIZ Y COORDINADOR)
// =====================================================================
const MainLayout = ({ children }) => {
  const { usuario, logout } = useContext(AuthContext);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isEditProfileModalOpen, setEditProfileModalOpen] = useState(false); // Estado para el modal

  const [nombreUsuario, setNombreUsuario] = useState('');
  const [iniciales, setIniciales] = useState('');

  const cerrarSesion = () => {
    logout();
  };

  useEffect(() => {
    if (usuario) {
      const nombreCompleto = usuario.nombre || '';
      const apellidoCompleto = usuario.apellido || '';
      const rol = usuario.Rol?.nombre?.toLowerCase() || '';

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

      // Si no hay apellido (ej. para coordinador), usamos las dos primeras letras del nombre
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
    <div className={`aprendiz-layout ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {React.cloneElement(children, { onLogout: cerrarSesion, isCollapsed: isSidebarCollapsed })}
      {/* Pasamos las funciones para el sidebar y el modal */}
      {React.cloneElement(children, { 
        onLogout: cerrarSesion, 
        isCollapsed: isSidebarCollapsed,
        onOpenEditProfile: () => setEditProfileModalOpen(true) 
      })}
      <main className="main-content">
        <header className="main-header">
          <div className="navbar-left">
            <button className={`sidebar-toggle-btn ${!isSidebarCollapsed ? 'open' : ''}`} onClick={toggleSidebar} aria-label="Toggle sidebar">
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
            <img src={logoSena} alt="Logo SENA" className="navbar-logo-img" />
          </div>
          <div className="navbar-right">
            <span className="usuario">
              Bienvenido, <strong>{nombreUsuario}</strong>
            </span>
            <div className="avatar">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(iniciales)}&background=39A900&color=fff&size=40`} alt="Avatar" />
            </div>
          </div>
        </header>
        <div className="content-area">
          <Outlet />
        </div>
      </main>
      {/* Renderizamos el modal si el estado es true */}
      {isEditProfileModalOpen && (
        <EditarPerfil onClose={() => setEditProfileModalOpen(false)} /> // Pasamos la función de cierre
      )}
    </div>
  );
};

// =====================================================================
// 3. LAYOUTS Y SIDEBARS ESPECÍFICOS POR ROL
// =================================_====================================

const AprendizLayout = () => (
  <MainLayout>
    <Sidebar />
  </MainLayout>
);

const CoordinadorLayout = () => (
  <MainLayout>
    <Sidebar />
  </MainLayout>
);

// =====================================================================
// 4. COMPONENTE PRINCIPAL DE RUTAS (APP)
// =====================================================================
const App = () => {
  const { usuario } = useContext(AuthContext);

  return (
    <div className="app-container">
      <Routes>
        {!usuario ? (
          // Si no hay usuario, solo se puede acceder a la página de login.
          <>
            <Route path="/" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : (
          // Si hay un usuario logueado, se definen las rutas protegidas por rol.
          <>
            {usuario.Rol && usuario.Rol.nombre && usuario.Rol.nombre.toLowerCase() === 'aprendiz' && (
              <Route path="/" element={<AprendizLayout />}>
                <Route index element={<PrestamoAprendiz />} />
                <Route path="perfil" element={<EditarPerfil />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Route>
            )}
            {usuario.Rol && usuario.Rol.nombre && usuario.Rol.nombre.toLowerCase() === 'coordinador' && (
              <Route path="/" element={<CoordinadorLayout />}>
                <Route index element={<InicioCoordinador />} />
                <Route path="perfil" element={<EditarPerfil />} />
                <Route path="crear" element={<CrearUsuario />} />
                <Route path="editar" element={<EditarUsuario />} />
                <Route path="eliminar" element={<EliminarUsuario />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Route>
            )}
          </>
        )}
      </Routes>
    </div>
  );
};

export default App;