import {
  getListPiezaRepository,
  storePiezaRepository,
  showPiezaRepository,
  updatePiezaRepository,
  deletePiezaRepository 
} from "../../src/repositories/pieza.repository.js"; // Importación de repositorios de pieza


/**
 * Servicio para obtener piezas con filtros, orden y paginación usando el repositorio.
// ---------------------------------------------------------------------

/**
 * Servicio para obtener lista simple de piezas.
 */
export const getListPiezaService = async (query, sortBy = "idPieza", order = "ASC") => {
  return await getListPiezaRepository(sortBy, order);
};

// ---------------------------------------------------------------------

/**
 * Servicio para crear una nueva pieza.
 * 'data' contiene los campos: tipo, descripcion, marca, model, serial, estado, qrPieza, color.
 */
export const storePiezaService = async (data) => {
  return await storePiezaRepository(data);
};

// ---------------------------------------------------------------------

/**
 * Servicio para mostrar una pieza por idPieza.
 */
export const showPiezaService = async (id) => {
  return await showPiezaRepository(id);
};

// ---------------------------------------------------------------------

/**
 * Servicio para actualizar una pieza.
 */
export const updatePiezaService = async (id, data) => {
  const pieza = await showPiezaRepository(id);
  if (!pieza) {
    const error = new Error("Pieza no encontrada");
    error.code = "NOT_FOUND";
    throw error;
  }
  return await updatePiezaRepository(id, data);
};

// ---------------------------------------------------------------------

/**
 * Servicio para eliminar una pieza por idPieza.
 */
export const deletePiezaService = async (id) => {
  const pieza = await showPiezaRepository(id);
  if (!pieza) {
    const error = new Error("Pieza no encontrada");
    error.code = "NOT_FOUND";
    throw error;
  }
  return await deletePiezaRepository(id);
};