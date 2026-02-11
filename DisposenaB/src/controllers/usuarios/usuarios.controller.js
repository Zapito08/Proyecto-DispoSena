// src/controllers/v1/usuario/usuario.controller.js
import * as usuarioService from '../../services/usuarios.service.js';
import { validationResult } from 'express-validator';
import { successResponse, errorResponse } from '../../utils//responseFormatter.js';
import { formatJsonApiData } from '../../utils/formatJsonData.util.js';


/**
 * Obtener usuarios con filtros y paginación
 */
export const getUsuarios = async (req, res) => {
    try {
        const { data, meta, links } = await usuarioService.getUsuariosService(req);

        return successResponse(res, data, 200, meta, links);
    } catch (error) {
        return errorResponse(res, 'Error al obtener los usuarios', 500, [
            {
                code: 'GET_USUARIOS_ERROR',
                detail: error.message,
            },
        ]);
    }
};

/**
 * Obtener lista simple de usuarios
 */
export const getListUsuarios = async (req, res) => {
    try {
        let { estado, sortBy = 'id', order = 'ASC' } = req.query;
        if (estado !== undefined) {
            if (estado === 'true') estado = true;
            else if (estado === 'false') estado = false;
            else estado = undefined;
        }

        const { data, count } = await usuarioService.getListUsuariosService(estado, sortBy, order);

        return successResponse(
            res,
            formatJsonApiData(data, ['id', 'nombre', 'apellido', 'correo', 'rol_id', 'estado']),
            200,
            { count }
        );
    } catch (error) {
        return errorResponse(res, 'Error al obtener la lista de usuarios', 500, [
            {
                code: 'GET_LIST_USUARIOS_ERROR',
                detail: error.message,
            },
        ]);
    }
};

/**
 * Crear un nuevo usuario
 */
export const storeUsuario = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Errores de validación',
            errors: errors.array(),
        });
    }

    try {
    // Pasar información del usuario que realiza la acción para aplicar reglas (p.ej. Coordinador)
    const usuario = await usuarioService.storeUsuarioService(req.body, req.user);

        return res.status(201).json({
            success: true,
            message: 'Usuario creado exitosamente',
            data: usuario,
        });
    } catch (error) {
        if (error.code === 'DUPLICATE_EMAIL') {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Error al crear el usuario',
            error: error.message,
        });
    }
};

/**
 * Obtener usuario por ID
 */
export const showUsuario = async (req, res) => {
    try {
        const usuario = await usuarioService.showUsuarioService(req.params.id);

        if (!usuario) {
            return errorResponse(res, 'No existe un usuario con el ID', 404, [
                {
                    code: 'USUARIO_NOT_FOUND',
                    detail: `No existe un usuario con ID ${req.params.id}`,
                },
            ]);
        }

        return successResponse(res, usuario, 200);
    } catch (error) {
        return errorResponse(res, 'Error al obtener el usuario', 500, [
            {
                code: 'SHOW_USUARIO_ERROR',
                detail: error.message,
            },
        ]);
    }
};

/**
 * Actualizar usuario por ID
 */
export const updateUsuario = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Errores de validación',
            errors: errors.array(),
        });
    }

    try {
        const usuario = await usuarioService.updateUsuarioService(req.params.id, req.body);

        if (!usuario) {
            return res.status(404).json({
                success: false,
                message: `No existe un usuario con ID ${req.params.id}`,
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Usuario actualizado exitosamente',
            data: usuario,
        });
    } catch (error) {
        if (error.code === 'DUPLICATE_EMAIL') {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Error al actualizar el usuario',
            error: error.message,
        });
    }
};

/**
 * Cambiar estado de usuario por ID
 */
export const changeUsuarioStatus = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return errorResponse(res, 'Errores de validación', 400,
            errors.array().map(error => ({
                code: 'VALIDATION_ERROR',
                detail: error.msg,
                field: error.path,
            }))
        );
    }

    try {
        const usuario = await usuarioService.changeUsuarioStatusService(req.params.id, req.body.estado);

        return successResponse(res, {
            id: usuario.id,
            nombre: usuario.nombre,
            estado: usuario.estado,
        }, 200);
    } catch (error) {
        if (error.code === 'NOT_FOUND') {
            return errorResponse(res, 'Usuario no encontrado', 404, [
                {
                    code: 'USUARIO_NOT_FOUND',
                    detail: error.message,
                },
            ]);
        }

        return errorResponse(res, 'Error al cambiar el estado del usuario', 500, [
            {
                code: 'CHANGE_USUARIO_STATUS_ERROR',
                detail: error.message,
            },
        ]);
    }
};
