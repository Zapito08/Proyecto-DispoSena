import { body, param } from "express-validator";

// =================================================================
// 1. Validador para ID (idPieza) (para rutas GET/PUT/DELETE /:id)
// =================================================================
const idPiezaValidator = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("El ID de la pieza debe ser un número entero positivo.")
    .notEmpty()
    .withMessage("El ID de la pieza es obligatorio."),
];

// =================================================================
// 2. Validador para CREAR una nueva Pieza
// =================================================================
const createPiezaValidator = [
  // tipo: varchar(100) | NOT NULL
  body("tipo")
    .trim()
    .notEmpty()
    .withMessage("El tipo de pieza es obligatorio.")
    .isLength({ max: 100 })
    .withMessage("El tipo de pieza no puede exceder los 100 caracteres."),

  // descripcion: varchar(200) | NOT NULL
  body("descripcion")
    .trim()
    .notEmpty()
    .withMessage("La descripción es obligatoria.")
    .isLength({ max: 200 })
    .withMessage("La descripción no puede exceder los 200 caracteres."),

  // marca: varchar(20) | NOT NULL
  body("marca")
    .trim()
    .notEmpty()
    .withMessage("La marca es obligatoria.")
    .isLength({ max: 20 })
    .withMessage("La marca no puede exceder los 20 caracteres."),

  // model: varchar(50) | NOT NULL
  body("model")
    .trim()
    .notEmpty()
    .withMessage("El modelo es obligatorio.")
    .isLength({ max: 50 })
    .withMessage("El modelo no puede exceder los 50 caracteres."),

  // serial: varchar(50) | NOT NULL
  body("serial")
    .trim()
    .notEmpty()
    .withMessage("El número de serie es obligatorio.")
    .isLength({ max: 50 })
    .withMessage("El número de serie no puede exceder los 50 caracteres."),

  // estado: varchar(50) | NOT NULL (Default: 'Activo')
  body("estado")
    .trim()
    .notEmpty()
    .withMessage("El estado es obligatorio.")
    .isLength({ max: 50 })
    .withMessage("El estado no puede exceder los 50 caracteres."),


  // color: varchar(50) | NULL
  body("color")
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage("El color no puede exceder los 50 caracteres."),
];

// =================================================================
// 3. Validador para ACTUALIZAR una Pieza
// =================================================================
const updatePiezaValidator = [
  // tipo: varchar(100) | NOT NULL
  body("tipo")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage("El tipo de pieza no puede exceder los 100 caracteres."),

  // descripcion: varchar(200) | NOT NULL
  body("descripcion")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 200 })
    .withMessage("La descripción no puede exceder los 200 caracteres."),

  // marca: varchar(20) | NOT NULL
  body("marca")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 20 })
    .withMessage("La marca no puede exceder los 20 caracteres."),

  // model: varchar(50) | NOT NULL
  body("model")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage("El modelo no puede exceder los 50 caracteres."),

  // serial: varchar(50) | NOT NULL
  body("serial")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage("El número de serie no puede exceder los 50 caracteres."),

  // estado: varchar(50) | NOT NULL
  body("estado")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage("El estado no puede exceder los 50 caracteres."),

  // qtPieza: longblob | NULL
  body("qrPieza")
    .optional({ nullable: true, checkFalsy: true })
    .custom((value, { req }) => {
      return true;
    }),

  // color: varchar(50) | NULL
  body("color")
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage("El color no puede exceder los 50 caracteres."),
];

export {
  createPiezaValidator,
  updatePiezaValidator,
  idPiezaValidator,
};