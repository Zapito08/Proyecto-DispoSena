/**
 * Utilidades para formatear respuestas JSON de manera consistente
 * Sigue el estándar definido en .cursorrules
 */

/**
 * Respuesta exitosa genérica
 * @param {Object} res - Response de Express
 * @param {any} data - Datos a enviar
 * @param {string} message - Mensaje opcional
 * @param {Object} metadata - Metadata opcional (paginación, etc.)
 * @returns {Object} Response de Express
 */
export const success = (res, data = null, message = null, metadata = null) => {
    const response = {
        success: true
    };

    if (data !== null) {
        response.data = data;
    }

    if (message) {
        response.message = message;
    }

    if (metadata) {
        response.pagination = {
            ...metadata,
            pages: metadata.total && metadata.limit
                ? Math.ceil(metadata.total / metadata.limit)
                : undefined,
            hasNext: metadata.page && metadata.pages
                ? metadata.page < metadata.pages
                : undefined,
            hasPrev: metadata.page
                ? metadata.page > 1
                : undefined
        };
    }

    return res.status(200).json(response);
};

/**
 * Respuesta de recurso creado (201)
 * @param {Object} res - Response de Express
 * @param {any} data - Datos del recurso creado
 * @param {string} message - Mensaje de éxito
 * @returns {Object} Response de Express
 */
export const created = (res, data, message = 'Recurso creado correctamente') => {
    return res.status(201).json({
        success: true,
        data,
        message
    });
};

/**
 * Respuesta de actualización exitosa
 * @param {Object} res - Response de Express
 * @param {any} data - Datos actualizados
 * @param {string} message - Mensaje de éxito
 * @returns {Object} Response de Express
 */
export const updated = (res, data, message = 'Recurso actualizado correctamente') => {
    return res.status(200).json({
        success: true,
        data,
        message
    });
};

/**
 * Respuesta de eliminación exitosa (sin contenido)
 * @param {Object} res - Response de Express
 * @param {string} message - Mensaje de éxito
 * @returns {Object} Response de Express
 */
export const deleted = (res, message = 'Recurso eliminado correctamente') => {
    return res.status(200).json({
        success: true,
        message
    });
};

/**
 * Respuesta sin contenido (204)
 * Usar solo cuando no hay datos que retornar
 * @param {Object} res - Response de Express
 * @returns {Object} Response de Express
 */
export const noContent = (res) => {
    return res.status(204).send();
};

/**
 * Respuesta con lista paginada
 * @param {Object} res - Response de Express
 * @param {Array} data - Array de datos
 * @param {Object} pagination - Información de paginación
 * @param {number} pagination.total - Total de registros
 * @param {number} pagination.page - Página actual
 * @param {number} pagination.limit - Límite por página
 * @returns {Object} Response de Express
 */
export const paginated = (res, data, pagination) => {
    const { total, page, limit } = pagination;
    const pages = Math.ceil(total / limit);

    return res.status(200).json({
        success: true,
        data,
        pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            pages,
            hasNext: page < pages,
            hasPrev: page > 1
        }
    });
};

/**
 * Respuesta de error (solo para casos especiales, normalmente usar errorHandler)
 * @param {Object} res - Response de Express
 * @param {string} message - Mensaje de error
 * @param {number} statusCode - Código de estado HTTP
 * @param {string} code - Código de error
 * @param {Array} details - Detalles adicionales del error
 * @returns {Object} Response de Express
 */
export const error = (res, message, statusCode = 500, code = 'ERROR', details = null) => {
    const response = {
        success: false,
        error: {
            code,
            message
        }
    };

    if (details) {
        response.error.details = details;
    }

    return res.status(statusCode).json(response);
};

/**
 * Alias para respuesta de error (compatibilidad con código existente)
 * @param {Object} res - Response de Express
 * @param {string} message - Mensaje de error
 * @param {number} statusCode - Código de estado HTTP
 * @param {Array} details - Detalles adicionales del error
 * @returns {Object} Response de Express
 */
export const errorResponse = (res, message, statusCode = 500, details = null) => {
    return error(res, message, statusCode, 'ERROR', details);
};

/**
 * Alias para respuesta exitosa (compatibilidad con código existente)
 */
export const successResponse = success;