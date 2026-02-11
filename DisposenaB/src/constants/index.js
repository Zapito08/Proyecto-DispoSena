/**
 * 🎯 Constantes y Enums del Sistema
 * Evita hardcodear valores en el código
 */

/**
 * 🧑‍💼 Roles del Sistema
 */
export const RolEnum = {
    APRENDIZ: 'APRENDIZ',
    COORDINADOR: 'COORDINADOR',
    MESA_AYUDA: 'MESA_AYUDA',
    INSTRUCTOR: 'INSTRUCTOR',
    ADMIN_EDUCATIVA: 'ADMIN_EDUCATIVA'
};

/**
 * 🔐 Permisos del Sistema
 */
export const PermisoEnum = {
    // Usuarios
    VER_USUARIOS: 'usuarios:ver',
    CREAR_USUARIOS: 'usuarios:crear',
    EDITAR_USUARIOS: 'usuarios:editar',
    ELIMINAR_USUARIOS: 'usuarios:eliminar',

    // Roles
    VER_ROLES: 'roles:ver',
    CREAR_ROLES: 'roles:crear',
    EDITAR_ROLES: 'roles:editar',
    ELIMINAR_ROLES: 'roles:eliminar',

    // Permisos
    VER_PERMISOS: 'permisos:ver',
    ASIGNAR_PERMISOS: 'permisos:asignar',

    // Solicitudes
    VER_SOLICITUDES: 'solicitudes:ver',
    CREAR_SOLICITUDES: 'solicitudes:crear',
    EDITAR_SOLICITUDES: 'solicitudes:editar',
    ELIMINAR_SOLICITUDES: 'solicitudes:eliminar',
    ENVIAR_SOLICITUDES: 'solicitudes:enviar',
    REVISAR_SOLICITUDES: 'solicitudes:revisar',
    APROBAR_SOLICITUDES: 'solicitudes:aprobar',
    RECHAZAR_SOLICITUDES: 'solicitudes:rechazar',

    // Equipos
    VER_EQUIPOS: 'equipos:ver',
    CREAR_EQUIPOS: 'equipos:crear',
    EDITAR_EQUIPOS: 'equipos:editar',
    ELIMINAR_EQUIPOS: 'equipos:eliminar',
    PRESTAR_EQUIPOS: 'equipos:prestar',

    // Reportes
    VER_REPORTES: 'reportes:ver',
    EXPORTAR_REPORTES: 'reportes:exportar'
};

/**
 * ⚙️ Estados Generales
 */
export const EstadoGeneral = {
    ACTIVO: true,
    INACTIVO: false
};

/**
 * 📄 Estados de Solicitud
 */
export const EstadoSolicitud = {
    BORRADOR: 'BORRADOR',
    ENVIADO: 'ENVIADO',
    EN_REVISION: 'EN_REVISION',
    APROBADO: 'APROBADO',
    RECHAZADO: 'RECHAZADO'
};

/**
 * 📦 Estados de Préstamo
 */
export const EstadoPrestamo = {
    PENDIENTE: 'PENDIENTE',
    ENTREGADO: 'ENTREGADO',
    DEVUELTO: 'DEVUELTO',
    CANCELADO: 'CANCELADO'
};

/**
 * 🌐 Códigos HTTP
 */
export const HttpStatus = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_ERROR: 500
};

/**
 * 🚨 Códigos de Error de Aplicación
 */
export const ErrorCode = {
    VALIDATION: 'VALIDATION_ERROR',
    NOT_FOUND: 'NOT_FOUND',
    UNAUTHORIZED: 'UNAUTHORIZEDD'
    };