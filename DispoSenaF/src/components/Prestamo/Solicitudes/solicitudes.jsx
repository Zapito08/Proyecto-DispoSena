import { useState } from "react"

export default function Solicitudes() {
  const [solicitudes, setSolicitudes] = useState([
    { id: 1, titulo: "Problema con el login", estado: "Abierta" },
    { id: 2, titulo: "Error en la carga de productos", estado: "En Proceso" },
    { id: 3, titulo: "Solicitud de cambio de contraseña", estado: "Cerrada" },
  ])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Mis Solicitudes</h1>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left text-gray-700">
              <th className="p-3">ID</th>
              <th className="p-3">Título</th>
              <th className="p-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.map((s) => (
              <tr key={s.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{s.id}</td>
                <td className="p-3">{s.titulo}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      s.estado === "Abierta"
                        ? "bg-green-100 text-green-700"
                        : s.estado === "En Proceso"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {s.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
