import { validationResult } from 'express-validator';
import { successResponse, errorResponse } from '../../utils//responseFormatter.js';
import { formatJsonApiData } from '../../utils/formatJsonData.util.js';
import {
  getListSalasService,
  storeSalasService,
  showSalasService,
  updateSalasService,
  deleteSalasService 
} from "../../../src/services/salas.service.js"; // Importación de servicios de salas

// ---------------------------------------------------------------------

/**
 * Obtener con filtros, orden y paginación
 */
export const getSalas = async (req, res) => {
  try {
    const { data, meta, links } = await getSalasService(req);
    return successResponse(res, data, 200, meta, links);
  } catch (error) {
    console.error("🔥 Error en getSalas:", error);
    return errorResponse(res, "Error al obtener salas", 500, [
      { code: "GET_SALAS_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Obtener lista simple (sin paginación)
 */
export const getListSalas = async (req, res) => {
  try {
    // La Primary Key es 'idSala'
    let { sortBy = "idSala", order = "ASC" } = req.query; 
    const { data, count } = await getListSalasService(req.query, sortBy, order);

    return successResponse(
      res,
      formatJsonApiData(data, [
        "idSala",
        "nombreala",
        "descripcion",
        "estado",
      ]),
      200,
      { count }
    );
  } catch (error) {
    console.error("🔥 Error en getListSalas:", error);
    return errorResponse(res, "Error al obtener la lista de salas", 500, [
      { code: "GET_LIST_SALAS_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Crear una nueva sala
 */
export const storeSalas = async (req, res) => {
  try {
    // Campos de la tabla 'salas'
    const {
      nombreala,
      descripcion,
      estado
    } = req.body;

    const sala = await storeSalasService({
      nombreala,
      descripcion,
      estado
    });

    return successResponse(res, sala, 201);
  } catch (error) {
    console.error("🔥 Error en storeSalas:", error);
    // El campo 'nombreala' es un buen candidato a tener restricción de unicidad
    if (error.code === "DUPLICATE_NOMBRE") { 
      return errorResponse(res, error.message, 409, [{ code: error.code, detail: error.message }]);
    }
    return errorResponse(res, "Error al crear la sala", 500, [
      { code: "CREATE_SALAS_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Obtener una sala por ID
 */
export const showSalas = async (req, res) => {
  try {
    const sala = await showSalasService(req.params.id); // El ID es 'idSala'
    if (!sala) {
      return errorResponse(res, "Sala no encontrada", 404, [
        { code: "SALA_NOT_FOUND", detail: `No existe una sala con ID ${req.params.id}` },
      ]);
    }
    return successResponse(res, sala, 200);
  } catch (error) {
    console.error("🔥 Error en showSalas:", error);
    return errorResponse(res, "Error al obtener la sala", 500, [
      { code: "SHOW_SALAS_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Actualizar sala por ID
 */
export const updateSalas = async (req, res) => {
  try {
    const sala = await updateSalasService(req.params.id, req.body);
    return successResponse(res, sala, 200);
  } catch (error) {
    console.error("🔥 Error en updateSalas:", error);
    if (error.code === "NOT_FOUND") {
      return errorResponse(res, "Sala no encontrada", 404, [
        { code: "SALA_NOT_FOUND", detail: `No existe una sala con ID ${req.params.id}` },
      ]);
    }
    if (error.code === "DUPLICATE_NOMBRE") {
      return errorResponse(res, "Nombre de sala duplicado", 409, [{ code: error.code, detail: error.message }]);
    }
    return errorResponse(res, "Error al actualizar la sala", 500, [
      { code: "UPDATE_SALAS_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Eliminar sala por ID
 */
export const deleteSalas = async (req, res) => {
  try {
    await deleteSalasService(req.params.id);
    return successResponse(res, { id: req.params.id, message: "Sala eliminada exitosamente" }, 200);
  } catch (error) {
    console.error("🔥 Error en deleteSalas:", error);
    if (error.code === "NOT_FOUND") {
      return errorResponse(res, "Sala no encontrada", 404, [
        { code: "SALA_NOT_FOUND", detail: `No existe una sala con ID ${req.params.id}` },
      ]);
    }
    if (error.name === "SequelizeForeignKeyConstraintError" || error.code === "CONSTRAINT_ERROR") {
      return errorResponse(res, "No se puede eliminar porque está asociada a otros registros", 409, [
        { code: "CONSTRAINT_ERROR", detail: "Violación de integridad. Elimine primero los registros asociados." },
      ]);
    }
    return errorResponse(res, "Error al eliminar la sala", 500, [
      { code: "DELETE_SALAS_ERROR", detail: error.message },
    ]);
  }
};