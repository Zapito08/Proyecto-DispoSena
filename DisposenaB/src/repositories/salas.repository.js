import { Op } from "sequelize";
// 💡 Asegúrate de que este modelo apunte al modelo real de Sequelize para la tabla 'salas'
import Salas from "../models/salas.model.js"; 

// Campos de la tabla salas: idSala, nombreala, descripcion, estado

// -----------------------------------------------------------------------------------

/**
 * Obtener todas las salas con filtros, orden y paginación.
 */
export const getSalasRepository = async ({
  idSala,
  nombreala,
  descripcion,
  estado,
  sortBy = "idSala",
  order = "ASC",
  page = 1,
  limit = 10
}) => {
  const whereClause = {};

  // Filtros por los campos de la tabla salas
  if (idSala) whereClause.idSala = idSala;
  if (nombreala) whereClause.nombreala = { [Op.like]: `%${nombreala}%` }; // Búsqueda parcial por nombre
  if (descripcion) whereClause.descripcion = { [Op.like]: `%${descripcion}%` }; // Búsqueda parcial por descripción
  if (estado) whereClause.estado = estado; // Asumiendo filtro por estado exacto

  const offset = (page - 1) * limit;

  const { count, rows } = await Salas.findAndCountAll({
    where: whereClause,
    order: [[sortBy, order]],
    limit: parseInt(limit),
    offset: parseInt(offset),
    // Si no hay asociaciones (includes) con otras tablas, esta sección se omite.
    // Si existen, por ejemplo, { association: "equipos_asignados" }
    // include: [] 
  });

  return { data: rows, count };
};

// -----------------------------------------------------------------------------------

/**
 * Obtener lista de salas (sin paginación).
 */
export const getListSalasRepository = async (sortBy = "idSala", order = "ASC") => {
  const { count, rows } = await Salas.findAndCountAll({
    order: [[sortBy, order]],
    // include: [] // Se mantiene vacío si no hay asociaciones a incluir
  });

  return { data: rows, count };
};

// -----------------------------------------------------------------------------------

/**
 * Buscar una sala por ID (idSala).
 */
export const showSalasRepository = async (id) => {
  return await Salas.findOne({
    where: { idSala: id }, // Usamos 'idSala' como clave
    // include: []
  });
};

// -----------------------------------------------------------------------------------

/**
 * Crear una nueva sala.
 */
export const storeSalasRepository = async (data) => {
  // 'data' incluye: nombreala, descripcion, estado
  return await Salas.create(data);
};

// -----------------------------------------------------------------------------------

/**
 * Actualizar una sala por ID (idSala).
 */
export const updateSalasRepository = async (id, data) => {
  const sala = await Salas.findOne({ where: { idSala: id } });
  if (!sala) return null;
  await sala.update(data);
  await sala.reload();
  return sala;
};

// -----------------------------------------------------------------------------------

/**
 * Eliminar una sala por ID (idSala).
 */
export const deleteSalasRepository = async (id) => {
  // Primero verificamos si existe antes de intentar eliminar
  const sala = await Salas.findOne({ where: { idSala: id } });
  if (!sala) return null;
  await sala.destroy();
  return true;
};

// -----------------------------------------------------------------------------------

/**
 * Buscar una sala por nombre, excluyendo un ID específico.
 * (Útil para validación de unicidad de 'nombreala' en updates)
 */
export const findSalasByNombreExcludingIdRepository = async (nombreala, idToExclude) => {
  return await Salas.findOne({
    where: {
      nombreala,
      idSala: {
        [Op.ne]: idToExclude // [Op.ne] significa "Not Equal"
      }
    }
  });
};