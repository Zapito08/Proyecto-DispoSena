import React, { useState, useEffect } from 'react';
import './inventa.css';

const API_URL = '/pieza';

const Inventa = () => {
  const [form, setForm] = useState({
    tipo: '',
    descripcion: '',
    marca: '',
    model: '',
    serial: '',
    estado: '',
  });
  const [productos, setProductos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Error al cargar productos: ' + res.statusText);
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      alert('Error al cargar productos: ' + error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const limpiarCampos = () => {
    setForm({ tipo: '', descripcion: '', marca: '', model: '', serial: '', estado: '' });
    setEditId(null);
  };

  const handleGuardar = async () => {
    const { tipo, descripcion, marca, model, serial, estado } = form;
    if (!tipo || !descripcion || !marca || !model || !serial || !estado) {
      alert('Todos los campos son obligatorios');
      return;
    }

    try {
      let res, data;

      if (editId) {
        res = await fetch(`${API_URL}/${editId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error al actualizar producto');

        setProductos((prev) =>
          prev.map((p) => (p.idPieza === editId ? { ...p, ...form } : p))
        );
        alert(data.mensaje || 'Producto actualizado correctamente');
      } else {
        res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error al crear producto');

        cargarProductos();
        alert(data.mensaje || 'Producto creado correctamente');
      }
      
      limpiarCampos();
    } catch (err) {
      alert('Error al guardar producto: ' + err.message);
    }
  };

  const handleEditar = (producto) => {
    setForm({ 
      tipo: producto.tipo,
      descripcion: producto.descripcion,
      marca: producto.marca,
      model: producto.model,
      serial: producto.serial,
      estado: producto.estado || '',
    });
    setEditId(producto.idPieza);
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Deseas eliminar este producto?')) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al eliminar producto');

      setProductos((prev) => prev.filter((p) => p.idPieza !== id));
      alert(data.mensaje || 'Producto eliminado correctamente');
    } catch (err) {
      alert('Error al eliminar producto: ' + err.message);
    }
  };

  const productosFiltrados = productos
    .filter((p) => p.descripcion.toLowerCase().includes(busqueda.toLowerCase()))
    .sort((a, b) => a.descripcion.localeCompare(b.descripcion));

  return (
    <div className="inventa-page">
      <div className="inventa-container">
        <h2>Inventario de Productos</h2>

        <div className="formulario">
          <label>Tipo de producto:</label>
          <select name="tipo" value={form.tipo} onChange={handleChange}>
            <option value="">Seleccione</option>
            <option value="Mouse">Mouse</option>
            <option value="PC">PC</option>
            <option value="Cargador">Cargador</option>
            <option value="Otro">Otro</option>
          </select>

          <label>Descripción:</label>
          <input
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            placeholder="Ej: Mouse inalámbrico"
          />

          <label>Marca:</label>
          <input
            name="marca"
            value={form.marca}
            onChange={handleChange}
            placeholder="Ej: Logitech"
          />

          <label>Modelo:</label>
          <input
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="Ej: M185"
          />

          <label>Serial:</label>
          <input
            name="serial"
            value={form.serial}
            onChange={handleChange}
            placeholder="Ej: 123456789"
          />

          <label>Estado:</label> <select name="estado" value={form.estado} onChange={handleChange} > 
            <option value="">Seleccione</option>
             <option value="Disponible">Disponible</option> 
            <option value="En uso">En uso</option> 
            </select>

          <button onClick={handleGuardar}>{editId ? 'Actualizar' : 'Guardar'}</button>
          <button onClick={limpiarCampos}>Limpiar</button>
        </div>

          <input
            type="text"
            className="buscador"
            placeholder="Buscar por descripción..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

        <div className="tabla-scroll">
          <table className="tabla-productos">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Serial</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productosFiltrados.map((producto) => (
                <tr key={producto.idPieza}>
                  <td>{producto.tipo}</td>
                  <td>{producto.descripcion}</td>
                  <td>{producto.marca}</td>
                  <td>{producto.model}</td>
                  <td>{producto.serial}</td>
                  <td>{producto.estado}</td>
                  <td>
                    <button onClick={() => handleEditar(producto)}>Editar</button>
                    <button onClick={() => handleEliminar(producto.idPieza)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {productosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="7">No hay productos</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventa;
