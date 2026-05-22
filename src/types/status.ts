/**
 * Tipos que representan la respuesta del endpoint GET /status del backend.
 */

export type StatusOk = {
  status: 'ok';
  message: string;
  timestamp: string;
};

export type StatusError = {
  status: 'error';
  message: string;
  detail?: string;
};

export type StatusResponse = StatusOk | StatusError;
