import React, { useEffect, useState } from 'react';
import api from '../api';

const InstructoresList = () => {
  const [instructores, setInstructores] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: '', especialidad: '' });

  useEffect(() => {
    api.get('/instructores').then(res => setInstructores(res.data));
  }, []);

  const handleChange = e => setNuevo({ ...nuevo, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.post('/crearinstructor', nuevo);
    const res = await api.get('/instructores');
    setInstructores(res.data);
    setNuevo({ nombre: '', especialidad: '' });
  };

  return (
    <section>
      <h2>Instructores</h2>
      <form onSubmit={handleSubmit}>
        <input name="nombre" value={nuevo.nombre} onChange={handleChange} placeholder="Nombre" required />
        <input name="especialidad" value={nuevo.especialidad} onChange={handleChange} placeholder="Especialidad" required />
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {instructores.map(i => (
          <li key={i.idInstructor || i.documento}>{i.nombre} ({i.especialidad})</li>
        ))}
      </ul>
    </section>
  );
};

export default InstructoresList;