import express from 'express';
import * as usuarioController from '../../src/controllers/usuarios/usuarios.controller.js';
import {
    createUsuarioValidator,
    updateUsuarioValidator,
    idParamValidator,
    cambiarEstadoUsuarioValidator
} from '../../src/middlewares/validator/usuario.validator.js';
import {
    verificarToken,
    verificarCuentaActiva,
    verificarRolOPermiso
} from '../../src/middlewares/auth.js';
import { RolEnum } from '../../src/enums/rol.enum.js';
import { PermisoEnum } from '../../src/enums/permiso.enum.js';

const router = express.Router();

// Obtener todos los usuarios con filtros y paginación
router.get('/',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMINISTRADOR, RolEnum.COORDINADOR, RolEnum.MESA_AYUDA],
            [PermisoEnum.GESTIONAR_USUARIOS]
        )
    ],
    usuarioController.getUsuarios
);

// Obtener lista simple de usuarios
router.get('/list',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMINISTRADOR, RolEnum.COORDINADOR],
            [PermisoEnum.GESTIONAR_USUARIOS]
        )
    ],
    usuarioController.getListUsuarios
);

// Crear un nuevo usuario
router.post('/',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMINISTRADOR, RolEnum.COORDINADOR],
            [PermisoEnum.CREAR_USUARIOS]
        )
    ],
    createUsuarioValidator,
    usuarioController.storeUsuario
);

// Obtener usuario por ID
router.get('/:id',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMINISTRADOR, RolEnum.COORDINADOR],
            [PermisoEnum.GESTIONAR_USUARIOS]
        )
    ],
    idParamValidator,
    usuarioController.showUsuario
);

// Actualizar usuario por ID
router.put('/:id',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMINISTRADOR],
            [PermisoEnum.GESTIONAR_USUARIOS]
        )
    ],
    [...idParamValidator, ...updateUsuarioValidator],
    usuarioController.updateUsuario
);

// Cambiar estado de usuario por ID
router.patch('/:id/estado',
    [
        verificarToken,
        verificarCuentaActiva,
        verificarRolOPermiso(
            [RolEnum.ADMINISTRADOR],
            [PermisoEnum.GESTIONAR_USUARIOS]
        )
    ],
    [...idParamValidator, ...cambiarEstadoUsuarioValidator],
    usuarioController.changeUsuarioStatus
);

export default router;
