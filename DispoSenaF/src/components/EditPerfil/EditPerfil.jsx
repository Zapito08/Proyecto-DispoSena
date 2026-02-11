import React, { useState, useContext, useEffect } from "react";
import "../style/Perfil/EditPerfil.css";
import { AuthContext } from "../AuthContext/AuthContext"; // Asegúrate que la ruta sea correcta
import logoSena from "../../assets/logoSenaNaranja.png"; // Importamos el logo
import { FiEye, FiEyeOff } from "react-icons/fi";

const EditarPerfil = ({ onClose }) => {
  const { usuario, login } = useContext(AuthContext);
  
  // Estado para los datos del formulario
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    documento: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: "", type: "" }); // Para mensajes de éxito/error
  const [errors, setErrors] = useState({}); // Nuevo estado para errores de validación
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '' }); // Para fortaleza de contraseña
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (usuario) {
      setFormData((prev) => ({
        ...prev,
        nombre: usuario.nombre || "",
        apellido: usuario.apellido || "",
        documento: usuario.documento || "",
        email: usuario.email || "",
      }));
    }
  }, [usuario]);

  // --- Lógica de Validación en Tiempo Real ---

  const validateField = (name, value, currentFormData) => {
    let error = "";
    switch (name) {
      case "nombre":
      case "apellido":
        if (!value.trim()) error = "Este campo es obligatorio.";
        else if (!/^[a-zA-Z\s]+$/.test(value)) error = "Solo se admiten letras y espacios.";
        break;
      case "email":
        if (!value.trim()) error = "El correo es obligatorio.";
        else if (!/\S+@\S+\.\S+/.test(value)) error = "El formato del correo no es válido.";
        break;
      case "password":
        // La contraseña es opcional, pero si se escribe, debe tener un mínimo de caracteres.
        if (value && value.length < 6) error = "La contraseña debe tener al menos 6 caracteres.";
        break;
      case "confirmPassword":
        // Solo hay error si la contraseña principal tiene algo escrito y no coinciden.
        if (currentFormData.password && value !== currentFormData.password) {
          error = "Las contraseñas no coinciden.";
        }
        break;
      default:
        break;
    }
    return error;
  };

  // Función para evaluar la fortaleza de la contraseña
  const checkPasswordStrength = (password) => {
    let score = 0;
    if (!password) {
      setPasswordStrength({ score: 0, label: '' });
      return;
    }
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    let label = '';
    if (score <= 1) label = 'Débil';
    else if (score <= 3) label = 'Media';
    else label = 'Fuerte';
    setPasswordStrength({ score, label });
  };

  // Cambiar valores de inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);

    // Validar el campo actual y actualizar su error
    setErrors(prev => ({ ...prev, [name]: validateField(name, value, newFormData) }));

    // Si se está cambiando la contraseña, re-validar la confirmación
    if (name === 'password') {
      setErrors(prev => ({ ...prev, confirmPassword: validateField('confirmPassword', newFormData.confirmPassword, newFormData) }));
      checkPasswordStrength(value); // Comprobar fortaleza
    }
  };


  
  // Construye el objeto solo con los campos que han cambiado
  const buildChangesObject = () => {
    const cambios = {};
    if (formData.nombre !== usuario.nombre) cambios.nombre = formData.nombre;
    if (formData.apellido !== usuario.apellido) cambios.apellido = formData.apellido;
    if (formData.email !== usuario.email) cambios.correo = formData.email; // El backend puede esperar 'correo'
    if (formData.password) cambios.password = formData.password;
    return cambios;
  };

  // Valida el formulario antes de enviarlo
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key], formData);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);

    if (!isValid) {
      return false;
    }
    return true;
  };

  
  // Guardar cambios
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const cambios = buildChangesObject();

    if (Object.keys(cambios).length === 0) {
      alert("✨ No has realizado ningún cambio para guardar.");
      return;
    }

    setIsSubmitting(true);
    const token = sessionStorage.getItem('token');

    try {
      const response = await fetch(`http://localhost:5000/api/usuarios/perfil/${usuario.documento}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(cambios),
      });

      const data = await response.json();

      if (response.ok) {
        setStatusMessage({ text: "¡Perfil actualizado con éxito!", type: "success" });
        const updatedUser = { ...usuario, ...cambios };
        login(token, updatedUser); // Actualizamos el contexto

        setTimeout(() => {
          onClose();
        }, 3000);
      } else {
        alert(`❌ Error al actualizar: ${data.message || 'Error desconocido'}`);
      }
    } catch (error) {
      console.error('Error de conexión:', error);
      alert('🚨 No se pudo conectar con el servidor.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="perfil-container">
      <div className="perfil-box">
        
        <div className="perfil-header">
          <img src={logoSena} alt="Logo SENA" className="perfil-logo" />
          <h2>Editar Perfil</h2>
        </div>

        {statusMessage.text && (
          <div className={`status-message ${statusMessage.type}`}>
            {statusMessage.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre:</label>
              <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} className={errors.nombre ? 'input-error' : ''} />
              {errors.nombre && <span className="error-message">{errors.nombre}</span>}
            </div>
            <div className="form-group">
              <label>Apellido:</label>
              <input type="text" name="apellido" value={formData.apellido} onChange={handleChange} className={errors.apellido ? 'input-error' : ''} />
              {errors.apellido && <span className="error-message">{errors.apellido}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Documento:</label>
              <input type="text" name="documento" value={formData.documento} readOnly /> 
            </div>
            <div className="form-group">
              <label>Correo electrónico:</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className={errors.email ? 'input-error' : ''} />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Nueva Contraseña:</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password" 
                  placeholder="Dejar en blanco para no cambiar" 
                  value={formData.password} 
                  onChange={handleChange} 
                  className={errors.password ? 'input-error' : ''}
                />
                <span className="password-toggle-icon" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </span>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
              {formData.password && (
                <div className="password-strength-container">
                  <div className={`strength-bar strength-${passwordStrength.score}`}></div>
                  <span className={`strength-label strength-label-${passwordStrength.score}`}>{passwordStrength.label}</span>
                </div>
              )}
            </div>
            <div className="form-group">
              <label>Confirmar Contraseña:</label>
              <div className="password-input-wrapper">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  name="confirmPassword" 
                  placeholder="Repetir la nueva contraseña" 
                  value={formData.confirmPassword} 
                  onChange={handleChange} 
                  className={errors.confirmPassword ? 'input-error' : ''} 
                />
                <span className="password-toggle-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </span>
              </div>
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
          </div>
          
          
          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditarPerfil;