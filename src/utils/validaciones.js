// src/utils/validaciones.js

// Validar RUN chileno sin puntos ni guion (ejemplo: 19011022K)
export function validarRun(run) {
  const regex = /^[0-9]{7,8}[0-9Kk]$/;
  return regex.test(run);
}

// Validar correos permitidos
export function validarCorreo(correo) {
  return (
    correo.endsWith("@duoc.cl") ||
    correo.endsWith("@profesor.duoc.cl") ||
    correo.endsWith("@gmail.com")
  );
}
