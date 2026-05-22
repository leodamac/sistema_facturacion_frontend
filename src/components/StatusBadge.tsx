/**
 * Componente visual que muestra el badge de estado (ok / error).
 * Puramente presentacional — recibe props, no sabe nada del fetch.
 */
type Props = {
  status: 'ok' | 'error';
};

export function StatusBadge({ status }: Props) {
  const isOk = status === 'ok';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
        isOk
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800'
      }`}
      role="status"
      aria-label={isOk ? 'Servidor en línea' : 'Servidor con errores'}
    >
      <span
        className={`h-2 w-2 rounded-full ${isOk ? 'bg-green-500' : 'bg-red-500'}`}
        aria-hidden="true"
      />
      {isOk ? 'En línea' : 'Error'}
    </span>
  );
}
