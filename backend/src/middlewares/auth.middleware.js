// src/middlewares/auth.middleware.js
// Middleware: comprueba que la petición trae un token (JWT) válido.
// Se usa en las rutas que solo pueden ver los usuarios que han iniciado sesión.

const jwt = require('jsonwebtoken');

function exigirSesion(req, res, next) {
  // El token llega en la cabecera:  Authorization: Bearer <token>
  const cabecera = req.headers.authorization || '';
  const [tipo, token] = cabecera.split(' ');

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ mensaje: 'Debes iniciar sesión' });
  }

  try {
    const datos = jwt.verify(token, process.env.JWT_SECRET);
    // Guardamos quién es el usuario para que lo use el controlador
    req.usuario = { id: Number(datos.sub), rol: datos.rol };
    next();
  } catch (error) {
    // Token falso, manipulado o caducado
    return res.status(401).json({ mensaje: 'La sesión no es válida o ha caducado' });
  }
}

module.exports = { exigirSesion };
