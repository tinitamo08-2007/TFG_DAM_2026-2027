// src/services/politica.service.js
// Capa de SERVICIOS de la política de privacidad (HU-06).
// OJO: este texto es un EJEMPLO. Hay que sustituirlo por la política de privacidad real del proyecto.

const POLITICA = {
  version: '1.0',
  fecha: '2026-12-10',
  titulo: 'Política de privacidad',
  texto: [
    'Responsable: [POR COMPLETAR: nombre del responsable del tratamiento].',
    'Datos que guardamos: nombre, correo, contraseña (cifrada), foto y ubicación si el usuario la indica.',
    'Para qué los usamos: crear y gestionar la cuenta, y mostrar los negocios cercanos en el mapa.',
    'Derechos: el usuario puede ver y editar sus datos desde su perfil y eliminar su cuenta cuando quiera.',
    'Contacto: [POR COMPLETAR: correo de contacto].',
  ],
};

function obtenerPolitica() {
  return POLITICA;
}

module.exports = { obtenerPolitica };
