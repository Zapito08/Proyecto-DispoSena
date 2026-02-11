import { Op } from 'sequelize';
import Rol from '../models/rol.model.js';

export const getRolesRepository = async ({
    rol, // Cambio: nombre -> rol
    estado,
    es_registrable,
    nivel_acceso,
    sortBy = 'id',
    order = 'ASC',
    page = 1,
    limit = 10
}) => {
    const whereClause = {};

    // Cambio: Buscar por 'rol' en lugar de 'nombre'
    if (rol) whereClause.rol = { [Op.like]: `%${rol}%` };
    if (estado !== undefined) whereClause.estado = estado;
    if (es_registrable !== undefined) whereClause.es_registrable = es_registrable;
    if (nivel_acceso) whereClause.nivel_acceso = nivel_acceso;

    const offset = (page - 1) * limit;

    const { count, rows } = await Rol.findAndCountAll({
        where: whereClause,
        order: [[sortBy, order]],
        limit: parseInt(limit),
        offset: parseInt(offset)
    });

    return { data: rows, count };
};

export const getListRolesRepository = async () => {
    const rows = await Rol.findAll({
        where: { estado: true },
        order: [['id', 'ASC']]
    });

    const count = rows.length;
    return { data: rows, count };
};

export const storeRolRepository = async (data) => {
    return await Rol.create(data);
};

export const showRolRepository = async (id) => {
    return await Rol.findByPk(id);
};

export const updateRolRepository = async (id, data) => {
    const rol = await Rol.findByPk(id);
    if (!rol) return null;

    await rol.update(data);
    await rol.reload();
    return rol;
};

export const findRolByNombreRepository = async (rol) => { // Cambio: Usar 'rol' como argumento si se refiere al nombre
    return await Rol.findOne({
        // Cambio: Buscar por la columna 'rol'
        where: { rol: { [Op.eq]: rol } }
    });
};

export const findRolByNombreExcludingIdRepository = async (rol, idExcluir) => { // Cambio: Usar 'rol' como argumento
    return await Rol.findOne({
        where: {
            // Cambio: Buscar por la columna 'rol'
            rol: { [Op.eq]: rol },
            id: { [Op.ne]: idExcluir }
        },
        // Si la DB se llama 'rol', es más seguro seleccionarla así
        attributes: ['id', 'rol']
    });
};