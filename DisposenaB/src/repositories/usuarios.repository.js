// src/repositories/usuario.repository.js
import { Op } from 'sequelize';
import Usuario from '../../src/models/usuarios.model.js';
import Rol from '../../src/models/rol.model.js';

export const getUsuariosRepository = async ({
    id,
    documento,
    nombre,
    apellido,
    correo,
    rol_id,
    estado,
    search,
    sortBy = 'id',
    order = 'ASC',
    page = 1,
    limit = 10
}) => {
    const whereClause = {};

    if (id) whereClause.id = { [Op.eq]: id };
    if (documento !== undefined && documento !== null && documento !== '') whereClause.documento = { [Op.eq]: documento };
    if (telefono !== undefined && telefono !== null && telefono !== '') whereClause.telefono = { [Op.eq]: telefono };
    if (rol_id) whereClause.rol_id = { [Op.eq]: rol_id };
    if (estado !== undefined) whereClause.estado = { [Op.eq]: estado };

    if (search) {
        whereClause[Op.or] = [
            // document search for numeric documento expects exact match; keep string searches for names/emails
            { nombre: { [Op.like]: `%${search}%` } },
            { apellido: { [Op.like]: `%${search}%` } },
            { correo: { [Op.like]: `%${search}%` } }
        ];
    } else {
        if (nombre) whereClause.nombre = { [Op.like]: `%${nombre}%` };
        if (apellido) whereClause.apellido = { [Op.like]: `%${apellido}%` };
        if (correo) whereClause.correo = { [Op.like]: `%${correo}%` };
    }

    const offset = (page - 1) * limit;

    const { count, rows } = await Usuario.findAndCountAll({
        where: whereClause,
        include: [
            {
                model: Rol,
                as: 'rol',
                attributes: ['id', 'nombre']
            }
        ],
        order: [[sortBy, order]],
        limit: parseInt(limit),
        offset: parseInt(offset)
    });

    return { data: rows, count };
};

export const getListUsuariosRepository = async (estado, sortBy = 'id', order = 'ASC') => {
    const whereClause = {};
    if (estado !== undefined) whereClause.estado = { [Op.eq]: estado };

    const { count, rows } = await Usuario.findAndCountAll({
        where: whereClause,
        include: [
            {
                model: Rol,
                as: 'rol',
                attributes: ['id', 'nombre']
            }
        ],
        order: [[sortBy, order]]
    });

    return { data: rows, count };
};

export const showUsuarioRepository = async (id) => {
    return await Usuario.findOne({
        where: { id },
        include: [
            {
                model: Rol,
                as: 'rol',
                attributes: ['id', 'nombre']
            }
        ]
    });
};

export const storeUsuarioRepository = async (data) => {
    return await Usuario.create(data);
};

export const updateUsuarioRepository = async (id, data) => {
    const usuario = await Usuario.findOne({ where: { id } });
    if (!usuario) return null;

    await usuario.update(data);
    await usuario.reload();
    return usuario;
};

export const findUsuarioByCorreoRepository = async (correo) => {
    return await Usuario.findOne({
        where: { correo: { [Op.eq]: correo } },
        attributes: ['id', 'correo']
    });
};

export const findUsuarioByCorreoExcludingIdRepository = async (correo, idExcluir) => {
    return await Usuario.findOne({
        where: {
            correo: { [Op.eq]: correo },
            id: { [Op.ne]: idExcluir }
        },
        attributes: ['id', 'correo']
    });
};

export const findByEmail = async (email) => {
    return await Usuario.findOne({
        where: { correo: email },
        // CORRECCIÓN: Asegurarse de que la contraseña siempre se incluya para la validación.
        attributes: { include: ['contrasena'] },
        include: {
            model: Rol,
            as: 'Rol' // El alias debe ser 'Rol' (mayúscula) para que coincida con el modelo y el servicio.
        }
    });
};
