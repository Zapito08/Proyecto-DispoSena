import express from 'express';
import authRoutes from './authRoutes.js';
import usuarioRoutes from './usuarios.routes.js';
import piezaRoutes from './pieza.routes.js';
import salasRoutes from './salas.routes.js';
import prestamoRoutes from './prestamo.routes.js';
//import centroRoutes from './centroRoutes.js';
import rolRoutes from './rol.routes.js';
//import perfilRoutes from './perfilRoutes.js';

const router = express.Router();

// Autenticación
router.use('/auth', authRoutes);

// Gestión de Usuarios
router.use('/usuarios', usuarioRoutes);

// Sistema de Roles y Permisos
router.use('/roles', rolRoutes);

router.use('/pieza', piezaRoutes);

router.use('/salas', salasRoutes);

// Rutas de préstamo
router.use('/prestamo', prestamoRoutes);


// Estructura Organizacional
//router.use('/centros', centroRoutes);


// Perfil de Usuario
//router.use('/perfil', perfilRoutes);

export default router;
