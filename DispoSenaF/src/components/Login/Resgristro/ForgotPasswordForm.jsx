import React, { useState } from 'react';
import './ForgotPasswordForm.css';
import { FiMail, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const API_URL = 'http://localhost:5000';

const ForgotPasswordForm = ({ onVolver }) => {
  const [email, setEmail] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: '', tipo: '' });

    if (!email.trim()) {
      setMensaje({ texto: 'Por favor, ingresa tu correo electrónico.', tipo: 'error' });
      return;
    }

    setCargando(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje({ texto: data.message || 'Se ha enviado un enlace de restablecimiento a tu correo electrónico.', tipo: 'success' });
        setTimeout(() => {
          onVolver();
        }, 5000);
      } else {
        setMensaje({ texto: data.error || 'No se pudo procesar la solicitud. Verifica tu correo.', tipo: 'error' });
      }
    } catch (error) {
      console.error('Error al solicitar restablecimiento de contraseña:', error);
      setMensaje({ texto: 'Error de conexión con el servidor. Inténtalo más tarde.', tipo: 'error' });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="forgot-password-card">
      <h2 className="forgot-password-title">¿Olvidaste tu Contraseña?</h2>
      <p className="forgot-password-subtitle">Ingresa tu correo electrónico y te enviaremos un enlace para restablecerla.</p>
      <form onSubmit={handleSubmit} className="forgot-password-form">
        {mensaje.texto && (
          <div className={`form-message ${mensaje.tipo}`}>
            {mensaje.tipo === 'error' ? <FiAlertCircle className="message-icon" /> : <FiCheckCircle className="message-icon" />}
            {mensaje.texto}
          </div>
        )}
        <div className="input-group">
          <FiMail className="input-icon" />
          <input type="email" placeholder=" " value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Correo Electrónico</label>
        </div>
        <button type="submit" className={`btn btn-primary ${cargando ? 'loading' : ''}`} disabled={cargando}>
          <span className="btn-text">Enviar Enlace</span>
          <div className="btn-loader"></div>
        </button>
        <button type="button" className="btn btn-secondary" onClick={onVolver} disabled={cargando}>
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default ForgotPasswordForm;