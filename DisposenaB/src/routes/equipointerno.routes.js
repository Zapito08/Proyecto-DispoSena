import express from 'express';
// Importar correctamente el controlador de EquipoInterno
import * as EquipoInternoController from '../../controllers/v1/aprobacion_polizas/aprobacion_polizas.controller.js';
// Importar validadores de EquipoInterno
import {
  createEquipoInternoValidator,
  updateEquipoInternoValidator,
  idEquipoInternoValidator,
} from '../../middlewares/validators/aprobacion_polizas.validator.js';
import { verificarToken, verificarCuentaActiva, verificarRolOPermiso } from '../../middlewares/auth.middleware.js';
import { validateRequest } from "../../middlewares/validateRequest.middleware.js";
import { RolEnum } from '../enums/rol.enum.js';
import { PermisoEnum } from '../enums/permiso.enum.js';

const router = express.Router();

// Permiso para gestionar aprobación de pólizas
const PERMISO_GESTION = PermisoEnum.GESTIONAR_EQUIPO_INTERNO;
const ROLES_PERMITIDOS = [RolEnum.SUPERADMINISTRADOR, RolEnum.ADMINISTRADOR, RolEnum.EMPLEADO, RolEnum.USUARIO];

// --- RUTAS DE BÚSQUEDA Y LISTADO ---

// Ruta para obtener todos los equipos internos (con paginación y filtros)
router.get('/obtener',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(
      ROLES_PERMITIDOS,
      [PERMISO_GESTION]
    )
  ],
  EquipoInternoController.getEquipoInterno
);

// Ruta para obtener lista de equipos internos sin paginación
router.get('/list',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(
      ROLES_PERMITIDOS,
      [PERMISO_GESTION]
    )
  ],
  EquipoInternoController.getListEquipoInterno
);

// Ruta para obtener un equipo interno por ID
router.get('/:id',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  idEquipoInternoValidator,
  validateRequest,
  EquipoInternoController.showEquipoInterno
);

// Ruta para crear un nuevo equipo interno
router.post('/crear',
  createEquipoInternoValidator,
  validateRequest,
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  EquipoInternoController.storeEquipoInterno
);

// Ruta para actualizar un equipo interno existente
router.put('/actualizar/:id',
  updateEquipoInternoValidator,
  validateRequest,
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  EquipoInternoController.updateEquipoInterno
);


export default router;