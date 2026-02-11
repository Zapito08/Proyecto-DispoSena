import {
    getRolesRepository,
    getListRolesRepository,
    storeRolRepository,
    showRolRepository,
    updateRolRepository,
    findRolByNombreRepository,
    findRolByNombreExcludingIdRepository
} from '../../src/repositories/rol.repository.js';
import { buildPagination } from '../utils/buildPagination.util.js';
import { NotFoundError, ConflictError } from '../../src/utils/errors.js'; // Asumiendo que tienes un manejador de errores

export const getRolesService = async (req) => {
    const {
        nombre,
        estado,
        es_registrable,
        nivel_acceso,
        sortBy = 'id',
        order = 'ASC',
        page = 1,
        limit = 10
    } = req.query;

    const { data, count } = await getRolesRepository({
        nombre,
        estado,
        es_registrable,
        nivel_acceso,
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

    return { data, count, meta, links };
};

export const getListRolesService = async () => {
    return await getListRolesRepository();
};

export const storeRolService = async (data) => {
    const existingRol = await findRolByNombreRepository(data.nombre);
    if (existingRol) {
        throw new ConflictError(`El rol "${data.nombre}" ya existe.`);
    }

    // Se elimina la gestión manual de `created_at`. Sequelize lo maneja automáticamente.
    return await storeRolRepository(data);
};

export const showRolService = async (id) => {
    const rol = await showRolRepository(id);
    if (!rol) {
        throw new NotFoundError('Rol no encontrado');
    }
    return rol;
};

export const updateRolService = async (id, data) => {
    // Primero, verificamos que el rol a actualizar existe
    const rolActual = await showRolService(id);

    // Si se está cambiando el nombre, verificamos que el nuevo nombre no esté en uso
    if (data.nombre && data.nombre !== rolActual.nombre) {
        const existingRol = await findRolByNombreExcludingIdRepository(data.nombre, id);
        if (existingRol) {
            throw new ConflictError(`El rol "${data.nombre}" ya está en uso.`);
        }
    }

    // Se elimina la gestión manual de `updated_at`. Sequelize lo maneja automáticamente.
    return await updateRolRepository(id, data);
};

export const changeRolStatusService = async (id, nuevoEstado) => {
    // Verificamos que el rol exista antes de intentar cambiar su estado
    await showRolService(id);

    const estadoFinal = nuevoEstado === true || nuevoEstado === 'true';

    return await updateRolRepository(id, { estado: estadoFinal });
};