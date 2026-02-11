/**
 * Middleware de Manejo de Errores Global
 * Maneja todos los errores de la aplicación de forma consistente
 * Sigue el estándar de respuestas JSON definido en .cursorrules
 */

import logger, { logError } from '../utils/logger.js';

/**
 * Mapeo de errores a códigos
 */
const getErrorCode = (err) => {
    const errorCodes = {
        'ValidationError': 'VALIDATION_ERROR',
        'NotFoundError': 'NOT_FOUND',
        'UnauthorizedError': 'UNAUTHORIZED',
        'ForbiddenError': 'FORBIDDEN',
        'ConflictError': 'CONFLICT',
        'InternalServerError': 'INTERNAL_ERROR'
    };

    return errorCodes[err.constructor.name] || 'UNKNOWN_ERROR';
};

/**
 * Middleware principal de manejo de errores
 */
export const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Error interno del servidor';
    const errorCode = getErrorCode(err);

    // Log del error usando Winston
    logError(err, req);

    // Estructura de respuesta estandarizada
    const response = {
        success: false,
        error: {
            code: errorCode,
            message
        }
    };

    // Agregar detalles en desarrollo
    if (process.env.NODE_ENV === 'development') {
        response.error.stack = err.stack;
        response.error.details = {
            url: req.url,
            method: req.method,
            timestamp: new Date().toISOString()
        };
    }

    // Para errores de validación, incluir detalles si existen
    if (err.details && Array.isArray(err.details)) {
        response.error.details = err.details;
    }

    res.status(statusCode).json(response);
};

/**
 * Middleware para rutas no encontradas (404)
 */
export const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        error: {
            code: 'NOT_FOUND',
            message: `Ruta no encontrada: ${req.originalUrl}`
        }
    });
};

/**
 * Wrapper para funciones async
 * Evita tener que usar try-catch en cada controlador
 */
export const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
