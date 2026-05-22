/**
 * Página principal — orquesta el hook y los componentes.
 * Aquí vive la lógica de presentación de alto nivel.
 */
import { useStatus } from '../hooks/useStatus';
import { StatusCard } from '../components/StatusCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export function StatusPage() {
  const { data, loading, error, refetch } = useStatus();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-50 px-4 py-12">
      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Sistema de Facturación
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor de estado del servidor
        </p>
      </header>

      {loading && <LoadingSpinner />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={refetch} />
      )}

      {!loading && !error && data && (
        <>
          <StatusCard data={data} />
          <button
            onClick={refetch}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Actualizar ahora
          </button>
        </>
      )}

      <footer className="text-xs text-gray-400">
        Se actualiza automáticamente cada 30 segundos
      </footer>
    </main>
  );
}
