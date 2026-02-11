import { HttpStatus, EstadoPrestamo } from '../constants/index.js';
import { RolEnum } from '../constants/index.js';
import * as rolRepository from '../repositories/rol.repository.js';

// Controlador ligero para solicitudes de préstamo (stub en memoria)
const prestamoStore = []; // arreglo en memoria para pruebas rápidas

const ACTIVE_STATES = [EstadoPrestamo.PENDIENTE, EstadoPrestamo.ENTREGADO, 'APROBADO'];

export const crearPrestamo = async (req, res) => {
  const data = req.body || {};
  const solicitanteId = req.user ? req.user.id : null;

  // Si el solicitante es APRENDIZ, verificar que no tenga préstamos activos
  try {
    let isAprendiz = false;
    if (req.user && req.user.rol) {
      // si el usuario trae el objeto rol
      const roleCode = req.user.rol.codigo || req.user.Rol.rol || req.user.rol;
      isAprendiz = roleCode === RolEnum.APRENDIZ;
    } else if (req.user && req.user.rol_id) {
      const rol = await rolRepository.showRolRepository(req.user.rol_id);
      if (rol && rol.codigo) isAprendiz = rol.codigo === RolEnum.APRENDIZ;
    }

    if (isAprendiz) {
      const tieneActivo = prestamoStore.some(p => p.solicitante_id === solicitanteId && ACTIVE_STATES.includes(p.estado));
      if (tieneActivo) {
        return res.status(HttpStatus.CONFLICT).json({ success: false, message: 'El aprendiz ya tiene un préstamo activo' });
      }
    }
  } catch (err) {
    // si falla la verificación de rol no bloquear la operación por culpa del chequeo
    console.error('Error verificando rol del usuario:', err);
  }

  const id = prestamoStore.length + 1;
  const prestamo = {
    id,
    tipo: data.tipo || 'pieza', // 'pieza' o 'equipo'
    item_id: data.item_id || null,
    solicitante_id: solicitanteId,
    fecha: new Date().toISOString(),
    estado: EstadoPrestamo.PENDIENTE,
    sala_id: data.sala_id || null,
    datos: data
  };
  prestamoStore.push(prestamo);
  return res.status(HttpStatus.CREATED).json({ success: true, data: prestamo });
};

export const aprobarPrestamo = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const prestamo = prestamoStore.find(p => p.id === id);
  if (!prestamo) return res.status(HttpStatus.NOT_FOUND).json({ success: false, message: 'Préstamo no encontrado' });
  prestamo.estado = 'APROBADO';
  prestamo.aprobado_por = req.user ? req.user.id : null;
  prestamo.fecha_aprobacion = new Date().toISOString();
  return res.status(HttpStatus.OK).json({ success: true, data: prestamo });
};

export const rechazarPrestamo = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const prestamo = prestamoStore.find(p => p.id === id);
  if (!prestamo) return res.status(HttpStatus.NOT_FOUND).json({ success: false, message: 'Préstamo no encontrado' });
  prestamo.estado = 'RECHAZADO';
  prestamo.rechazado_por = req.user ? req.user.id : null;
  prestamo.fecha_rechazo = new Date().toISOString();
  prestamo.motivo = req.body.motivo || null;
  return res.status(HttpStatus.OK).json({ success: true, data: prestamo });
};

export default {
  crearPrestamo,
  aprobarPrestamo,
  rechazarPrestamo
};
