// src/services/v1/usuario.service.js
import {
    getUsuariosRepository,
    getListUsuariosRepository,
    storeUsuarioRepository,
    showUsuarioRepository,
    updateUsuarioRepository,
    findUsuarioByCorreoRepository,
    findUsuarioByCorreoExcludingIdRepository
} from '../../src/repositories/usuarios.repository.js';
import { showRolRepository } from '../../src/repositories/rol.repository.js';
import { buildPagination } from '../utils/buildPagination.util.js';
import { EstadoEnum } from '../../src/enums/estado.enum.js';
import { hashPassword } from '../../src/utils/auth.js';

export const getUsuariosService = async (req) => {
    const {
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
    } = req.query;

    let estadoBoolean = estado;
    if (estado === 'true' || estado === 'activo') estadoBoolean = true;
    if (estado === 'false' || estado === 'inactivo') estadoBoolean = false;
    if (estado === undefined || estado === null || estado === 'todos') estadoBoolean = undefined;

    const { data, count } = await getUsuariosRepository({
        id,
        documento,
    nombre,
    apellido,
        correo,
        rol_id,
        estado: estadoBoolean,
        search,
        sortBy,
        order,
        page,
        limit
    });

    const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}${req.path}`;
    const queryWithoutPage = Object.entries({ ...req.query, page: undefined })
        .filter(([_, v]) => v !== undefined)
        .map(([k, v]) => `${k}=${v}`)
        .join('&');

    const { meta, links } = buildPagination({
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        baseUrl,
        queryWithoutPage
    });

    return { data, count, meta, links, isPaginated: true };
};

export const getListUsuariosService = async (estado, sortBy = 'id', order = 'ASC') => {
    return await getListUsuariosRepository(estado, sortBy, order);
};

export const storeUsuarioService = async (data, creator = null) => {
    // creator: objeto req.user del usuario que realiza la acción (si aplica)
    const existingUsuario = await findUsuarioByCorreoRepository(data.correo);
    if (existingUsuario) {
        const error = new Error(`El correo "${data.correo}" ya está registrado. No se puede repetir.`);
        error.code = 'DUPLICATE_EMAIL';
        throw error;
    }
    const hashedPassword = await hashPassword(data.contrasena || data.contraseña);

    // Mapear campos recibidos a la estructura que espera el repositorio
    const usuarioData = {
        tipo_documento: data.tipo_documento,
        documento: data.documento,
        nombre: data.nombre || data.nombre,
        apellido: data.apellido || data.apellido,
        correo: data.correo,
        contrasena: hashedPassword,
        rol_id: data.rol_id || data.rol, // puede ser id o código según cómo lo envíes; el repo debe resolverlo
        created_at: new Date()
    };

    return await storeUsuarioRepository(usuarioData);
};

export const showUsuarioService = async (id) => {
    return await showUsuarioRepository(id);
};

export const updateUsuarioService = async (id, data) => {
    const usuario = await showUsuarioRepository(id);
    if (!usuario) {
        const error = new Error('Usuario no encontrado');
        error.code = 'NOT_FOUND';
        throw error;
    }

    if (data.correo && data.correo !== usuario.correo) {
        const existingUsuario = await findUsuarioByCorreoExcludingIdRepository(data.correo, id);
        if (existingUsuario) {
            const error = new Error(`El correo "${data.correo}" ya está registrado. No se puede repetir.`);
            error.code = 'DUPLICATE_EMAIL';
            throw error;
        }
    }

    if (data.contrasena) {
        data.contrasena = await hashPassword(data.contrasena);
    }

    return await updateUsuarioRepository(id, {
        ...data,
        updated_at: new Date()
    });
};

export const changeUsuarioStatusService = async (id, nuevoEstado) => {
    const usuario = await showUsuarioRepository(id);
    if (!usuario) {
        const error = new Error('Usuario no encontrado');
        error.code = 'NOT_FOUND';
        throw error;
    }

    let nuevoEstadoEnum;
    if (typeof nuevoEstado === 'boolean') {
        nuevoEstadoEnum = nuevoEstado ? EstadoEnum.ACTIVO : EstadoEnum.INACTIVO;
    } else if (nuevoEstado === 'true') {
        nuevoEstadoEnum = EstadoEnum.ACTIVO;
    } else if (nuevoEstado === 'false') {
        nuevoEstadoEnum = EstadoEnum.INACTIVO;
    } else {
        const estadoActual = usuario.estado;
        nuevoEstadoEnum = estadoActual ? EstadoEnum.INACTIVO : EstadoEnum.ACTIVO;
    }

    const updatedUsuario = await updateUsuarioRepository(id, { estado: nuevoEstadoEnum });
    return updatedUsuario;
};
