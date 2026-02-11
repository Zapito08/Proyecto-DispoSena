import express from 'express';
// Importar correctamente el controlador de Salas
import * as SalasController from '../controllers/salas/salas.controller.js';
// Importar validadores de Salas
import {
  createSalasValidator,
  updateSalasValidator,
  idSalasValidator,
} from '../middlewares/validator/salas.validator.js';
import { verificarToken, verificarCuentaActiva, verificarRolOPermiso } from '../middlewares/auth.js';
import { validateRequest } from "../middlewares/validateRequest.middleware.js";
import { RolEnum } from '../enums/rol.enum.js';
import { PermisoEnum } from '../enums/permiso.enum.js';

const router = express.Router();

// Permiso para gestionar aprobación de pólizas
const PERMISO_GESTION = PermisoEnum.GESTIONAR_SALAS;
const ROLES_PERMITIDOS = [RolEnum.SUPERADMINISTRADOR, RolEnum.ADMINISTRADOR, RolEnum.EMPLEADO, RolEnum.USUARIO];

// --- RUTAS DE BÚSQUEDA Y LISTADO ---

// Ruta para obtener todas las salas (con paginación y filtros)
router.get('/obtener',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(
      ROLES_PERMITIDOS,
      [PERMISO_GESTION]
    )
  ],
  SalasController.getSalas
);

// Ruta para obtener lista de salas sin paginación
router.get('/list',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(
      ROLES_PERMITIDOS,
      [PERMISO_GESTION]
    )
  ],
  SalasController.getListSalas
);

// Ruta para obtener una sala por ID
router.get('/:id',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  idSalasValidator,
  validateRequest,
  SalasController.showSalas
);

// Ruta para crear una nueva sala
router.post('/crear',
  createSalasValidator,
  validateRequest,
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  SalasController.storeSalas
);

// Ruta para actualizar una sala existente
router.put('/actualizar/:id',
  updateSalasValidator,
  validateRequest,
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  SalasController.updateSalas
);


export default router;