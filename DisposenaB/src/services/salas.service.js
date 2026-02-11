import {
  getListSalasRepository,
  storeSalasRepository,
  showSalasRepository,
  updateSalasRepository,
  deleteSalasRepository 
} from "../../src/repositories/salas.repository.js"; // Importación de repositorios de salas


/**
 * Servicio para obtener salas con filtros, orden y paginación usando el repositorio.
 */
// ---------------------------------------------------------------------

/**
 * Servicio para obtener lista simple de salas.
 */
export const getListSalasService = async (query, sortBy = "idSala", order = "ASC") => {
  // El parámetro 'query' se incluye aunque no se use inmediatamente, para compatibilidad con el controlador
  return await getListSalasRepository(sortBy, order);
};

// ---------------------------------------------------------------------

/**
 * Servicio para crear una nueva sala.
 * 'data' contiene los campos: nombreala, descripcion, estado.
 */
export const storeSalasService = async (data) => {
  return await storeSalasRepository(data);
};

// ---------------------------------------------------------------------

/**
 * Servicio para mostrar una sala por idSala.
 */
export const showSalasService = async (id) => {
  return await showSalasRepository(id);
};

// ---------------------------------------------------------------------

/**
 * Servicio para actualizar una sala.
 */
export const updateSalasService = async (id, data) => {
  const sala = await showSalasRepository(id);
  if (!sala) {
    const error = new Error("Sala no encontrada");
    error.code = "NOT_FOUND";
    throw error;
  }
  return await updateSalasRepository(id, data);
};

// ---------------------------------------------------------------------

/**
 * Servicio para eliminar una sala por idSala.
 */
export const deleteSalasService = async (id) => {
  const sala = await showSalasRepository(id);
  if (!sala) {
    const error = new Error("Sala no encontrada");
    error.code = "NOT_FOUND";
    throw error;
  }
  return await deleteSalasRepository(id);
};
                            