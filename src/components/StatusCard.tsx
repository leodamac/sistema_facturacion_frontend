/**
 * Tarjeta principal que muestra la respuesta completa del /status.
 * Puramente presentacional.
 */
import type { StatusResponse } from '../types/status';
import { StatusBadge } from './StatusBadge';

type Props = {
  data: StatusResponse;
};

export function StatusCard({ data }: Props) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">Estado del servidor</h2>
        <StatusBadge status={data.status} />
      </div>

      <dl className="space-y-3 text-sm text-gray-700">
        <div className="flex flex-col gap-0.5">
          <dt className="font-semibold text-gray-500 uppercase tracking-wide text-xs">
            Mensaje
          </dt>
          <dd className="text-gray-800">{data.message}</dd>
        </div>

        {'timestamp' in data && data.timestamp && (
          <div className="flex flex-col gap-0.5">
            <dt className="font-semibold text-gray-500 uppercase tracking-wide text-xs">
              Última verificación
            </dt>
            <dd className="text-gray-800">
              {new Date(data.timestamp).toLocaleString('es-BO', {
                dateStyle: 'medium',
                timeStyle: 'medium',
              })}
            </dd>
          </div>
        )}

        {'detail' in data && data.detail && (
          <div className="flex flex-col gap-0.5">
            <dt className="font-semibold text-red-500 uppercase tracking-wide text-xs">
              Detalle del error
            </dt>
            <dd className="rounded-md bg-red-50 p-2 font-mono text-xs text-red-700">
              {data.detail}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
