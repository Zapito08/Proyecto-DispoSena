-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 15-11-2025 a las 19:04:23
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `dbdisposena`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `perfil`
--

CREATE TABLE `perfil` (
  `idPerfil` int(11) NOT NULL,
  `documentoPerfil` varchar(10) NOT NULL,
  `nombrePerfil` varchar(100) NOT NULL,
  `rh` varchar(3) DEFAULT NULL,
  `centro` varchar(200) NOT NULL DEFAULT 'Centro Del diseño y Manufactura Del Cuero',
  `ficha` varchar(10) DEFAULT NULL,
  `telefono` varchar(10) DEFAULT NULL,
  `fechaExpedicion` varchar(10) DEFAULT NULL,
  `correoSena` varchar(200) DEFAULT NULL,
  `correo` varchar(200) DEFAULT NULL,
  `foto` longblob DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pieza`
--

CREATE TABLE `pieza` (
  `idPieza` int(11) NOT NULL,
  `tipo` varchar(100) NOT NULL,
  `descripcion` varchar(200) NOT NULL,
  `marca` varchar(20) NOT NULL,
  `model` varchar(50) NOT NULL,
  `serial` varchar(50) NOT NULL,
  `estado` varchar(50) NOT NULL DEFAULT 'Activo',
  `qrPieza` longblob DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `prestamoequipo`
--

CREATE TABLE `prestamoequipo` (
  `idPrestamoEquipo` int(11) NOT NULL,
  `DocPrestador` varchar(10) NOT NULL,
  `nombrePrestador` varchar(100) DEFAULT NULL,
  `fechaPrestamo` varchar(50) NOT NULL,
  `ticPrestador` varchar(100) NOT NULL,
  `fechaDevolucion` varchar(50) DEFAULT NULL,
  `ticRecibe` varchar(50) DEFAULT NULL,
  `estado` varchar(50) NOT NULL DEFAULT 'Por Aprobar',
  `idPieza` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `id` int(11) NOT NULL,
  `rol` varchar(100) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `es_registrable` tinyint(1) DEFAULT 0,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`id`, `rol`, `descripcion`, `es_registrable`, `estado`, `created_at`, `updated_at`) VALUES
(1, 'APRENDIZ', 'Usuario que puede registrarse por sí mismo', 1, 1, '2025-10-23 10:18:34', NULL),
(2, 'COORDINADOR', 'Gestión académica y administrativa', 0, 1, '2025-10-23 10:18:34', NULL),
(3, 'MESA_AYUDA', 'Aprueba solicitudes y presta equipos', 0, 1, '2025-10-23 10:18:34', NULL),
(4, 'INSTRUCTOR', 'Guía de formación técnica', 0, 1, '2025-10-23 10:18:34', NULL),
(5, 'VIGILANTE', 'Control de acceso y seguridad física', 0, 1, '2025-10-23 10:18:34', NULL),
(6, 'ADMIN_EDUCATIVO', 'Acceso total al sistema', 0, 1, '2025-10-23 10:18:34', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `salas`
--

CREATE TABLE `salas` (
  `idSala` int(11) NOT NULL,
  `nombreala` varchar(50) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `estado` varchar(30) NOT NULL DEFAULT 'Disponible'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tokens`
--

CREATE TABLE `tokens` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `token` varchar(255) NOT NULL,
  `tipo` varchar(50) NOT NULL,
  `expiracion` datetime NOT NULL,
  `usado` tinyint(1) NOT NULL DEFAULT 0,
  `creado_en` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `documento` int(11) DEFAULT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `correo` varchar(255) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `rol_id` int(11) NOT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  `reset_token` varchar(255) DEFAULT NULL,
  `reset_token_expiration` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `documento`, `nombre`, `apellido`, `correo`, `contrasena`, `rol_id`, `estado`, `reset_token`, `reset_token_expiration`, `created_at`, `updated_at`) VALUES
(1, NULL, 'Nestor', 'Gómez', 'nestor.gomez@correo.com', 'nestor123', 1, 1, NULL, NULL, '2025-10-23 10:53:15', NULL),
(2, NULL, 'Carlos', 'Ramírez', 'carlos.ramirez@correo.com', 'carlos123', 2, 1, NULL, NULL, '2025-10-23 10:53:15', NULL),
(3, NULL, 'Diana', 'Torres', 'diana.torres@correo.com', 'diana123', 3, 1, NULL, NULL, '2025-10-23 10:53:15', NULL),
(4, NULL, 'Jorge', 'Martínez', 'jorge.martinez@correo.com', 'jorge123', 4, 1, NULL, NULL, '2025-10-23 10:53:15', NULL),
(5, NULL, 'Alexander', 'Toro', 'zapito08@correo.com', 'alex123', 6, 1, NULL, NULL, '2025-10-23 10:53:15', NULL),
(7, NULL, 'Juan', 'Pérez', 'juan.perez@correo.com', '$2b$10$2qJiHiMd18p7GbPwu6pSYeuJSzRGoIUKmJuon.ZF9jhvf7w8y9hye', 1, 1, NULL, NULL, '2025-10-23 19:09:26', NULL),
(8, NULL, 'Ana', 'Gómez', 'ana.gomez@nuevoemail.com', '$2b$10$Zo.0jyVi9r1It5b9fsB9s.FO1aYIuR1zqbUz/D185z/nfztl62.2W', 2, 1, NULL, NULL, '2025-10-23 19:15:20', NULL),
(14, 1035972499, 'JEFERSON', 'TORO', 'jefersont690@gmail.com', '$2b$10$TDPxNuGYOTWUKTDCPgSI7eBHjCyAma4FoLGpVeH7a3LIy3BTo7Ee2', 1, 1, NULL, NULL, '2025-11-07 04:47:03', NULL);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `perfil`
--
ALTER TABLE `perfil`
  ADD PRIMARY KEY (`idPerfil`);

--
-- Indices de la tabla `pieza`
--
ALTER TABLE `pieza`
  ADD PRIMARY KEY (`idPieza`) USING BTREE,
  ADD UNIQUE KEY `serial` (`serial`);

--
-- Indices de la tabla `prestamoequipo`
--
ALTER TABLE `prestamoequipo`
  ADD PRIMARY KEY (`idPrestamoEquipo`),
  ADD KEY `prestamoequipo_ibfk_1` (`idPieza`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `salas`
--
ALTER TABLE `salas`
  ADD PRIMARY KEY (`idSala`),
  ADD UNIQUE KEY `nombreala` (`nombreala`);

--
-- Indices de la tabla `tokens`
--
ALTER TABLE `tokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`),
  ADD UNIQUE KEY `documento` (`documento`),
  ADD KEY `rol_id` (`rol_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `pieza`
--
ALTER TABLE `pieza`
  MODIFY `idPieza` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `prestamoequipo`
--
ALTER TABLE `prestamoequipo`
  MODIFY `idPrestamoEquipo` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `salas`
--
ALTER TABLE `salas`
  MODIFY `idSala` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `tokens`
--
ALTER TABLE `tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `tokens`
--
ALTER TABLE `tokens`
  ADD CONSTRAINT `tokens_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);

--
-- Filtros para la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`rol_id`) REFERENCES `roles` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
