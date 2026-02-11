import express from 'express';
import * as PrestamoController from '../controllers/prestamo.controller.js';
import { verificarToken, verificarCuentaActiva, verificarRolOPermiso } from '../middlewares/auth.js';
import { RolEnum, PermisoEnum } from '../constants/index.js';

const router = express.Router();

// Crear una solicitud de préstamo (accesible para usuarios autenticados)
router.post('/crear',
  [verificarToken, verificarCuentaActiva],
  PrestamoController.crearPrestamo
);

// Aprobar una solicitud de préstamo (solo MESA_AYUDA)
router.put('/:id/aprobar',
  [
    verificarToken,
    verificarCuentaActiva,
    // Permitimos explícitamente solo al rol MESA_AYUDA aprobar
    verificarRolOPermiso(
      [RolEnum.MESA_AYUDA],
      [PermisoEnum.APROBAR_SOLICITUDES]
    )
  ],
  PrestamoController.aprobarPrestamo
);

// Rechazar una solicitud de préstamo (solo MESA_AYUDA)
router.put('/:id/rechazar',
  [
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso(
      [RolEnum.MESA_AYUDA],
      [PermisoEnum.RECHAZAR_SOLICITUDES]
    )
  ],
  PrestamoController.rechazarPrestamo
);

export default router;
