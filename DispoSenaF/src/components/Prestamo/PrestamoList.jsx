import React, { useEffect, useState } from 'react';
import api from '../api';

const PrestamosList = () => {
  const [prestamos, setPrestamos] = useState([]);

  useEffect(() => {
    api.get('/prestamos').then(res => setPrestamos(res.data));
  }, []);

  return (
    <section>
      <h2>Préstamos</h2>
      <ul>
        {prestamos.map(p => (
          <li key={p.idPrestamo}>
            {p.fecha} - {p.sala} - {p.usuario}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PrestamosList;