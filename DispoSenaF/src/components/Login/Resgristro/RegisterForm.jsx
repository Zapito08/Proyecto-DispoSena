import React, { useState, useEffect } from 'react';
import './RegisterForm.css';
import { FiUser, FiLock, FiMail, FiList, FiEye, FiEyeOff, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const RegisterForm = ({ onVolver }) => {
  const [formData, setFormData] = useState({
    tipoDoc: '',
    documento: '',
    nombre: '', // 🎯 CORRECCIÓN: Separado en nombre
    apellido: '', // 🎯 CORRECCIÓN: y apellido
    correo: '',
    contrasena: '',
    confirmarLlave: '',
  });
  const [mostrarLlave, setMostrarLlave] = useState(false);
  const [mostrarConfirmarLlave, setMostrarConfirmarLlave] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const [errors, setErrors] = useState({});
  const [progress, setProgress] = useState(0);
  const [registroFallido, setRegistroFallido] = useState(false);
  const [registroCompleto, setRegistroCompleto] = useState(false);
  const [passwordStrength] = useState({ score: 0, label: '' });

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'tipoDoc':
        if (!value) error = 'Selecciona un tipo de documento.';
        break;
      case 'documento':
        if (!value.trim()) error = 'El documento es obligatorio.';
        else if (!/^\d+$/.test(value)) error = 'Solo debe contener números.';
        // 🎯 CORRECCIÓN: Ajustado a la validación del backend (5-20 caracteres)
        else if (value.length < 5 || value.length > 20) error = 'Debe tener entre 5 y 20 caracteres.';
        break;
      case 'nombre':
        if (!value.trim()) error = 'El nombre es obligatorio.';
        else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) error = 'Solo puede contener letras y espacios.';
        else if (value.length > 50) error = 'Máximo 50 caracteres.';
        break;
      case 'apellido':
        if (!value.trim()) error = 'El apellido es obligatorio.';
        else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) error = 'Solo puede contener letras y espacios.';
        else if (value.length > 50) error = 'Máximo 50 caracteres.';
        break;
      case 'correo':
        if (!value.trim()) error = 'El correo es obligatorio.';
        else if (!/\S+@\S+\.\S+/.test(value)) error = 'El formato del correo no es válido.';
        break;
      case 'contrasena':
        if (!value.trim()) error = 'La contraseña es obligatoria.';
        // 🎯 CORRECCIÓN: Ajustado a la validación del backend
        else if (value.length < 8) error = 'Debe tener al menos 8 caracteres.';
        else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/.test(value)) error = 'Debe contener mayúscula, minúscula, número y un símbolo.';
        break;
      case 'confirmarLlave':
        if (!value.trim()) error = 'Debes confirmar la contraseña.';
        else if (value !== formData.contrasena) error = 'Las contraseñas no coinciden.';
        break;
      default:
        break;
    }
    return error;
  };

  const checkPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    let label = '';
    if (password.length > 0) {
      if (score <= 1) label = 'Débil';
      else if (score <= 3) label = 'Media';
      else label = 'Fuerte';
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'contrasena') {
      checkPasswordStrength(value);
      setErrors(prev => ({ ...prev, confirmarLlave: validateField('confirmarLlave', formData.confirmarLlave) }));
    }
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  useEffect(() => {
    const totalFields = Object.keys(formData).length;
    let validFields = 0;
    for (const field in formData) {
      if (formData[field] && !validateField(field, formData[field])) {
        validFields++;
      }
    }
    const newProgress = (validFields / totalFields) * 100;
    setProgress(newProgress);
  }, [formData]);

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
    for (const field in formData) {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    }
    setErrors(newErrors);
    return isValid;
  };

  const manejarRegistro = async (e) => {
    e.preventDefault();
    setMensaje({ texto: '', tipo: '' });
    setCargando(true);

    if (!validateForm()) {
      setCargando(false);
      return;
    }

    try {
      const apiData = {
        tipo_documento: formData.tipoDoc,
        documento: formData.documento,
        nombre: formData.nombre, // Revertido: El backend espera plural (según LoginForm)
        apellido: formData.apellido, // Revertido: El backend espera plural
        correo: formData.correo, // Ajuste: El log de error muestra que el backend espera 'correo'
        contrasena: formData.contrasena, // Ajuste: El log de error muestra que el backend espera 'contrasena'
        confirmar_contrasena: formData.confirmarLlave
      };

      // 🎯 CORRECCIÓN: Usar la URL ABSOLUTA del backend (http://localhost:5000)
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiData),
      });
      
      // Lectura robusta de la respuesta
      const responseText = await response.text();
      let data;

      try {
        data = JSON.parse(responseText);
      } catch (jsonError) {
        // Si no es JSON, es un error de infraestructura (proxy/servidor caído)
        throw new Error(`Error de conexión/servidor: El servidor respondió con un texto inesperado. Detalle: ${responseText.substring(0, 100)}...`);
      }

      if (!response.ok) {
        console.log("Detalle del error del servidor:", JSON.stringify(data, null, 2)); // Log detallado para ver el objeto real

        let errorMessage = data?.message || `Error ${response.status}: No se pudo procesar la solicitud.`;

        if (data?.error?.details && Array.isArray(data.error.details)) {
          const details = data.error.details.map(e => e.detail || e.message || JSON.stringify(e));
          errorMessage = [...new Set(details)].join('. '); // Eliminar mensajes duplicados
        } else if (Array.isArray(data?.errors)) {
          errorMessage = data.errors.map(e => e.msg || e.message || JSON.stringify(e)).join('. ');
        } else if (data?.errors && typeof data.errors === 'object') {
          errorMessage = Object.values(data.errors).join('. ');
        } else if (data?.error) {
           errorMessage = typeof data.error === 'string' ? data.error : (data.error.message || JSON.stringify(data.error));
        }
        
        throw new Error(errorMessage);
      }

      setMensaje({ texto: data.message || 'Registro exitoso.', tipo: 'success' });
      setRegistroCompleto(true);
      setTimeout(() => {
        onVolver();
      }, 2500);

    } catch (error) {
      console.error("Error al registrar:", error.message);
      setMensaje({ texto: error.message, tipo: 'error' });
      setRegistroFallido(true);
    } finally {
      setCargando(false);
    }
  };

  if (registroCompleto) {
    return (
      <div className="registro-exitoso-container">
        <div className="success-animation">
          <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
            <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
          </svg>
        </div>
        <h2 className="registro-exitoso-title">¡Registro Exitoso!</h2>
        <p className="registro-exitoso-subtitle">Tu cuenta ha sido creada.</p>
      </div>
    );
  }

  if (registroFallido) {
    return (
      <div className="registro-fallido-container">
        <div className="error-animation">
          <svg className="error-cross" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="error-cross__circle" cx="26" cy="26" r="25" fill="none"/>
            <path className="error-cross__path error-cross__path--left" fill="none" d="M16,16 l20,20" />
            <path className="error-cross__path error-cross__path--right" fill="none" d="M16,36 l20,-20" />
          </svg>
        </div>
        <h2 className="registro-fallido-title">¡Error en el Registro!</h2>
        <p className="registro-fallido-subtitle">{mensaje.texto}</p>
        <button 
          type="button" 
          className="btn btn-secondary" 
          onClick={() => {
            setRegistroFallido(false);
            setMensaje({ texto: '', tipo: '' });
          }}
        >
          Intentar de Nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="register-card">
      <h2 className="register-title">Crear Cuenta</h2>
      <p className="register-subtitle">Regístrate para acceder a la plataforma</p>

      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <form onSubmit={manejarRegistro} className="register-form">
        {mensaje.texto && (
          <div className={`form-message ${mensaje.tipo}`}>
            {mensaje.tipo === 'error' && <FiAlertCircle className="message-icon" />}
            {mensaje.tipo === 'success' && <FiCheckCircle className="message-icon" />}
            {mensaje.texto}
          </div>
        )}

        <div className="form-row">
          <div className="input-group">
            <div className="input-wrapper">
              <FiList className="input-icon" />
              <select
                id="tipoDoc"
                name="tipoDoc"
                value={formData.tipoDoc}
                onChange={handleInputChange}
                onBlur={() => setErrors(prev => ({ ...prev, tipoDoc: validateField('tipoDoc', formData.tipoDoc) }))}
                required
                className={`${formData.tipoDoc ? 'has-value' : ''} ${errors.tipoDoc ? 'input-error' : ''}`}
                aria-describedby="tipoDoc-error"
              >
                <option value="" disabled>Tipo de Documento</option>
                <option value="CC">Cédula de Ciudadanía</option>
                <option value="TI">Tarjeta de Identidad</option>
                <option value="CE">Cédula de Extranjería</option>
                <option value="PAS">Pasaporte</option>
              </select>
              <label htmlFor="tipoDoc">Tipo de Documento</label>
            </div>
            {errors.tipoDoc && <div id="tipoDoc-error" className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.tipoDoc}</div>}
          </div>

          <div className="input-group">
            <div className="input-wrapper">
              <FiUser className="input-icon" />
              <input
                type="text"
                name="documento"
                placeholder=" "
                value={formData.documento}
                onChange={handleInputChange}
                onBlur={() => setErrors(prev => ({ ...prev, documento: validateField('documento', formData.documento) }))}
                className={errors.documento ? 'input-error' : ''}
                required
                aria-describedby="documento-error"
              />
              <label htmlFor="documento">Número de Documento</label>
            </div>
            {errors.documento && <div id="documento-error" className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.documento}</div>}
          </div>
        </div>

        {/* 🎯 CORRECCIÓN: Campos separados para nombre y apellido */}
        <div className="form-row">
          <div className="input-group">
            <div className="input-wrapper">
              <FiUser className="input-icon" />
              <input
                type="text"
                name="nombre"
                placeholder=" "
                value={formData.nombre}
                onChange={handleInputChange}
                onBlur={() => setErrors(prev => ({ ...prev, nombre: validateField('nombre', formData.nombre) }))}
                className={errors.nombre ? 'input-error' : ''}
                required
                aria-describedby="nombre-error"
              />
              <label htmlFor="nombre">nombre</label>
            </div>
            {errors.nombre && <div id="nombre-error" className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.nombre}</div>}
          </div>
          <div className="input-group">
            <div className="input-wrapper">
              <FiUser className="input-icon" />
              <input
                type="text"
                name="apellido"
                placeholder=" "
                value={formData.apellido}
                onChange={handleInputChange}
                onBlur={() => setErrors(prev => ({ ...prev, apellido: validateField('apellido', formData.apellido) }))}
                className={errors.apellido ? 'input-error' : ''}
                required
                aria-describedby="apellido-error"
              />
              <label htmlFor="apellido">apellido</label>
            </div>
            {errors.apellido && <div id="apellido-error" className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.apellido}</div>}
          </div>
        </div>

        <div className="input-group">
          <div className="input-wrapper">
            <FiMail className="input-icon" />
            <input
              type="email"
              name="correo"
              placeholder=" "
              value={formData.correo}
              onChange={handleInputChange}
              onBlur={() => setErrors(prev => ({ ...prev, correo: validateField('correo', formData.correo) }))}
              className={errors.correo ? 'input-error' : ''}
              required
              aria-describedby="correo-error"
            />
            <label htmlFor="correo">Correo Personal</label>
          </div>
          {errors.correo && <div id="correo-error" className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.correo}</div>}
        </div>

        <div className="form-row">
          <div className="input-group">
            <div className="input-wrapper">
              <FiLock className="input-icon" />
              <input
                type={mostrarLlave ? 'text' : 'password'}
                name="contrasena"
                placeholder=" "
                value={formData.contrasena}
                onChange={handleInputChange}
                onBlur={() => setErrors(prev => ({ ...prev, contrasena: validateField('contrasena', formData.contrasena) }))}
                className={errors.contrasena ? 'input-error' : ''}
                required
                aria-describedby="contrasena-error"
              />
              <span className="password-toggle-icon" onClick={() => setMostrarLlave(!mostrarLlave)}>
                {mostrarLlave ? <FiEyeOff /> : <FiEye />}
              </span>
              <label htmlFor="contrasena">Contraseña</label>
            </div>
            {formData.contrasena && (
              <div className="password-strength-container">
                <div className={`strength-bar strength-${passwordStrength.score}`}></div>
                <span className={`strength-label strength-label-${passwordStrength.score}`}>{passwordStrength.label}</span>
              </div>
            )}
            {errors.contrasena && <div id="contrasena-error" className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.contrasena}</div>}
          </div>

          <div className="input-group">
            <div className="input-wrapper">
              <FiLock className="input-icon" />
              <input
                type={mostrarConfirmarLlave ? 'text' : 'password'}
                name="confirmarLlave"
                placeholder=" "
                value={formData.confirmarLlave}
                onChange={handleInputChange}
                onBlur={() => setErrors(prev => ({ ...prev, confirmarLlave: validateField('confirmarLlave', formData.confirmarLlave) }))}
                className={errors.confirmarLlave ? 'input-error' : ''}
                required
                aria-describedby="confirmarLlave-error"
              />
              <span className="password-toggle-icon" onClick={() => setMostrarConfirmarLlave(!mostrarConfirmarLlave)}>
                {mostrarConfirmarLlave ? <FiEyeOff /> : <FiEye />}
              </span>
              <label htmlFor="confirmarLlave">Repetir contraseña</label>
            </div>
            {errors.confirmarLlave && <div id="confirmarLlave-error" className="input-error-message"><FiAlertCircle className="error-icon" /> {errors.confirmarLlave}</div>}
          </div>
        </div>

        <button type="submit" className={`btn btn-primary ${cargando ? 'loading' : ''}`} disabled={cargando}>
          <span className="btn-text">Registrarse</span>
          <div className="btn-loader"></div>
        </button>
        <button type="button" className="btn btn-secondary" onClick={onVolver} disabled={cargando}>
          Volver al Login
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
