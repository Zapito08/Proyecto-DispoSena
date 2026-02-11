import React, { useEffect, useState } from 'react';
import api from '../api';

const HorariosList = () => {
  const [horarios, setHorarios] = useState([]);

  useEffect(() => {
    api.get('/horarios').then(res => setHorarios(res.data));
  }, []);

  return (
    <section>
      <h2>Horarios</h2>
      <ul>
        {horarios.map(h => (
          <li key={h.idHorario}>
            {h.dia} {h.horaInicio} - {h.horaFin} ({h.ambiente})
          </li>
        ))}
      </ul>
    </section>
  );
};

export default HorariosList;