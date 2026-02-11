import React, { useState } from 'react';
import './AdminCrearUsuarios.css';

const AdminCrearUsuarios = () => {
  const [rol, setRol] = useState('');
  const [tipoDocumento, setTipoDocumento] = useState('');
  const [numeroDocumento, setNumeroDocumento] = useState('');
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setcontrasena] = useState('');

  const manejarRegistro = async (e) => {
    e.preventDefault();

    try {
      let url = "";

      // 📌 Escoger ruta según el rol
      switch (rol) {
        case "mesadeayuda":
          url = "http://localhost:4545/coordinador/funcionario";
          break;
        case "instructor":
          url = "http://localhost:4545/coordinador/instructores";
          break;
        case "administrador":
          url = "http://localhost:4545/coordinador/admin";
          break;
        case "vigilante":
          url = "http://localhost:4545/coordinador/vigilantes";
          break;
        default:
          alert("Debes seleccionar un rol válido");
          return;
      }

      // 📌 Payload mapeado a lo que espera el backend
      const nuevoUsuario = {
        t1: tipoDocumento,
        t2: numeroDocumento,
        t3: nombre,
        t4: telefono,
        t5: correo,
        t6, rol,
        t7: contrasena,
      };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoUsuario),
      });

      if (!response.ok) {
        throw new Error("Error al registrar el usuario");
      }

      const result = await response.json();
      alert(`✅ Usuario creado: ${result.mensaje || result.nombre}`);

      // Reiniciar formulario
      setRol('');
      setTipoDocumento('');
      setNumeroDocumento('');
      setNombre('');
      setTelefono('');
      setCorreo('');
      setcontrasena('');
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Hubo un problema al registrar el usuario");
    }
  };

  return (
    <div className="admin-crear-usuarios-container">
      <form className="admin-form" onSubmit={manejarRegistro}>
        <h2>Crear Usuario</h2>

        <select value={rol} onChange={(e) => setRol(e.target.value)} required>
          <option value="">Seleccionar rol</option>
          <option value="vigilante">Vigilante</option>
          <option value="mesadeayuda">Mesa de Ayuda</option>
          <option value="instructor">Instructor</option>
          <option value="administrador">Administrador Educativo</option>
        </select>

        <select value={tipoDocumento} onChange={(e) => setTipoDocumento(e.target.value)} required>
          <option value="">Tipo de Documento</option>
          <option value="cedula">Cédula</option>
          <option value="tarjetaIdentidad">Tarjeta de Identidad</option>
          <option value="pasaporte">Pasaporte</option>
          <option value="cedulaExtranjera">Cédula Extranjera</option>
        </select>

        <input
          type="text"
          placeholder="Número de Documento"
          value={numeroDocumento}
          onChange={(e) => setNumeroDocumento(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nombre Completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Correo Electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setcontrasena(e.target.value)}
          required
        />

        <button type="submit">Registrar Usuario</button>
      </form>
    </div>
  );
};

export default AdminCrearUsuarios;
