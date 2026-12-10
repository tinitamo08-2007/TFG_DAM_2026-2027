// src/controllers/usuario.controller.js
// Capa de CONTROLADORES del perfil (HU-05).

const usuarioService = require('../services/usuario.service');

// Responde con el error previsto (tiene status) o con un 500
function responderError(res, error, texto) {
  if (error.status) {
    return res.status(error.status).json({ mensaje: error.message, campos: error.campos });
  }
  console.error(texto, error);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
}

async function verPerfil(req, res) {
  try {
    // req.usuario lo rellena el middleware exigirSesion
    res.status(200).json(await usuarioService.verPerfil(req.usuario.id));
  } catch (error) {
    responderError(res, error, 'Error al ver el perfil:');
  }
}

async function editarPerfil(req, res) {
  try {
    res.status(200).json(await usuarioService.editarPerfil(req.usuario.id, req.body));
  } catch (error) {
    responderError(res, error, 'Error al editar el perfil:');
  }
}

// HU-07: eliminar mi cuenta
async function eliminarCuenta(req, res) {
  try {
    await usuarioService.eliminarCuenta(req.usuario.id, req.body);
    res.status(200).json({ mensaje: 'Cuenta eliminada' });
  } catch (error) {
    responderError(res, error, 'Error al eliminar la cuenta:');
  }
}

module.exports = { verPerfil, editarPerfil, eliminarCuenta };
