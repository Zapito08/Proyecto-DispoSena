import express from 'express';
import * as rolController from '../../src/controllers/roles/rol.controller.js';
import {
    createRolValidator,
    updateRolValidator,
    idParamValidator,
    cambiarEstadoRolValidator
} from '../../src/middlewares/validator/rol.validator.js';
import {
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso
} from '../../src/middlewares/auth.js';
import { RolEnum } from '../../src/enums/rol.enum.js';
import { PermisoEnum } from '../../src/enums/permiso.enum.js';

const router = express.Router();

// Obtener todos los roles con filtros y paginación
router.get('/',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMIN_EDUCATIVA],
            [PermisoEnum.GESTIONAR_ROLES]
        )
    ],
    rolController.getRoles
);

// Obtener lista simple de roles activos
router.get('/list',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMIN_EDUCATIVA],
            [PermisoEnum.GESTIONAR_ROLES]
        )
    ],
    rolController.getListRoles
);

// Crear un nuevo rol
router.post('/',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMIN_EDUCATIVA],
            [PermisoEnum.CREAR_ROLES]
        )
    ],
    createRolValidator,
    rolController.storeRol
);

// Obtener rol por ID
router.get('/:id',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMIN_EDUCATIVA],
            [PermisoEnum.GESTIONAR_ROLES]
        )
    ],
    idParamValidator,
    rolController.showRol
);

// Actualizar rol por ID
router.put('/:id',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMIN_EDUCATIVA],
            [PermisoEnum.GESTIONAR_ROLES]
        )
    ],
    [...idParamValidator, ...updateRolValidator],
    rolController.updateRol
);

// Cambiar estado de rol por ID
router.patch('/:id/estado',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMIN_EDUCATIVA],
            [PermisoEnum.GESTIONAR_ROLES]
        )
    ],
    [...idParamValidator, ...cambiarEstadoRolValidator],
    rolController.changeRolStatus
);

export default router;
