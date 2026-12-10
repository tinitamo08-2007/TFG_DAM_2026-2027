// src/services/usuario.service.js
// Capa de SERVICIOS del perfil (HU-05): reglas de negocio.

const usuarioRepository = require('../repositories/usuario.repository');

function crearError(status, mensaje, campos) {
  const error = new Error(mensaje);
  error.status = status;
  error.campos = campos;
  return error;
}

// Convierte la fila de la base de datos en el objeto que devuelve la API
// (latitud y longitud vienen como texto desde PostgreSQL, las pasamos a número)
function formatear(fila) {
  return {
    id: fila.id,
    nombre: fila.nombre,
    correo: fila.correo,
    rol: fila.rol,
    fotoUrl: fila.foto_url,
    latitud: fila.latitud === null ? null : Number(fila.latitud),
    longitud: fila.longitud === null ? null : Number(fila.longitud),
  };
}

async function verPerfil(id) {
  const fila = await usuarioRepository.buscarPorId(id);
  if (!fila) {
    throw crearError(404, 'Usuario no encontrado');
  }
  return formatear(fila);
}

// Comprueba los datos del perfil. Devuelve un mensaje por cada campo mal.
function validarPerfil({ nombre, fotoUrl, latitud, longitud }) {
  const errores = {};

  if (!nombre || String(nombre).trim() === '') {
    errores.nombre = 'El nombre es obligatorio';
  }
  // La foto es opcional, pero si viene tiene que ser un enlace https
  if (fotoUrl !== undefined && fotoUrl !== null && !/^https:\/\/\S+$/.test(fotoUrl)) {
    errores.fotoUrl = 'La foto debe ser un enlace que empiece por https://';
  }
  // La ubicación es opcional, pero latitud y longitud van juntas
  const hayLat = latitud !== undefined && latitud !== null;
  const hayLon = longitud !== undefined && longitud !== null;
  if (hayLat !== hayLon) {
    errores.ubicacion = 'Indica la latitud y la longitud a la vez';
  } else if (hayLat) {
    if (typeof latitud !== 'number' || latitud < -90 || latitud > 90) {
      errores.latitud = 'La latitud debe estar entre -90 y 90';
    }
    if (typeof longitud !== 'number' || longitud < -180 || longitud > 180) {
      errores.longitud = 'La longitud debe estar entre -180 y 180';
    }
  }
  return errores;
}

// PUT: se sustituyen nombre, foto y ubicación. Lo que no se envíe queda vacío.
async function editarPerfil(id, datos) {
  const errores = validarPerfil(datos);
  if (Object.keys(errores).length > 0) {
    throw crearError(400, 'Hay campos con errores', errores);
  }
  const fila = await usuarioRepository.actualizarPerfil(id, {
    nombre: datos.nombre.trim(),
    fotoUrl: datos.fotoUrl ?? null,
    latitud: datos.latitud ?? null,
    longitud: datos.longitud ?? null,
  });
  if (!fila) {
    throw crearError(404, 'Usuario no encontrado');
  }
  return formatear(fila);
}

module.exports = { verPerfil, editarPerfil };
