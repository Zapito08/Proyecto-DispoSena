import React, { useEffect, useState } from 'react';
import api from '../api';

const FuncionariosList = () => {
  const [funcionarios, setFuncionarios] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: '', rol: '' });

  useEffect(() => {
    api.get('/funcionarios').then(res => setFuncionarios(res.data));
  }, []);

  const handleChange = e => setNuevo({ ...nuevo, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.post('/crearfuncionario', nuevo);
    const res = await api.get('/funcionarios');
    setFuncionarios(res.data);
    setNuevo({ nombre: '', rol: '' });
  };

  return (
    <section>
      <h2>Funcionarios</h2>
      <form onSubmit={handleSubmit}>
        <input name="nombre" value={nuevo.nombre} onChange={handleChange} placeholder="Nombre" required />
        <input name="rol" value={nuevo.rol} onChange={handleChange} placeholder="Rol" required />
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {funcionarios.map(f => (
          <li key={f.idFuncionario || f.documento}>{f.nombre} ({f.rol})</li>
        ))}
      </ul>
    </section>
  );
};

export default FuncionariosList;