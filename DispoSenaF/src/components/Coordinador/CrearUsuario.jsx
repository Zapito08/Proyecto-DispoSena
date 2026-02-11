import React, { useState } from "react";
import "../style/Coordinador/CrearUsuario.css";

function CrearUsuario() {
  const [formData, setFormData] = useState({
    t1: "",
    t2: "",
    t3: "",
    t4: "",
    t5: "",
    t6: "",
    t7: ""
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4545/coordinador/funcionario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Error al crear el usuario");

      setMensaje("✅ Usuario creado con éxito");
      setFormData({
        t1: "",
        t2: "",
        t3: "",
        t4: "",
        t5: "",
        t6: "",
        t7: ""
      });
    } catch (error) {
      setMensaje("❌ Error: " + error.message);
    }
  };

  return (
    <div className="coordinador-view-container">
      <h2>Registro de Funcionario</h2>
      <p>Completa los siguientes campos para crear un nuevo usuario en el sistema.</p>

      <form onSubmit={handleSubmit} className="coordinador-form">
        <div className="form-group">
          <select id="t1" value={formData.t1} onChange={handleChange} required>
            <option value="" disabled></option>
            <option value="CC">Cédula de Ciudadanía</option>
            <option value="TI">Tarjeta de Identidad</option>
            <option value="CE">Cédula de Extranjería</option>
            <option value="PAS">Pasaporte</option>
          </select>
          <label htmlFor="t1">Tipo de Documento</label>
        </div>

        <div className="form-group">
          <input
            id="t2"
            value={formData.t2}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <label htmlFor="t2">Número de Documento</label>
        </div>

        <div className="form-group">
          <input
            id="t3"
            value={formData.t3}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <label htmlFor="t3">Nombre Completo</label>
        </div>

        <div className="form-group">
          <input
            id="t4"
            value={formData.t4}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <label htmlFor="t4">Teléfono</label>
        </div>

        <div className="form-group">
          <input
            id="t5"
            type="email"
            value={formData.t5}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <label htmlFor="t5">Correo Personal</label>
        </div>

        <div className="form-group">
          <select id="t6" value={formData.t6} onChange={handleChange} required>
            <option value="" disabled></option>
            <option value="admin">Administrador</option>
            <option value="coordinador">Coordinador</option>
            <option value="mesaayuda">Mesa de Ayuda</option>
            <option value="instructor">Instructor</option>
            <option value="vigilante">Vigilante</option>
          </select>
          <label htmlFor="t6">Rol</label>
        </div>

        <div className="form-group">
          <input
            id="t7"
            type="password"
            value={formData.t7}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <label htmlFor="t7">Contraseña</label>
        </div>

        <button type="submit">Registrar</button>

        {mensaje && (
          <div className={`form-message ${mensaje.startsWith("✅") ? "success" : "error"}`}>
            {mensaje}
          </div>
        )}
      </form>
    </div>
  );
}

export default CrearUsuario;
