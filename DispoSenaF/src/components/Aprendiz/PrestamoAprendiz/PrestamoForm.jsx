
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../AuthContext/AuthContext';
import './PrestamoForm.css';

const Modal = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {title && <h3 className="modal-title">{title}</h3>}
        {children}
      </div>
    </div>
  );
};

const SuccessModalContent = () => (
  <div className="text-center">
    <div className="modal-icon-success">✅</div>
    <h3 className="modal-title">¡Préstamo Registrado!</h3>
    <p className="modal-text">El préstamo ha sido registrado exitosamente.</p>
  </div>
);

const ErrorModalContent = ({ errors, onClose }) => (
  <>
    <h3 className="modal-title">Errores en el formulario</h3>
    <div className="error-list">
      {errors.map((error, i) => <p key={i} className="error-item">❌ {error}</p>)}
    </div>
    <div className="modal-buttons">
      <button className="modal-button modal-button-cancel" onClick={onClose}>Entendido</button>
    </div>
  </>
);


const PrestamoForm = () => {
  const { usuario } = React.useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    idPieza: '',
    fecha: '',
    nombreapellido: '',
    cedula: '',
    email: '',
    ticPrestador: '',
  });

  const [piezasDisponibles, setPiezasDisponibles] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: '', // 'confirm', 'success', 'error'
    content: null
  });
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, fecha: today }));

    // 🎯 CORRECCIÓN: Usar URL absoluta del backend y validar respuesta
    fetch('http://localhost:5000/api/pieza/disponibles')
      .then(async (res) => {
        if (!res.ok) throw new Error(`Error ${res.status}: No se pudieron cargar las piezas.`);
        return res.json();
      })
      .then(data => {
        setPiezasDisponibles(data || []);
      })
      .catch(err => {
        console.error('Error al cargar piezas:', err.message);
        setModalState({
          isOpen: true,
          type: 'error',
          content: ['No se pudieron obtener las piezas disponibles. Verifique la conexión con el servidor.']
        });
      });

    // Autocompletar campos si el usuario está logueado
    if (usuario) {
      setFormData(prev => ({
        ...prev,
        // 🎯 CORRECCIÓN: Unir nombre y apellido para el nombre completo.
        nombreapellido: `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim(),
        cedula: usuario.documento || '', // Se usa 'documento' que viene del token
        email: usuario.email || ''
      }));
    }
  }, [usuario]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cedula' && value && !/^\d*$/.test(value)) return;
    if (name === 'nombreapellido' && value && !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/.test(value)) return;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fecha) newErrors.fecha = 'La fecha es requerida.';
    if (!formData.nombreapellido.trim()) newErrors.nombreapellido = 'El nombre y apellido son requeridos.';
    if (!formData.cedula || formData.cedula.length < 6) newErrors.cedula = 'La cédula debe tener al menos 6 dígitos.';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'El correo electrónico no es válido.';
    if (!formData.idPieza) newErrors.idPieza = 'Debe seleccionar una pieza disponible.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setModalState({ isOpen: true, type: 'confirm' });
  };

  const confirmarRegistro = () => {
    setModalState({ isOpen: false, type: '' });
    realizarRegistro();
  };

  const realizarRegistro = async () => {
    setIsSubmitting(true);

    try {
      // 🎯 CORRECCIÓN: Usar URL absoluta del backend
      const response = await fetch('http://localhost:5000/api/prestamo/prestamo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idPieza: formData.idPieza,
          fechaPrestamo: formData.fecha,
          DocPrestador: formData.cedula,
          nombrePrestador: formData.nombreapellido,
          emailPrestador: formData.email,
          ticPrestador: formData.ticPrestador || null,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setModalState({
          isOpen: true,
          type: 'error',
          content: [errorData.mensaje || 'Error desconocido al registrar el préstamo.']
        });
        return;
      }

      setModalState({ isOpen: true, type: 'success' });
      setTimeout(() => {
        limpiarFormulario();
        setModalState({ isOpen: false, type: '' });
      }, 5000);

    } catch (error) {
      setModalState({
        isOpen: true,
        type: 'error',
        content: ['Error en la comunicación con el servidor.']
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const limpiarFormulario = () => {
    const today = new Date().toISOString().split('T')[0];
    setFormData({
      idPieza: '',
      fecha: today,
      nombreapellido: '',
      cedula: '',
      email: '',
      ticPrestador: '',
    });
    setMensaje('');
    setErrors({});
  };

  const closeModal = () => setModalState({ isOpen: false, type: '', content: null });

  const renderModalContent = () => {
    switch (modalState.type) {
      case 'success':
        return <SuccessModalContent />;
      case 'error':
        return <ErrorModalContent errors={modalState.content} onClose={closeModal} />;
      case 'confirm':
        return (
          <>
            <p className="modal-text">¿Está seguro de registrar este préstamo? Esta acción no se puede deshacer.</p>
            <div className="modal-details">
              <p><strong>ID de la pieza:</strong> {formData.idPieza}</p>
              <p><strong>Fecha:</strong> {formData.fecha}</p>
              <p><strong>Nombre del prestador:</strong> {formData.nombreapellido}</p>
              <p><strong>Cédula:</strong> {formData.cedula}</p>
              <p><strong>Correo Electrónico:</strong> {formData.email}</p>
            </div>
            <div className="modal-buttons">
              <button className="modal-button modal-button-cancel" onClick={closeModal}>Cancelar</button>
              <button className="modal-button modal-button-confirm" onClick={confirmarRegistro}>Sí, Registrar</button>
            </div>
          </>
        );
      default:
        return null;
    }
  }

  return (
    <div className="prestamo-container">
      <Modal isOpen={modalState.isOpen} onClose={closeModal} title={modalState.type === 'confirm' ? 'Confirmar Préstamo' : ''}>
        {renderModalContent()}
      </Modal>

      <div className="prestamo-card">
        <h2 className="form-title">Registro de Préstamo de Equipos</h2> {/* Título del formulario */}
        <p className="form-subtitle">Completa los datos para solicitar un equipo.</p> {/* Subtítulo opcional */}
        
        <form className="prestamo-form" onSubmit={handleSubmit} noValidate>          <div className="form-group">
            <label>ID de la pieza *</label>
            <select
              name="idPieza"
              value={formData.idPieza}
              onChange={handleInputChange}
              disabled={piezasDisponibles.length === 0}
              className={errors.idPieza ? 'input-error' : ''}
              required
            >
              <option value="">-- Seleccione una pieza disponible --</option>
              {piezasDisponibles.map((pieza) => (
                <option key={pieza.idPieza} value={pieza.idPieza}>
                  {pieza.idPieza} - {pieza.descripcion} ({pieza.marca} - {pieza.model})
                </option>
              ))}
            </select>
            {errors.idPieza && <p className="error-message">❌ {errors.idPieza}</p>}
          </div>

          <div className="form-group">
            <label>Fecha del préstamo *</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleInputChange}
              className={errors.fecha ? 'input-error' : ''}
              required
            />
            {errors.fecha && <p className="error-message">❌ {errors.fecha}</p>}
          </div>

          <div className="form-group">
            <label>Nombre del aprendiz *</label>
            <input
              type="text"
              name="nombreapellido"
              value={formData.nombreapellido}
              onChange={handleInputChange}
              placeholder="Ingrese nombre completo"
              readOnly // Campo de solo lectura
              className={errors.nombreapellido ? 'input-error' : ''}
              required
            />
            {errors.nombreapellido && <p className="error-message">❌ {errors.nombreapellido}</p>}
          </div>

          <div className="form-group">
            <label>Cédula del aprendiz *</label>
            <input
              type="text"
              name="cedula"
              value={formData.cedula}
              onChange={handleInputChange}
              placeholder="Número de identificación"
              maxLength="10"
              readOnly // Campo de solo lectura
              className={errors.cedula ? 'input-error' : ''}
              required
            />
            {errors.cedula && <p className="error-message">❌ {errors.cedula}</p>}
          </div>

          <div className="form-group">
            <label>Correo Electrónico *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Correo electrónico del aprendiz"
              readOnly // Campo de solo lectura
              className={errors.email ? 'input-error' : ''}
              required
            />
            {errors.email && <p className="error-message">❌ {errors.email}</p>}
          </div>

          <div className="form-group">
            <label>Ticket Prestador (Opcional)</label>
            <input
              type="text"
              name="ticPrestador"
              value={formData.ticPrestador}
              onChange={handleInputChange}
              placeholder="Ticket prestador (opcional)"
            />
          </div>

          <div className="button-group">
            <button
              type="submit"
              
              disabled={isSubmitting || piezasDisponibles.length === 0 || Object.values(errors).some(e => e)}
              className={`submit-btn ${isSubmitting ? 'disabled' : ''}`}
            >
              {isSubmitting ? '⏳ Registrando...' : '💾 Registrar Préstamo'}
            </button>

          </div>

          {mensaje && mensaje.includes('❌') && (
            <div className="prestamo-message error">
              {mensaje}
            </div>
          )}

        </form>
      </div>
    </div>
  );
};

export default PrestamoForm;
