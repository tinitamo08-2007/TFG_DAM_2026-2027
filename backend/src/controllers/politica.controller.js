// src/controllers/politica.controller.js
// Capa de CONTROLADORES de la política de privacidad (HU-06).

const politicaService = require('../services/politica.service');

function verPolitica(req, res) {
  res.status(200).json(politicaService.obtenerPolitica());
}

module.exports = { verPolitica };
