/**
 * Sistema de Errores Personalizados
 * Basado en mejores prácticas de manejo de errores
 */

/**
 * Clase base para errores de aplicación
 */
export class AppError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

/**
 * Error 404 - Recurso no encontrado
 */
export class NotFoundError extends AppError {
    constructor(resource = 'Recurso') {
        super(`${resource} no encontrado`, 404);
    }
}

/**
 * Error 400 - Validación fallida
 */
export class ValidationError extends AppError {
    constructor(message) {
        super(message, 400);
    }
}

/**
 * Error 401 - No autenticado
 */
export class UnauthorizedError extends AppError {
    constructor(message = 'No autorizado') {
        super(message, 401);
    }
}

/**
 * Error 403 - No tiene permisos
 */
export class ForbiddenError extends AppError {
    constructor(message = 'Acceso denegado') {
        super(message, 403);
    }
}

/**
 * Error 409 - Conflicto (ej: registro duplicado)
 */
export class ConflictError extends AppError {
    constructor(message = 'El recurso ya existe') {
        super(message, 409);
    }
}

/**
 * Error 500 - Error interno del servidor
 */
export class InternalServerError extends AppError {
    constructor(message = 'Error interno del servidor') {
        super(message, 500);
    }
}
