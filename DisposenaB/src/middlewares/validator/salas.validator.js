import { body, param } from "express-validator";

// =================================================================
// 1. Validador para ID (idSala) (para rutas GET/PUT/DELETE /:id)
// =================================================================
const idSalasValidator = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("El ID de la sala debe ser un número entero positivo.")
    .notEmpty()
    .withMessage("El ID de la sala es obligatorio."),
];

// =================================================================
// 2. Validador para CREAR una nueva Sala
// =================================================================
const createSalasValidator = [
  // nombreala: varchar(50) | NOT NULL
  body("nombreala")
    .trim()
    .notEmpty()
    .withMessage("El nombre de la sala es obligatorio.")
    .isLength({ max: 50 })
    .withMessage("El nombre de la sala no puede exceder los 50 caracteres."),

  // descripcion: varchar(255) | NULL
  body("descripcion")
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 255 })
    .withMessage("La descripción no puede exceder los 255 caracteres."),

  // estado: varchar(30) | NOT NULL (Default: 'Disponible')
  body("estado")
    .trim()
    .notEmpty()
    .withMessage("El estado de la sala es obligatorio.")
    .isLength({ max: 30 })
    .withMessage("El estado no puede exceder los 30 caracteres.")
    // Opcional: Si el estado solo puede ser un conjunto de valores fijos (e.g., 'Disponible', 'Ocupada', 'Mantenimiento'), usa:
    // .isIn(['Disponible', 'Ocupada', 'Mantenimiento'])
    // .withMessage("El estado debe ser 'Disponible', 'Ocupada' o 'Mantenimiento'."),
];

// =================================================================
// 3. Validador para ACTUALIZAR una Sala
// =================================================================
const updateSalasValidator = [
  // nombreala: varchar(50) | NOT NULL
  body("nombreala")
    // Usamos optional con checkFalsy para permitir que el campo no se envíe en la actualización,
    // pero si se envía con un valor, este debe pasar las validaciones.
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage("El nombre de la sala no puede exceder los 50 caracteres."),

  // descripcion: varchar(255) | NULL
  body("descripcion")
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ max: 255 })
    .withMessage("La descripción no puede exceder los 255 caracteres."),

  // estado: varchar(30) | NOT NULL
  body("estado")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 30 })
    .withMessage("El estado no puede exceder los 30 caracteres."),
];

export {
  createSalasValidator,
  updateSalasValidator,
  idSalasValidator,
};