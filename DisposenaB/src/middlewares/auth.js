import { verifyToken } from '../utils/auth.js';
import * as usuarioRepository from '../repositories/usuarios.repository.js';
import * as rolRepository from '../repositories/rol.repository.js';
import { UnauthorizedError, ForbiddenError } from '../utils/errors.js';
import { TenantLevel, RolEnum } from '../constants/system.enum.js';

/**
 * Middleware de Autenticación
 */
export const authenticate = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        if (!token) throw new UnauthorizedError('Token no proporcionado');

        const decoded = verifyToken(token);
        if (!decoded) throw new UnauthorizedError('Token inválido o expirado');

        const usuario = await usuarioRepository.showUsuarioRepository(decoded.id);
        if (!usuario || !usuario.estado) throw new UnauthorizedError('Usuario no autorizado');

        req.user = usuario;
        await addTenantContext(req);
        next();
    } catch (error) {
        next(error);
    }
};

/**
 * Middleware de Autorización por Roles
 */
export const authorize = (...roles) => {
    return async (req, res, next) => {
        try {
            if (!req.user) return next(new UnauthorizedError('No autenticado'));

            if (req.user.rol_id) {
                const rol = await rolRepository.showRolRepository(req.user.rol_id);
                if (!rol || !roles.includes(rol.codigo)) {
                    return next(new ForbiddenError('No tiene permisos para realizar esta acción'));
                }
                return next();
            }

            return next(new ForbiddenError('No tiene permisos para realizar esta acción'));
        } catch (error) {
            next(error);
        }
    };
};

/**
 * Middleware de Autorización por Permisos
 */
export const checkPermission = (...permisos) => {
    return async (req, res, next) => {
        try {
            if (!req.user) return next(new UnauthorizedError('No autenticado'));
            if (!req.user.rol_id) return next();

            const rol = await rolRepository.showRolRepository(req.user.rol_id);
            if (!rol || !rol.permisos) return next(new ForbiddenError('No tiene permisos para realizar esta acción'));

            const permisosUsuario = rol.permisos.map(p => p.codigo);
            const tienePermiso = permisos.some(permiso => permisosUsuario.includes(permiso));

            if (!tienePermiso) return next(new ForbiddenError('No tiene permisos para realizar esta acción'));

            req.userPermissions = permisosUsuario;
            next();
        } catch (error) {
            next(error);
        }
    };
};

/**
 * Middleware de Autorización Combinada
 */
export const authorizeWithPermissions = (options = {}) => {
    const { roles = [], permisos = [] } = options;

    return async (req, res, next) => {
        try {
            if (!req.user) return next(new UnauthorizedError('No autenticado'));

            if (req.user.rol_id) {
                const rol = await rolRepository.showRolRepository(req.user.rol_id);
                if (!rol) return next(new ForbiddenError('No tiene permisos para realizar esta acción'));

                const tieneRol = roles.length === 0 || roles.includes(rol.codigo);
                if (tieneRol) return next();

                if (permisos.length > 0 && rol.permisos) {
                    const permisosUsuario = rol.permisos.map(p => p.codigo);
                    const tienePermiso = permisos.some(permiso => permisosUsuario.includes(permiso));
                    if (tienePermiso) {
                        req.userPermissions = permisosUsuario;
                        return next();
                    }
                }
            }

            return next(new ForbiddenError('No tiene permisos para realizar esta acción'));
        } catch (error) {
            next(error);
        }
    };
};

/**
 * Middleware de Multi-Tenancy
 */
export const checkMultiTenant = (req, res, next) => {
    addTenantContext(req);
    next();
};

/**
 * Middleware para verificar token JWT
 */
export const verificarToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        if (!token) throw new UnauthorizedError('Token no proporcionado');

        const decoded = verifyToken(token);
        if (!decoded) throw new UnauthorizedError('Token inválido o expirado');

        const usuario = await usuarioRepository.showUsuarioRepository(decoded.id);
        if (!usuario) throw new UnauthorizedError('Usuario no encontrado');

        req.user = usuario;
        await addTenantContext(req);
        next();
    } catch (error) {
        next(error);
    }
};

/**
 * Middleware para verificar que la cuenta esté activa
 */
export const verificarCuentaActiva = async (req, res, next) => {
    try {
        if (!req.user || !req.user.estado) {
            return next(new UnauthorizedError('Cuenta inactiva'));
        }
        next();
    } catch (error) {
        next(error);
    }
};

/**
 * Middleware para verificar rol o permiso
 */
export const verificarRolOPermiso = (options = {}) => {
    const { roles = [], permisos = [] } = options;

    return async (req, res, next) => {
        try {
            if (!req.user) return next(new UnauthorizedError('No autenticado'));

            if (req.user.rol_id) {
                const rol = await rolRepository.showRolRepository(req.user.rol_id);
                if (!rol) return next(new ForbiddenError('No tiene permisos para realizar esta acción'));

                const tieneRol = roles.length === 0 || roles.includes(rol.codigo);
                if (tieneRol) return next();

                if (permisos.length > 0 && rol.permisos) {
                    const permisosUsuario = rol.permisos.map(p => p.codigo);
                    const tienePermiso = permisos.some(permiso => permisosUsuario.includes(permiso));
                    if (tienePermiso) {
                        req.userPermissions = permisosUsuario;
                        return next();
                    }
                }
            }

            return next(new ForbiddenError('No tiene permisos para realizar esta acción'));
        } catch (error) {
            next(error);
        }
    };
};

/**
 * Helper para agregar contexto de tenant
 */
const addTenantContext = async (req) => {
    const user = req.user;
    if (!user || !user.rol_id) {
        req.tenantContext = { level: TenantLevel.NACIONAL };
        return;
    }

    try {
                const rol = await rolRepository.showRolRepository(user.rol_id);
        if (!rol) {
            req.tenantContext = { level: TenantLevel.NACIONAL };
            return;
        }        switch (rol.codigo) {
            case RolEnum.ADMIN_EDUCATIVA:
                req.tenantContext = { level: TenantLevel.NACIONAL };
                break;

            case RolEnum.COORDINADOR:
                req.tenantContext = {
                    level: TenantLevel.REGIONAL,
                    regional_id: user.regional_id
                };
                break;

            case RolEnum.INSTRUCTOR:
            case RolEnum.MESA_AYUDA:
                req.tenantContext = {
                    level: TenantLevel.CENTRO,
                    centro_id: user.centro_id,
                    regional_id: user.regional_id
                };
                break;

            case RolEnum.APRENDIZ:
                req.tenantContext = {
                    level: TenantLevel.CENTRO,
                    centro_id: user.centro_id
                };
                break;

            default:
                if (user.centro_id) {
                    req.tenantContext = {
                        level: TenantLevel.CENTRO,
                        centro_id: user.centro_id,
                        regional_id: user.regional_id
                    };
                } else if (user.regional_id) {
                    req.tenantContext = {
                        level: TenantLevel.REGIONAL,
                        regional_id: user.regional_id
                    };
                } else {
                    req.tenantContext = { level: TenantLevel.NACIONAL };
                }
                break;
        }
    } catch (error) {
        console.error('Error al obtener contexto de tenant:', error);
        req.tenantContext = { level: TenantLevel.NACIONAL };
    }
};
