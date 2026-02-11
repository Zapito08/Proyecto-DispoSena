import React, { useEffect, useState } from 'react';
import api from '../api';

const FichasList = () => {
  const [fichas, setFichas] = useState([]);
  const [nuevo, setNuevo] = useState({ numero: '', programa: '' });

  useEffect(() => {
    api.get('/fichas').then(res => setFichas(res.data));
  }, []);

  const handleChange = e => setNuevo({ ...nuevo, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.post('/crearficha', nuevo);
    const res = await api.get('/fichas');
    setFichas(res.data);
    setNuevo({ numero: '', programa: '' });
  };

  return (
    <section>
      <h2>Fichas</h2>
      <form onSubmit={handleSubmit}>
        <input name="numero" value={nuevo.numero} onChange={handleChange} placeholder="Número" required />
        <input name="programa" value={nuevo.programa} onChange={handleChange} placeholder="Programa" required />
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {fichas.map(f => (
          <li key={f.idFicha || f.numero}>{f.numero} ({f.programa})</li>
        ))}
      </ul>
    </section>
  );
};

export default FichasList;