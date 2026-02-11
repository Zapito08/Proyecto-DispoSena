import { body, param } from 'express-validator';
import Rol from '../../models/rol.model.js';

// Validador para crear rol
export const createRolValidator = [
    body('nombre')
        .trim()
        .notEmpty().withMessage('El nombre es requerido.')
        .isLength({ min: 3, max: 100 }).withMessage('Debe tener entre 3 y 100 caracteres.')
        .custom(async (nombre) => {
            const exists = await Rol.findOne({ where: { nombre } });
            if (exists) throw new Error('Ya existe un rol con ese nombre.');
            return true;
        }),

    body('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser un string.')
        .isLength({ max: 255 }).withMessage('Máximo 255 caracteres.'),

    body('es_registrable')
        .optional()
        .isBoolean().withMessage('Debe ser booleano (true o false).'),

    body('estado')
        .optional()
        .isBoolean().withMessage('Debe ser booleano (true o false).'),

    body('permisos')
        .optional()
        .isArray({ min: 1 }).withMessage('Debes asociar al menos un permiso.')
        .custom((permisos) => {
            return permisos.every(id => {
                const numId = parseInt(id, 10);
                return !isNaN(numId) && numId > 0;
            });
        }).withMessage('Todos los IDs de permisos deben ser enteros positivos.')
];

// Validador para actualizar rol
export const updateRolValidator = [
    body('nombre')
        .trim()
        .notEmpty().withMessage('El nombre es requerido.')
        .isLength({ min: 3, max: 100 }).withMessage('Debe tener entre 3 y 100 caracteres.')
        .custom(async (nombre, { req }) => {
            const id = req.params.id;
            const currentRol = await Rol.findByPk(id);
            if (!currentRol) throw new Error('El rol a actualizar no existe.');
            if (nombre !== currentRol.rol) {
                const exists = await Rol.findOne({ where: { nombre } });
                if (exists) throw new Error('Ya existe un rol con ese nombre.');
            }
            return true;
        }),

    body('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser un string.')
        .isLength({ max: 255 }).withMessage('Máximo 255 caracteres.'),

    body('es_registrable')
        .optional()
        .isBoolean().withMessage('Debe ser booleano (true o false).'),

    body('estado')
        .optional()
        .isBoolean().withMessage('Debe ser booleano (true o false).'),

    body('permisos')
        .optional()
        .isArray({ min: 1 }).withMessage('Debes asociar al menos un permiso.')
        .custom((permisos) => {
            return permisos.every(id => {
                const numId = parseInt(id, 10);
                return !isNaN(numId) && numId > 0;
            });
        }).withMessage('Todos los IDs de permisos deben ser enteros positivos.')
];

// Validador para cambiar estado
export const cambiarEstadoRolValidator = [
    body('estado')
        .notEmpty().withMessage('El estado es requerido.')
        .isBoolean().withMessage('Debe ser booleano (true o false).')
];

// Validador para ID en params
export const idParamValidator = [
    param('id')
        .notEmpty().withMessage('El ID es requerido.')
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo.')
];
