// src/routes/politica.routes.js
// Capa de RUTAS de la política de privacidad (HU-06). Es pública: se puede leer sin iniciar sesión.

const express = require('express');
const politicaController = require('../controllers/politica.controller');

const router = express.Router();

// GET /api/v1/politica-privacidad
router.get('/', politicaController.verPolitica);

module.exports = router;
