import { errorResponse, successResponse } from "../../../utils/response.util.js";
import { formatJsonApiData } from "../../../utils/formatJsonData.util.js";
import {
  getEquipoInternoService,
  getListEquipoInternoService,
  storeEquipoInternoService,
  showEquipoInternoService,
  updateEquipoInternoService,
  deleteEquipoInternoService 
} from "../../../services/v1/equipointerno.service.js"; // Importación de servicios de equipo interno

// La función 'getAprobacionPolizasPorCedula' del ejemplo se omite por ser específica de 'aprobacion_polizas'
// y no tener un equivalente obvio para 'equipointerno' sin más contexto.

/**
 * Obtener con filtros, orden y paginación
 */
export const getEquipoInterno = async (req, res) => {
  try {
    const { data, meta, links } = await getEquipoInternoService(req);
    return successResponse(res, data, 200, meta, links);
  } catch (error) {
    console.error("🔥 Error en getEquipoInterno:", error);
    return errorResponse(res, "Error al obtener equipos internos", 500, [
      { code: "GET_EQUIPO_INTERNO_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Obtener lista simple (sin paginación)
 */
export const getListEquipoInterno = async (req, res) => {
  try {
    let { sortBy = "idEquipo", order = "ASC" } = req.query;
    const { data, count } = await getListEquipoInternoService(req.query, sortBy, order);

    return successResponse(
      res,
      formatJsonApiData(data, [
        "idEquipo",
        "marca",
        "modelo",
        "serial",
        "color",
        "IdPiezaCargador",
        "qequipoint" // Opcional, dependiendo de si este campo debe ser expuesto
      ]),
      200,
      { count }
    );
  } catch (error) {
    console.error("🔥 Error en getListEquipoInterno:", error);
    return errorResponse(res, "Error al obtener la lista de equipos internos", 500, [
      { code: "GET_LIST_EQUIPO_INTERNO_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Crear un nuevo equipo interno
 */
export const storeEquipoInterno = async (req, res) => {
  try {
    // Campos de la tabla 'equipointerno'
    const {
      marca,
      modelo,
      serial,
      color,
      IdPiezaCargador,
      qequipoint
    } = req.body;

    const equipo = await storeEquipoInternoService({
      marca,
      modelo,
      serial,
      color,
      IdPiezaCargador,
      qequipoint
    });

    return successResponse(res, equipo, 201);
  } catch (error) {
    console.error("🔥 Error en storeEquipoInterno:", error);
    if (error.code === "DUPLICATE_SERIAL") { // Posible error de duplicidad para el campo 'serial'
      return errorResponse(res, error.message, 409, [{ code: error.code, detail: error.message }]);
    }
    return errorResponse(res, "Error al crear el equipo interno", 500, [
      { code: "CREATE_EQUIPO_INTERNO_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Obtener un equipo interno por ID
 */
export const showEquipoInterno = async (req, res) => {
  try {
    const equipo = await showEquipoInternoService(req.params.id); // Asumiendo que el ID es `idEquipo`
    if (!equipo) {
      return errorResponse(res, "Equipo interno no encontrado", 404, [
        { code: "EQUIPO_INTERNO_NOT_FOUND", detail: `No existe un equipo interno con ID ${req.params.id}` },
      ]);
    }
    return successResponse(res, equipo, 200);
  } catch (error) {
    console.error("🔥 Error en showEquipoInterno:", error);
    return errorResponse(res, "Error al obtener el equipo interno", 500, [
      { code: "SHOW_EQUIPO_INTERNO_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Actualizar equipo interno por ID
 */
export const updateEquipoInterno = async (req, res) => {
  try {
    const equipo = await updateEquipoInternoService(req.params.id, req.body);
    return successResponse(res, equipo, 200);
  } catch (error) {
    console.error("🔥 Error en updateEquipoInterno:", error);
    if (error.code === "NOT_FOUND") {
      return errorResponse(res, "Equipo interno no encontrado", 404, [
        { code: "EQUIPO_INTERNO_NOT_FOUND", detail: `No existe un equipo interno con ID ${req.params.id}` },
      ]);
    }
    if (error.code === "DUPLICATE_SERIAL") {
      return errorResponse(res, "Número de serie duplicado", 409, [{ code: error.code, detail: error.message }]);
    }
    return errorResponse(res, "Error al actualizar el equipo interno", 500, [
      { code: "UPDATE_EQUIPO_INTERNO_ERROR", detail: error.message },
    ]);
  }
};

// ---------------------------------------------------------------------

/**
 * Eliminar equipo interno por ID
 */
export const deleteEquipoInterno = async (req, res) => {
  try {
    await deleteEquipoInternoService(req.params.id);
    return successResponse(res, { id: req.params.id, message: "Equipo interno eliminado exitosamente" }, 200);
  } catch (error) {
    console.error("🔥 Error en deleteEquipoInterno:", error);
    if (error.code === "NOT_FOUND") {
      return errorResponse(res, "Equipo interno no encontrado", 404, [
        { code: "EQUIPO_INTERNO_NOT_FOUND", detail: `No existe un equipo interno con ID ${req.params.id}` },
      ]);
    }
    if (error.name === "SequelizeForeignKeyConstraintError" || error.code === "CONSTRAINT_ERROR") {
      return errorResponse(res, "No se puede eliminar porque está asociado a otros registros", 409, [
        { code: "CONSTRAINT_ERROR", detail: "Violación de integridad. Elimine primero los registros asociados." },
      ]);
    }
    return errorResponse(res, "Error al eliminar el equipo interno", 500, [
      { code: "DELETE_EQUIPO_INTERNO_ERROR", detail: error.message },
    ]);
  }
};