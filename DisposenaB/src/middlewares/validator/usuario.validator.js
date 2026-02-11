import { body, param } from 'express-validator';
import { Op } from 'sequelize';
import Usuario from '../../models/usuarios.model.js';
import Rol from '../../models/rol.model.js';

// Expresiones regulares
const onlyNumbers = /^[0-9]+$/;
const onlyLetters = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

// Validación para crear usuario (admin)
export const createUsuarioValidator = [
    body('tipo_documento')
        .trim()
        .notEmpty().withMessage('El tipo de documento es requerido.')
        .isIn(['CC', 'TI', 'CE', 'PA']).withMessage('Tipo de documento no válido. Valores permitidos: CC, TI, CE, PA.'),

    body('documento')
        .trim()
        .notEmpty().withMessage('El documento es requerido.')
        .isLength({ min: 5, max: 20 }).withMessage('Debe tener entre 5 y 20 caracteres.')
        .matches(onlyNumbers).withMessage('Solo debe contener números.')
        .custom(async (documento) => {
            const exists = await Usuario.findOne({ where: { documento } });
            if (exists) throw new Error('Ya existe un usuario con ese documento.');
            return true;
        }),

    body('nombre')
        .trim()
        .notEmpty().withMessage('El nombre es requerido.')
        .isLength({ max: 50 }).withMessage('Máximo 50 caracteres.')
        .matches(onlyLetters).withMessage('Solo debe contener letras.'),

    body('apellido')
        .trim()
        .notEmpty().withMessage('El apellido es requerido.')
        .isLength({ max: 50 }).withMessage('Máximo 50 caracteres.')
        .matches(onlyLetters).withMessage('Solo debe contener letras.'),


    body('correo')
        .trim()
        .notEmpty().withMessage('El correo es requerido.')
        .isEmail().withMessage('Formato inválido.')
        .isLength({ max: 100 }).withMessage('Máximo 100 caracteres.')
        .custom(async (correo) => {
            const exists = await Usuario.findOne({ where: { correo } });
            if (exists) throw new Error('Ya existe un usuario con ese correo.');
            return true;
        }),

    body('contrasena')
        .notEmpty().withMessage('La contraseña es requerida.')
        .isLength({ min: 8, max: 100 }).withMessage('Debe tener entre 8 y 100 caracteres.')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/)
        .withMessage('Debe contener mayúscula, minúscula, número y carácter especial.'),

    body('rol_id')
        .notEmpty().withMessage('El rol es requerido.')
        .isInt().withMessage('El rol debe ser un número entero.')
        .custom(async (rol_id) => {
            const rol = await Rol.findOne({ where: { id: rol_id, estado: true } });
            if (!rol) throw new Error('El rol especificado no existe o está inactivo.');
            
            // 🎯 LÓGICA: Prohibir que el coordinador cree aprendices.
            // Asumimos que el nombre del rol de aprendiz es 'Aprendiz'.
            if (Rol.rol.toLowerCase() === 'aprendiz') {
                throw new Error('No se pueden crear aprendices desde este formulario. Los aprendices deben registrarse ellos mismos.');
            }
            return true;
        })
];

// Validación para registro público
export const registerUserValidator = [
    body('tipo_documento')
        .trim()
        .notEmpty().withMessage('El tipo de documento es requerido.')
        .isIn(['CC', 'TI', 'CE', 'PA']).withMessage('Tipo de documento no válido. Valores permitidos: CC, TI, CE, PA.'),

    body('documento')
        .trim()
        .notEmpty().withMessage('El documento es requerido.')
        .isLength({ min: 5, max: 20 }).withMessage('Debe tener entre 5 y 20 caracteres.')
        .matches(onlyNumbers).withMessage('Solo debe contener números.')
        .custom(async (documento) => {
            const exists = await Usuario.findOne({ where: { documento } });
            if (exists) throw new Error('Ya existe un usuario con ese documento.');
            return true;
        }),

    body('nombre')
        .trim()
        .notEmpty().withMessage('El nombre es requerido.')
        .isLength({ max: 50 }).withMessage('Máximo 50 caracteres.')
        .matches(onlyLetters).withMessage('Solo debe contener letras.'),

    body('apellido')
        .trim()
        .notEmpty().withMessage('El apellido es requerido.')
        .isLength({ max: 50 }).withMessage('Máximo 50 caracteres.')
        .matches(onlyLetters).withMessage('Solo debe contener letras.'),


    body('correo')
        .trim()
        .notEmpty().withMessage('El correo es requerido.')
        .isEmail().withMessage('Formato inválido.')
        .isLength({ max: 100 }).withMessage('Máximo 100 caracteres.')
        .custom(async (correo) => {
            const exists = await Usuario.findOne({ where: { correo } });
            if (exists) throw new Error('Ya existe un usuario con ese correo.');
            return true;
        }),

    body('contrasena')
        .notEmpty().withMessage('La contrasena es requerida.')
        .isLength({ min: 8, max: 100 }).withMessage('Debe tener entre 8 y 100 caracteres.')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/)
        .withMessage('Debe contener mayúscula, minúscula, número y carácter especial.'),

    body('confirmar_contrasena')
        .notEmpty().withMessage('Debe confirmar la contrasena.')
        .custom((value, { req }) => {
            if (value !== req.body.contrasena) throw new Error('Las contrasenas no coinciden.');
            return true;
        }),

    body('rol_nombre')
        .optional()
        .trim()
        .custom(async (rol_nombre) => {
            if (rol_nombre) {
                const rol = await Rol.findOne({ where: { nombre: rol_nombre, estado: true } });
                if (!rol) throw new Error('El rol especificado no existe o está inactivo.');
            }
            return true;
        })
];

// Validación para actualizar usuario
export const updateUsuarioValidator = [
    body('tipo_documento')
        .optional()
        .trim()
        .isIn(['CC', 'TI', 'CE', 'PA']).withMessage('Tipo de documento no válido. Valores permitidos: CC, TI, CE, PA.'),

    body('documento')
        .optional()
        .trim()
        .isLength({ min: 5, max: 20 }).withMessage('Debe tener entre 5 y 20 caracteres.')
        .matches(onlyNumbers).withMessage('Solo debe contener números.')
        .custom(async (documento, { req }) => {
            if (documento) {
                const exists = await Usuario.findOne({
                    where: {
                        documento,
                        id: { [Op.ne]: req.params.id }
                    }
                });
                if (exists) throw new Error('Ya existe un usuario con ese documento.');
            }
            return true;
        }),

    body('nombre')
        .optional()
        .trim()
        .isLength({ max: 50 }).withMessage('Máximo 50 caracteres.')
        .matches(onlyLetters).withMessage('Solo debe contener letras.'),
    body('apellido')
        .optional()
        .trim()
        .isLength({ max: 50 }).withMessage('Máximo 50 caracteres.')
        .matches(onlyLetters).withMessage('Solo debe contener letras.'),

    body('correo')
        .optional()
        .trim()
        .isEmail().withMessage('Formato inválido.')
        .isLength({ max: 100 }).withMessage('Máximo 100 caracteres.')
        .custom(async (correo, { req }) => {
            if (correo) {
                const exists = await Usuario.findOne({
                    where: {
                        correo,
                        id: { [Op.ne]: req.params.id }
                    }
                });
                if (exists) throw new Error('Ya existe un usuario con ese correo.');
            }
            return true;
        }),

    body('rol_id')
        .optional()
        .isInt().withMessage('El rol debe ser un número entero.')
        .custom(async (rol_id) => {
            if (rol_id) {
                const rol = await Rol.findOne({ where: { id: rol_id, estado: true } });
                if (!rol) throw new Error('El rol especificado no existe o está inactivo.');
            }
            return true;
        })
];

// Validación para cambiar estado de usuario
export const cambiarEstadoUsuarioValidator = [
    body('estado')
        .isBoolean().withMessage('El estado debe ser un valor booleano.')
        .notEmpty().withMessage('El estado es requerido.')
];

// Validador para ID en params
export const idParamValidator = [
    param('id')
        .notEmpty().withMessage('El ID es requerido.')
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo.')
];
