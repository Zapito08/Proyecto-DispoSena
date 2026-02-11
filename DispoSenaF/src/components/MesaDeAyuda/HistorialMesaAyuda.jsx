import React, { useEffect, useState } from "react";
import axios from "axios";
import "../style/MesaAyuda/HistorialMesaAyuda.css";

const Historial = ({ token }) => {
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerHistorial = async () => {
      try {
        const res = await axios.get("http://localhost:4545/prestamo/prestamo", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRegistros(res.data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar historial");
      } finally {
        setCargando(false);
      }
    };

    obtenerHistorial();
  }, [token]);

  if (cargando) return <p className="texto-info">⏳ Cargando historial...</p>;
  if (error) return <p className="texto-error">{error}</p>;

  return (
    <div className="historial-container">
      <h2>📜 Historial de Peticiones</h2>
      <table className="historial-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Pieza</th>
            <th>Prestador</th>
            <th>Fecha</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {registros.length === 0 ? (
            <tr>
              <td colSpan="5" className="texto-info">
                No hay registros.
              </td>
            </tr>
          ) : (
            registros.map((r) => (
              <tr key={r.idPrestamoEquipo}>
                <td>{r.idPrestamoEquipo}</td>
                <td>{r.idPieza}</td>
                <td>
                  {r.nombrePrestador} ({r.DocPrestador})
                </td>
                <td>{new Date(r.fechaPrestamo).toLocaleDateString()}</td>
                <td
                  className={`estado ${
                    r.estado === "Pendiente"
                      ? "pendiente"
                      : r.estado === "Aprobado"
                      ? "aprobado"
                      : "rechazado"
                  }`}
                >
                  {r.estado}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Historial;
