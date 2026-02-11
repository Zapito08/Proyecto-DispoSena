// src/middlewares/rol.middleware.js
import { RolEnum } from '../enums/rol.enum.js';

/**
 * Verifica si el usuario tiene uno de los roles permitidos
 * @param {Array<string>} rolesPermitidos - Lista de roles válidos
 */
export const verificarRol = (rolesPermitidos = []) => {
    return (req, res, next) => {
        const usuario = req.usuario;

        if (!usuario || !usuario.rol || !usuario.Rol.rol) {
            return res.status(403).json({
                success: false,
                message: 'No se pudo determinar el rol del usuario'
            });
        }

        const tieneRolPermitido = rolesPermitidos.includes(usuario.Rol.rol);

        if (!tieneRolPermitido) {
            return res.status(403).json({
                success: false,
                message: `Acceso denegado. Se requiere uno de los siguientes roles: ${rolesPermitidos.join(', ')}`
            });
        }

        next();
    };
};
