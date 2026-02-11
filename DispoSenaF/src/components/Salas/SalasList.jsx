import React, { useEffect, useState } from 'react';
import api from '../api';

const SalasList = () => {
  const [salas, setSalas] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: '', tipo: '' });

  useEffect(() => {
    api.get('/ambientes').then(res => setSalas(res.data));
  }, []);

  const handleChange = e => setNuevo({ ...nuevo, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.post('/crearambiente', nuevo);
    const res = await api.get('/ambientes');
    setSalas(res.data);
    setNuevo({ nombre: '', tipo: '' });
  };

  return (
    <section>
      <h2>Ambientes</h2>
      <form onSubmit={handleSubmit}>
        <input name="nombre" value={nuevo.nombre} onChange={handleChange} placeholder="Nombre" required />
        <input name="tipo" value={nuevo.tipo} onChange={handleChange} placeholder="Tipo" required />
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {salas.map(a => (
          <li key={a.idAmbiente}>{a.nombre} ({a.tipo})</li>
        ))}
      </ul>
    </section>
  );
};

export default SalasList;