import * as usuarioRepository from '../../src/repositories/usuarios.repository.js';
import * as rolRepository from '../../src/repositories/rol.repository.js';
import { hashPassword, comparePassword, generateToken } from '../../src/utils/auth.js';
import { UnauthorizedError, ConflictError, NotFoundError } from '../../src/utils/errors.js'; // Asegúrate de importar NotFoundError si no existe
import { RolEnum } from '../../src/constants/index.js';
//import { sendEmail } from '../utils/email.js'; // Descomenta si usas esta función
import crypto from 'crypto';


/**
 * Inicia sesión de usuario
 * @param {string} email - Email del usuario
 * @param {string} password - Contraseña del usuario
 * @returns {Promise<Object>} Token y datos del usuario
 */
export const login = async (email, password) => {
    console.log('1. Intento de login para email:', email);
    const usuario = await usuarioRepository.findByEmail(email);

    if (!usuario) {
        console.log('2. Falla: Usuario no encontrado.');
        throw new UnauthorizedError('Credenciales inválidas');
    }

    if (!usuario.estado) {
        console.log('3. Falla: Usuario inactivo.');
        throw new UnauthorizedError('Usuario inactivo');
    }


    const isValidPassword = await comparePassword(password, usuario.contrasena);

    if (!isValidPassword) {
        console.log('4. Falla: Contraseña incorrecta.');
        throw new UnauthorizedError('Credenciales inválidas');
    }

    console.log('5. Éxito: Usuario logueado.');

    const token = generateToken({
        id: usuario.id,
        email: usuario.email,
        // CORRECCIÓN CLAVE: Usar el código del rol que viene de la relación 'Rol'.
        // Se añade un fallback a 'usuario.rol' por seguridad, aunque 'usuario.Rol.codigo' debería existir.
        rol: usuario.Rol ? usuario.Rol.codigo : usuario.rol
    });

    return {
        token,
        // CORRECCIÓN: Cambiar 'user' por 'usuario' para que coincida con lo que espera el frontend.
        usuario: {
            id: usuario.id,
            nombre: usuario.nombre, // Mantener por consistencia con otros servicios
            apellido: usuario.apellido, // Mantener por consistencia
            documento: usuario.documento,
            email: email,
            rol_id: usuario.rol_id,
            regional_id: usuario.regional_id,
            centro_id: usuario.centro_id,
            Rol: usuario.Rol ? {
                id: usuario.Rol.id,
                nombre: usuario.Rol.rol,
                codigo: usuario.Rol.codigo,
                permisos: usuario.Rol.permisos
            } : null
        }
    }; 
};

/**
 * Registra un nuevo usuario
 * @param {Object} userData - Datos del usuario
 * @returns {Promise<Object>} Usuario creado
 */
export const register = async (userData) => {
    console.log('userData recibido en register:', JSON.stringify(userData, null, 2));

    // Nota: findByEmail busca por 'correo' o 'email'. Tu JSON usa 'correo'.
    const existingUser = await usuarioRepository.findByEmail(userData.correo || userData.email);

    if (existingUser) {
        throw new ConflictError('El email ya está registrado');
    }

    // Determinar rol_id: puede venir como rol_id (num) o como rol (código). Si no viene, usar rol por defecto (revisor)
    let rolId = userData.rol_id;

    if (!rolId) {
        if (userData.rol) {
            const rol = await rolRepository.findRolByNombreRepository(userData.rol);
            if (!rol) {
                throw new ConflictError(`Rol no encontrado: ${userData.rol}`);
            }
            rolId = rol.id;
        } else {
            // usar rol por defecto del sistema
            const defaultRol = await rolRepository.findRolByNombreRepository(RolEnum.APRENDIZ);
            if (!defaultRol) {
                throw new ConflictError('Rol por defecto (Aprendiz) no encontrado.');
            }
            rolId = defaultRol.id;
        }
    }

    const hashedPassword = await hashPassword(userData.contrasena);

    console.log('Campos que se van a guardar:');
    // Se usa 'nombre' y 'apellido' que vienen del frontend.
    console.log('nombre:', userData.nombre);
    console.log('apellido:', userData.apellido);
    console.log('documento:', userData.documento);
    console.log('correo:', userData.correo);
    console.log('rol_id:', rolId);
    
    const usuarioData = {
        // 🎯 CORRECCIÓN: Usar los campos del formulario ('nombre'/'apellido') y mapearlos a los campos de la DB ('nombre'/'apellido').
        nombre: userData.nombre,
        apellido: userData.apellido,
        tipo_documento: userData.tipo_documento,
        documento: userData.documento,
        correo: userData.correo,
        contrasena: hashedPassword,
        rol_id: rolId
    };

    console.log('usuarioData final:', JSON.stringify(usuarioData, null, 2));

    // El repositorio debe usar 'nombre' y 'apellido' para guardar, lo cual ya se le pasa
    const usuario = await usuarioRepository.storeUsuarioRepository(usuarioData);

    return {
        id: usuario.id,
        nombre: usuario.nombre || usuario.nombre,
        apellido: usuario.apellido || usuario.apellido,
        documento: usuario.documento,
        correo: usuario.correo || usuario.email,
        rol: usuario.rol
    };
};

/**
 * Actualiza el perfil del usuario
 * @param {number} userId - ID del usuario
 * @param {Object} userData - Datos del usuario a actualizar
 * @returns {Promise<Object>} Usuario actualizado
 */
export const updateProfile = async (userId, userData) => {
    // Actualiza usando la función del repositorio
    const usuario = await usuarioRepository.updateUsuarioRepository(userId, userData);

    // Retornar usuario con rol incluido y numero_ficha
    return {
        id: usuario.id,
        nombre: usuario.nombre || usuario.nombre,
        apellido: usuario.apellido || usuario.apellido,
        correo: usuario.correo || usuario.email,
        foto: usuario.foto,
        rol: usuario.rol,
        rol_id: usuario.rol_id,
        regional_id: usuario.regional_id,
        centro_id: usuario.centro_id,
        Rol: usuario.Rol ? {
            id: usuario.Rol.id,
            nombre: usuario.Rol.rol,
            codigo: usuario.Rol.codigo,
            permisos: usuario.Rol.permisos
        } : null
    };
};

/**
 * Cambia la contrasena del usuario
 * @param {number} userId - ID del usuario
 * @param {string} currentPassword - Contrasena actual
 * @param {string} newPassword - Nueva contrasena
 * @returns {Promise<Object>} Mensaje de éxito
 */
export const changePassword = async (userId, currentPassword, newPassword) => {
    // Necesitamos obtener el usuario con la contraseña incluida
    const usuario = await usuarioRepository.findByIdWithPassword(userId);

    if (!usuario) {
        throw new UnauthorizedError('Usuario no encontrado');
    }

    if (!usuario.password) {
        throw new UnauthorizedError('Usuario no tiene contraseña configurada');
    }

    const isValidPassword = await comparePassword(currentPassword, usuario.password);

    if (!isValidPassword) {
        throw new UnauthorizedError('Contraseña actual incorrecta');
    }

    const hashedPassword = await hashPassword(newPassword);

    await usuarioRepository.update(userId, { password: hashedPassword });

    return { message: 'Contrasena actualizada correctamente' };
};

/**
 * Recupera la contrasena de un usuario por email
 * @param {string} email - Email del usuario
 * @returns {Promise<Object>} Resultado de la actualización
 */
export const forgotPassword = async (email) => {
    const usuario = await usuarioRepository.findByEmail(email);

    // *** NOTA: Asegúrate de que NotFoundError esté importado en la parte superior. ***
    if (!usuario) {
        throw new NotFoundError('No existe un usuario con ese email'); 
    }

    // Generar token único
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiration = new Date(Date.now() + 60 * 60 * 1000); // 1 hora

    // Guardar token y expiración en DB
    await usuarioRepository.saveResetToken(usuario.id, resetToken, expiration);

    // Enviar correo con enlace
    const resetLink = `https://tuapp.com/reset-password?token=${resetToken}`;

    // Descomenta y utiliza si tienes implementado sendEmail
    /*
    await sendEmail({
        to: email,
        subject: 'Recuperación de contrasena',
        html: `
        <p>Hola ${usuario.nombre || 'usuario'},</p>
        <p>Haz clic en el siguiente botón para cambiar tu contrasena:</p>
        <a href="${resetLink}" style="padding:10px 20px; background:#007bff; color:#fff; text-decoration:none; border-radius:5px;">Cambiar contrasena</a>
        <p>Este enlace expirará en 1 hora.</p>
      `
    });
    */

    return {
        message: 'Correo de recuperación enviado'
    };
};

/**
 * Restablece la contrasena usando el token recibido por correo
 * @param {string} token - Token de recuperación
 * @param {string} nuevaContrasena - Nueva contrasena
 * @returns {Promise<Object>} Resultado de la actualización
 */
export const resetPassword = async (token, nuevaContraseña) => {
    const usuario = await usuarioRepository.findByResetToken(token);

    if (!usuario) {
        throw new UnauthorizedError('Token inválido o expirado');
    }

    const hashedPassword = await hashPassword(nuevaContraseña);

    await usuarioRepository.update(usuario.id, { password: hashedPassword });

    await usuarioRepository.clearResetToken(usuario.id);

    // Descomenta y utiliza si tienes implementado sendEmail
    /*
    await sendEmail({
        to: usuario.email,
        subject: 'Contrasena actualizada con éxito',
        html: `
        <p>Hola ${usuario.nombre || 'usuario'},</p>
        <p>Tu contrasena ha sido actualizada correctamente.</p>
        <p>Si no realizaste esta acción, por favor contacta al soporte.</p>
      `
    });
    */

    return {
        message: 'Contrasena actualizada correctamente'
    };
};