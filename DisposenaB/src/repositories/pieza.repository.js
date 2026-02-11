import { Op } from "sequelize";
import Pieza from "../models/pieza.model.js"; 

/**
 * Obtener todas las piezas con filtros, orden y paginación.
 */
export const getPiezaRepository = async ({
  idPieza,
  tipo,
  descripcion,
  marca,
  model,
  serial,
  estado,
  color,
  sortBy = "idPieza",
  order = "ASC",
  page = 1,
  limit = 10
}) => {
  const whereClause = {};

  // Filtros por los campos de la tabla pieza
  if (idPieza) whereClause.idPieza = idPieza;
  if (tipo) whereClause.tipo = { [Op.like]: `%${tipo}%` };
  if (descripcion) whereClause.descripcion = { [Op.like]: `%${descripcion}%` };
  if (marca) whereClause.marca = { [Op.like]: `%${marca}%` };
  if (model) whereClause.model = { [Op.like]: `%${model}%` };
  if (serial) whereClause.serial = serial; // Búsqueda exacta para el serial, o usa Op.like si quieres parcial
  if (estado) whereClause.estado = estado; // Asumiendo filtro por estado exacto
  if (color) whereClause.color = { [Op.like]: `%${color}%` };
  // El campo qrPieza (cantidad) es longblob, no se filtra comúnmente en web por contenido binario. 
  // Se omite el filtro de qrPieza a menos que se aclare su tipo de dato y uso para filtrado.

  const offset = (page - 1) * limit;

  const { count, rows } = await Pieza.findAndCountAll({
    where: whereClause,
    order: [[sortBy, order]],
    limit: parseInt(limit),
    offset: parseInt(offset),
    // Incluir asociaciones si las hay (ej. con equipo interno)
    // include: [] 
  });

  return { data: rows, count };
};

// -----------------------------------------------------------------------------------

/**
 * Obtener lista de piezas (sin paginación).
 */
export const getListPiezaRepository = async (sortBy = "idPieza", order = "ASC") => {
  const { count, rows } = await Pieza.findAndCountAll({
    order: [[sortBy, order]],
    // include: [] 
  });

  return { data: rows, count };
};

// -----------------------------------------------------------------------------------

/**
 * Buscar una pieza por ID (idPieza).
 */
export const showPiezaRepository = async (id) => {
  return await Pieza.findOne({
    where: { idPieza: id }, // Usamos 'idPieza' como clave
    // include: []
  });
};

// -----------------------------------------------------------------------------------

/**
 * Crear una nueva pieza.
 */
export const storePiezaRepository = async (data) => {
  // 'data' incluye: tipo, descripcion, marca, model, serial, estado, qrPieza, color
  return await Pieza.create(data);
};

// -----------------------------------------------------------------------------------

/**
 * Actualizar una pieza por ID (idPieza).
 */
export const updatePiezaRepository = async (id, data) => {
  const pieza = await Pieza.findOne({ where: { idPieza: id } });
  if (!pieza) return null;
  await pieza.update(data);
  await pieza.reload();
  return pieza;
};

// -----------------------------------------------------------------------------------

/**
 * Eliminar una pieza por ID (idPieza).
 */
export const deletePiezaRepository = async (id) => {
  // Primero verificamos si existe antes de intentar eliminar
  const pieza = await Pieza.findOne({ where: { idPieza: id } });
  if (!pieza) return null;
  await pieza.destroy();
  return true;
};

// -----------------------------------------------------------------------------------

/**
 * Buscar una pieza por serial, excluyendo un ID específico.
 * (Útil para validación de unicidad de 'serial' en updates y creación)
 */
export const findPiezaBySerialExcludingIdRepository = async (serial, idToExclude) => {
  // Si el serial es un campo único, es clave para prevenir duplicados.
  const whereCondition = { serial };
  
  if (idToExclude) {
    whereCondition.idPieza = {
      [Op.ne]: idToExclude // [Op.ne] significa "Not Equal" (para updates)
    };
  }

  return await Pieza.findOne({
    where: whereCondition
  });
};