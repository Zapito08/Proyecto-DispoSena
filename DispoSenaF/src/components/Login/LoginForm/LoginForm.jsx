import React, { useState } from 'react';
import './LoginForm.css';
import { FiUser, FiLock, FiEye, FiEyeOff, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { login } from '../../api';
import { Link, useNavigate } from 'react-router-dom';

const LoginForm = ({ onLoginExitoso, onMostrarRegistro, onMostrarRecuperarPassword }) => {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' }); // Para éxito y error
  const [mostrarpassword, setMostrarpassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'email':
        if (!value.trim()) error = 'El email es obligatorio.';
        else if (!/\S+@\S+\.\S+/.test(value)) error = 'El formato del email no es válido.';
        break;
      case 'password':
        if (!value.trim()) error = 'La contraseña es obligatoria.';
        else if (value.length < 6) error = 'La contraseña debe tener al menos 6 caracteres.';
        break;
      default:
        break;
    }
    return error;
  };

  const handleInputChange = (e, setter) => {
    const { name, value } = e.target;
    setter(value);
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateForm = () => {
    const newErrors = {
      email: validateField('email', email),
      password: validateField('password', password),
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage({ text: '', type: '' });

    if (!validateForm()) {
      return;
    }

    setCargando(true);

    try {
      const data = await login(email, password);
      if (data.data && data.data.token && data.data.usuario) {
        onLoginExitoso(data.data.usuario, data.data.token); // Se pasa el objeto de usuario correcto
        // 🎯 CORRECCIÓN: El nombre del rol está en la propiedad 'nombre', no 'rol'.
        const nombreRol = data.data.usuario.Rol.nombre;
        const rol = nombreRol ? nombreRol.toLowerCase().replace(/\s/g, '') : '';

        // 🎯 MEJORA: Mensaje de bienvenida personalizado por rol.
        const nombreUsuario = data.data.usuario.nombres || 'Usuario';

        console.log("datos del backend:", data.data.usuario);

        let welcomeMessage = '';

        switch (rol) {
          case 'aprendiz':
            welcomeMessage = `¡Bienvenido, ${nombreUsuario}! Serás dirigido a tu panel.`;
            setStatusMessage({ text: welcomeMessage, type: 'success' });
            setTimeout(() => navigate('/Aprendiz'), 1500);
            break;
          // 🎯 MEJORA: Agrupar 'coordinador' y 'admineducativo' para la misma lógica.
          case 'coordinador':
          case 'admineducativo':
            welcomeMessage = `¡Bienvenido, Coordinador ${nombreUsuario}! Accediendo al panel.`;
            setStatusMessage({ text: welcomeMessage, type: 'success' });
            // 🎯 CORRECCIÓN: Redirigir a la ruta raíz ('/') para que cargue el layout del coordinador.
            setTimeout(() => navigate('/Coordinador'), 1500);
            break;
          case 'mesaayuda':
            welcomeMessage = `¡Bienvenido, ${nombreUsuario}! Accediendo al panel de Mesa de Ayuda.`;
            setStatusMessage({ text: welcomeMessage, type: 'success' });
            setTimeout(() => navigate('/peticiones'), 1500);
            break;
        }
      } else {
        const errorMessage = data.message || 'Correo o contraseña incorrectos. Inténtalo de nuevo.';
        setStatusMessage({ text: errorMessage, type: 'error' });
      }
    } catch (error) {
      // 🎯 CORRECCIÓN: Se mejora la extracción del mensaje de error.
      // Se extrae el mensaje de error de la respuesta de la API si está disponible,
      // de lo contrario, se muestra un mensaje genérico de conexión. Esta lógica
      // evita que se muestre `[object Object]` al usuario.
      let errorMessage = 'Error al conectar con el servidor. Por favor, inténtalo más tarde.';
      if (typeof error === 'string') {
        errorMessage = error;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      console.error('Error de red o servidor:', error);
      setStatusMessage({ text: errorMessage, type: 'error' });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-card">
      <h2 className="login-title">Bienvenido</h2>
      <p className="login-subtitle">Ingresa tus credenciales para continuar</p>
      <form onSubmit={manejarSubmit} className="login-form">
        {statusMessage.text && (
          <div className={`login-message ${statusMessage.type === 'success' ? 'login-success' : 'login-error'}`}>
            {statusMessage.type === 'success' ? (
              <FiCheckCircle className="message-icon" />
            ) : (
              <FiAlertCircle className="message-icon" />
            )} {statusMessage.text}
          </div>
        )}

        <div className="input-group">
          <div className="input-wrapper">
            <FiUser className="input-icon" />
            <input
              id="email"
              name="email"
              type="email"
              placeholder=" "
              value={email}
              onChange={(e) => handleInputChange(e, setemail)}
              onBlur={(e) => handleInputChange(e, setemail)}
              className={errors.email ? 'input-error' : ''}
              required
            />
            <label htmlFor="email">Correo Electrónico</label>
          </div>
          {errors.email && <div className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.email}</div>}
        </div>

        <div className="input-group">
          <div className="input-wrapper">
            <FiLock className="input-icon" />
            <input
              id="password"
              name="password"
              type={mostrarpassword ? 'text' : 'password'}
              placeholder=" "
              value={password}
              onChange={(e) => handleInputChange(e, setpassword)}
              onBlur={(e) => handleInputChange(e, setpassword)}
              className={errors.password ? 'input-error' : ''}
              required
            />
            <span className="password-toggle-icon" onClick={() => setMostrarpassword(!mostrarpassword)}>
              {mostrarpassword ? <FiEyeOff /> : <FiEye />}
            </span>
            <label htmlFor="password">Contraseña</label>
          </div>
          {errors.password && <div className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.password}</div>}
        </div>

        <button type="submit" className={`btn btn-primary ${cargando ? 'loading' : ''}`} disabled={cargando}>
          <span className="btn-text">Iniciar Sesión</span>
          <div className="btn-loader"></div>
        </button>
        <button type="button" className="btn btn-secondary" onClick={onMostrarRegistro} disabled={cargando}>
          Registrar Aprendiz
        </button>
        <div className="forgot-password-link-container">
          <Link to="#" onClick={onMostrarRecuperarPassword} className="forgot-password-link">¿Olvidaste tu contraseña?</Link>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
