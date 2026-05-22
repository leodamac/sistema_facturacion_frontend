/**
 * Custom hook que maneja el estado y la lógica de polling del /status.
 * Los componentes solo consumen este hook — no saben nada del fetch.
 */
import { useState, useEffect, useCallback } from 'react';
import { fetchStatus } from '../services/statusService';
import type { StatusResponse } from '../types/status';

type UseStatusReturn = {
  data: StatusResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
};

const POLLING_INTERVAL_MS = 30_000; // refresca cada 30 segundos

export function useStatus(): UseStatusReturn {
  const [data, setData] = useState<StatusResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchStatus();
      setData(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error de red desconocido';
      setError(message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Carga inicial + polling automático
  useEffect(() => {
    load();
    const interval = setInterval(load, POLLING_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [load]);

  return { data, loading, error, refetch: load };
}
