import * as authService from '../../services/authService.js';
import { asyncHandler } from '../../middlewares/errorHandler.js';
import { ValidationError } from '../../utils/errors.js';
import { success, created, updated } from '../../utils/responseFormatter.js';
import { RolEnum } from '../../constants/index.js';

/**
 * Inicia sesión de usuario
 */
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ValidationError('Email y contrasena son requeridos');
    }

    const result = await authService.login(email, password);
    return success(res, result, 'Inicio de sesión exitoso');
});

/**
 * Registra un nuevo usuario
 */
export const register = asyncHandler(async (req, res) => {
    // Forzar que el registro público sólo cree usuarios con rol APRENDIZ.
    // Si en el futuro se permite que un admin cree usuarios con otros roles,
    // se podrá añadir una ruta protegida distinta.

    const userData = {
        ...req.body,
        rol: RolEnum.APRENDIZ // Forzar el rol a APRENDIZ para registros públicos
    };

    const result = await authService.register(userData);
    return created(res, result, 'Usuario registrado correctamente');
});

/**
 * Obtiene el perfil del usuario autenticado
 */
export const getMe = asyncHandler(async (req, res) => {
    return success(res, req.user);
});

/**
 * Actualiza el perfil del usuario autenticado
 */
export const updateProfile = asyncHandler(async (req, res) => {
    // Manejar la foto si se sube
    let updateData = { ...req.body };

    if (req.file) {
        updateData.foto = req.file.filename; // Guardar el nombre del archivo
    }

    // Normalizar campos
    updateData.nombre = updateData.nombre || updateData.nombre;
    updateData.apellido = updateData.apellido || updateData.apellido;

    const result = await authService.updateProfile(req.user.id, updateData);
    return updated(res, result, 'Perfil actualizado correctamente');
});

/**
 * Cambia la contrasena del usuario autenticado
 */
export const changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
        throw new ValidationError('Contrasena actual y nueva contrasena son requeridas');
    }

    const result = await authService.changePassword(req.user.id, currentPassword, newPassword, confirmPassword);
    return updated(res, result, 'Contraseña cambiada correctamente');
});

/**
 * Recupera la contrasena de un usuario por email
 */
export const forgotPasswordController = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        throw new ValidationError('El email es obligatorio');
    }

    const result = await authService.forgotPassword(email);
    return success(res, result, 'Correo de recuperación enviado');
});

/**
 * Restablece la contrasena usando el token recibido por correo
 */
export const resetPasswordController = asyncHandler(async (req, res) => {
    const { token, nueva_contrasena, confirmar_contrasena } = req.body;

    if (!token || !nueva_contrasena || !confirmar_contrasena) {
        throw new ValidationError('Todos los campos son obligatorios');
    }

    if (nueva_contrasena !== confirmar_contrasena) {
        throw new ValidationError('Las contrasenas no coinciden');
    }

    const result = await authService.resetPassword(token, nueva_contrasena);
    return success(res, result, 'Contrasena actualizada correctamente');
});
