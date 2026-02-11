import * as rolService from '../../services/rol.service.js';
import { validationResult } from 'express-validator';
import { successResponse, errorResponse } from '../../utils/responseFormatter.js';

/**
 * Obtener todos los roles (con filtros y paginación opcional)
 */
export const getRoles = async (req, res) => {
    try {
        const { data, meta, links } = await rolService.getRolesService(req);

        return successResponse(res, data, 200, meta, links);
    } catch (error) {
        return errorResponse(res, 'Error al obtener los roles', 500, [
            {
                code: 'GET_ROLES_ERROR',
                detail: error.message
            }
        ]);
    }
};

/**
 * Obtener lista simple de roles activos
 */
export const getListRoles = async (req, res) => {
    try {
        const { data, count } = await rolService.getListRolesService();

        return successResponse(res, data, 200, { count });
    } catch (error) {
        return errorResponse(res, 'Error al obtener la lista de roles', 500, [
            {
                code: 'GET_LIST_ROLES_ERROR',
                detail: error.message
            }
        ]);
    }
};

/**
 * Crear un nuevo rol
 */
export const storeRol = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return errorResponse(res, 'Errores de validación', 400, errors.array());
    }

    try {
        const rol = await rolService.storeRolService(req.body);

        return res.status(201).json({
            success: true,
            message: 'Rol creado exitosamente',
            data: rol
        });
    } catch (error) {
        if (error.code === 'DUPLICATE_ROLE') {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return errorResponse(res, 'Error al crear el rol', 500, [
            {
                code: 'STORE_ROL_ERROR',
                detail: error.message
            }
        ]);
    }
};

/**
 * Obtener rol por ID
 */
export const showRol = async (req, res) => {
    try {
        const rol = await rolService.showRolService(req.params.id);

        if (!rol) {
            return errorResponse(res, 'Rol no encontrado', 404, [
                {
                    code: 'ROL_NOT_FOUND',
                    detail: `No existe un rol con ID ${req.params.id}`
                }
            ]);
        }

        return successResponse(res, rol, 200);
    } catch (error) {
        return errorResponse(res, 'Error al obtener el rol', 500, [
            {
                code: 'SHOW_ROL_ERROR',
                detail: error.message
            }
        ]);
    }
};

/**
 * Actualizar rol por ID
 */
export const updateRol = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return errorResponse(res, 'Errores de validación', 400, errors.array());
    }

    try {
        const rol = await rolService.updateRolService(req.params.id, req.body);

        if (!rol) {
            return errorResponse(res, 'Rol no encontrado', 404, [
                {
                    code: 'ROL_NOT_FOUND',
                    detail: `No existe un rol con ID ${req.params.id}`
                }
            ]);
        }

        return res.status(200).json({
            success: true,
            message: 'Rol actualizado correctamente',
            data: rol
        });
    } catch (error) {
        return errorResponse(res, 'Error al actualizar el rol', 500, [
            {
                code: 'UPDATE_ROL_ERROR',
                detail: error.message
            }
        ]);
    }
};

/**
 * Cambiar estado de un rol por ID
 */
export const changeRolStatus = async (req, res) => {
    try {
        const rol = await rolService.changeRolStatusService(req.params.id, req.body.estado);

        return successResponse(res, {
            id: rol.id,
            nombre: Rol.rol,
            estado: rol.estado
        }, 200);
    } catch (error) {
        return errorResponse(res, 'Error al cambiar el estado del rol', 500, [
            {
                code: 'CHANGE_ROL_STATUS_ERROR',
                detail: error.message
            }
        ]);
    }
};
