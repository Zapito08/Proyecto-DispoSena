import express from 'express';
// 🚨 CORRECCIÓN: Usar import * as para named exports
import * as PiezaController from '../controllers/pieza/pieza.controller.js'; 

// Rutas corregidas: ../middlewares/...
import {
  createPiezaValidator,
  updatePiezaValidator,
  idPiezaValidator,
} from '../middlewares/validator/pieza.validator.js'; 
import { 
  verificarToken, 
  verificarCuentaActiva, 
  verificarRolOPermiso 
} from '../middlewares/auth.js'; 
import { validateRequest } from "../middlewares/validateRequest.middleware.js"; 
import { RolEnum } from '../enums/rol.enum.js';
import { PermisoEnum } from '../enums/permiso.enum.js';

const router = express.Router();

// Permiso para gestionar Pieza
const PERMISO_GESTION = PermisoEnum.GESTIONAR_PIEZAS;
const ROLES_PERMITIDOS = [RolEnum.SUPERADMINISTRADOR, RolEnum.ADMINISTRADOR, RolEnum.EMPLEADO, RolEnum.USUARIO];

// --- RUTAS DE BÚSQUEDA Y LISTADO ---

// Línea ~28
// Ruta para obtener todas las piezas (con paginación y filtros)
router.get('/obtener',
	[ // Argumento 1: Array de Middlewares
		verificarToken,
		verificarCuentaActiva,
		verificarRolOPermiso(
			ROLES_PERMITIDOS,
			[PERMISO_GESTION]
		)
	], // <-- ¡Asegúrate de que esta coma SÍ exista!
	PiezaController.getListPieza // Usar la función exportada correctamente
);  
router.get('/list',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  PiezaController.getListPieza
);

router.get('/:id',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  idPiezaValidator, 
  validateRequest,
  PiezaController.showPieza
);

// --- RUTAS DE ESCRITURA ---

router.post('/crear',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  createPiezaValidator, 
  validateRequest,
  PiezaController.storePieza
);

router.put('/actualizar/:id',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  idPiezaValidator, 
  updatePiezaValidator, 
  validateRequest,
  PiezaController.updatePieza
);

router.delete('/eliminar/:id',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(ROLES_PERMITIDOS, [PERMISO_GESTION])
  ],
  idPiezaValidator, 
  validateRequest,
  PiezaController.deletePieza 
);

export default router;