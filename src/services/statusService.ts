/**
 * Servicio para consumir el endpoint GET /status del backend.
 * Toda la lógica de fetch vive aquí — separada de los componentes.
 */
import { config } from '../config/env';
import type { StatusResponse } from '../types/status';

export async function fetchStatus(): Promise<StatusResponse> {
  const url = `${config.backendUrl}status`;

  const response = await fetch(url);

  // Verificar que la respuesta sea JSON antes de parsear
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `El servidor respondió con contenido inesperado (${response.status} ${response.statusText}). ` +
      `Verificá que la URL sea correcta: ${url}`
    );
  }

  const data: StatusResponse = await response.json();

  if (!response.ok) {
    return {
      status: 'error',
      message: (data as StatusResponse & { message?: string }).message ?? 'El servidor respondió con un error',
      detail: (data as StatusResponse & { detail?: string }).detail,
    };
  }

  return data;
}
