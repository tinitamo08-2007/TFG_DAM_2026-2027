// src/routes/usuario.routes.js
// Capa de RUTAS del perfil de usuario (HU-05). Todas exigen haber iniciado sesión.

const express = require('express');
const usuarioController = require('../controllers/usuario.controller');
const { exigirSesion } = require('../middlewares/auth.middleware');

const router = express.Router();

// GET /api/v1/usuarios/me  -> ver mi perfil
router.get('/me', exigirSesion, usuarioController.verPerfil);

// PUT /api/v1/usuarios/me  -> editar mi perfil
router.put('/me', exigirSesion, usuarioController.editarPerfil);

// DELETE /api/v1/usuarios/me  -> eliminar mi cuenta (HU-07, pide la contraseña)
router.delete('/me', exigirSesion, usuarioController.eliminarCuenta);

module.exports = router;
