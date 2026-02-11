import React, { useEffect, useState } from 'react';
import api from '../../api';

const AprendicesList = () => {
  const [aprendices, setAprendices] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: '', ficha: '' });

  useEffect(() => {
    api.get('/aprendices').then(res => setAprendices(res.data));
  }, []);

  const handleChange = e => setNuevo({ ...nuevo, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.post('/crearAprendiz', nuevo);
    const res = await api.get('/aprendices');
    setAprendices(res.data);
    setNuevo({ nombre: '', ficha: '' });
  };

  return (
    <section>
      <h2>Aprendices</h2>
      <form onSubmit={handleSubmit}>
        <input name="nombre" value={nuevo.nombre} onChange={handleChange} placeholder="Nombre" required />
        <input name="ficha" value={nuevo.ficha} onChange={handleChange} placeholder="Ficha" required />
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {aprendices.map(a => (
          <li key={a.idAprendiz || a.documento}>{a.nombre} (Ficha: {a.ficha})</li>
        ))}
      </ul>
    </section>
  );
};

export default AprendicesList;