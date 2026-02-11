// Archivo: src/controllers/pieza/pieza.controller.js

// 🚨 CORRECCIÓN DE RUTA: ../../utils/
import { errorResponse, successResponse } from '../../utils/responseFormatter.js';
import { formatJsonApiData } from '../../utils/formatJsonData.util.js';

// Asumo que esta ruta de servicio está bien, si no, debe ser '../services/pieza.service.js'
import {
  getListPiezaService,
  storePiezaService,
  showPiezaService,
  updatePiezaService,
  deletePiezaService 
} from "../../../src/services/pieza.service.js"; // Importación de servicios de Pieza

// ---------------------------------------------------------------------

/**
 * Obtener lista simple de piezas (sin paginación)
 */
export const getListPieza = async (req, res) => {
  try {
    // La Primary Key es 'idPieza'
    let { sortBy = "idPieza", order = "ASC" } = req.query; 
    const { data, count } = await getListPiezaService(req.query, sortBy, order);

    return successResponse(
      res,
      formatJsonApiData(data, [
        "idPieza",
        "tipo",
        "descripcion",
        "marca",
        "model", 
        "serial",
        "estado",
        "color",
      ]),
      200,
      { count }
    );
  } catch (error) {
    console.error("🔥 Error en getListPieza:", error);
    return errorResponse(res, "Error al obtener la lista de piezas", 500, [
      { code: "GET_LIST_PIEZA_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Crear una nueva pieza
 */
export const storePieza = async (req, res) => {
  try {
    // Campos de la tabla 'pieza'
    const {
      tipo,
      descripcion,
      marca,
      model,
      serial,
      estado,
      color
    } = req.body;

    const pieza = await storePiezaService({
      tipo,
      descripcion,
      marca,
      model,
      serial,
      estado,
      qrPieza,
      color
    });

    return successResponse(res, pieza, 201);
  } catch (error) {
    console.error("🔥 Error en storePieza:", error);
    // El campo 'serial' es un buen candidato a tener restricción de unicidad
    if (error.code === "DUPLICATE_SERIAL") { 
      return errorResponse(res, error.message, 409, [{ code: error.code, detail: error.message }]);
    }
    return errorResponse(res, "Error al crear la pieza", 500, [
      { code: "CREATE_PIEZA_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Obtener una pieza por ID (idPieza)
 */
export const showPieza = async (req, res) => {
  try {
    const pieza = await showPiezaService(req.params.id); // El ID es 'idPieza'
    if (!pieza) {
      return errorResponse(res, "Pieza no encontrada", 404, [
        { code: "PIEZA_NOT_FOUND", detail: `No existe una pieza con ID ${req.params.id}` },
      ]);
    }
    return successResponse(res, pieza, 200);
  } catch (error) {
    console.error("🔥 Error en showPieza:", error);
    return errorResponse(res, "Error al obtener la pieza", 500, [
      { code: "SHOW_PIEZA_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Actualizar pieza por ID (idPieza)
 */
export const updatePieza = async (req, res) => {
  try {
    const pieza = await updatePiezaService(req.params.id, req.body);
    return successResponse(res, pieza, 200);
  } catch (error) {
    console.error("🔥 Error en updatePieza:", error);
    if (error.code === "NOT_FOUND") {
      return errorResponse(res, "Pieza no encontrada", 404, [
        { code: "PIEZA_NOT_FOUND", detail: `No existe una pieza con ID ${req.params.id}` },
      ]);
    }
    if (error.code === "DUPLICATE_SERIAL") {
      return errorResponse(res, "Serial de pieza duplicado", 409, [{ code: error.code, detail: error.message }]);
    }
    return errorResponse(res, "Error al actualizar la pieza", 500, [
      { code: "UPDATE_PIEZA_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Eliminar pieza por ID (idPieza)
 */
export const deletePieza = async (req, res) => {
  try {
    await deletePiezaService(req.params.id);
    return successResponse(res, { id: req.params.id, message: "Pieza eliminada exitosamente" }, 200);
  } catch (error) {
    console.error("🔥 Error en deletePieza:", error);
    if (error.code === "NOT_FOUND") {
      return errorResponse(res, "Pieza no encontrada", 404, [
        { code: "PIEZA_NOT_FOUND", detail: `No existe una pieza con ID ${req.params.id}` },
      ]);
    }
    if (error.name === "SequelizeForeignKeyConstraintError" || error.code === "CONSTRAINT_ERROR") {
      return errorResponse(res, "No se puede eliminar porque está asociada a otros registros", 409, [
        { code: "CONSTRAINT_ERROR", detail: "Violación de integridad. Elimine primero los registros asociados." },
      ]);
    }
    return errorResponse(res, "Error al eliminar la pieza", 500, [
      { code: "DELETE_PIEZA_ERROR", detail: error.message },
    ]);
  }
};