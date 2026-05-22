/**
 * Configuración de variables de entorno.
 * Centraliza el acceso a las variables para no hardcodear URLs en el código.
 */

const rawUrl = import.meta.env.VITE_BACKEND_URL as string | undefined;

if (!rawUrl) {
  throw new Error(
    '[config] VITE_BACKEND_URL no está definida. ' +
    'Asegurate de tener un archivo .env con VITE_BACKEND_URL=https://tu-backend.com/'
  );
}

// Garantiza que la URL base siempre termina con "/"
const backendUrl = rawUrl.endsWith('/') ? rawUrl : `${rawUrl}/`;

export const config = {
  backendUrl,
} as const;
