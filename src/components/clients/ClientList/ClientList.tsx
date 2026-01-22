import { Users } from "lucide-react";
import { ClientCard } from "../ClientCard";
import { EmptyState, LoadingScreen } from "../../ui";
import type { Client } from "../../../types";

/**
 * Props del componente ClientList
 */
export interface ClientListProps {
  clients: Client[] | null;
  loading: boolean;
  error: string | null;
  emptyAction?: React.ReactNode;
}

/**
 * Lista de clientes con estados de carga y vacío
 * Single Responsibility: Solo renderiza una lista de clientes
 *
 * @example
 * <ClientList
 *   clients={filteredClients}
 *   loading={loading}
 *   error={error}
 *   emptyAction={<Button>Agregar cliente</Button>}
 * />
 */
export function ClientList({
  clients,
  loading,
  error,
  emptyAction,
}: ClientListProps) {
  // Estado de carga
  if (loading) {
    return <LoadingScreen message="Cargando clientes..." />;
  }

  // Estado de error
  if (error) {
    return (
      <EmptyState
        icon={<Users className="w-12 h-12" />}
        title="Error al cargar"
        description={error}
      />
    );
  }

  // Estado vacío
  if (!clients || clients.length === 0) {
    return (
      <EmptyState
        icon={<Users className="w-12 h-12" />}
        title="No hay clientes"
        description="Agrega tu primer cliente para comenzar a gestionar su historial"
        action={emptyAction}
      />
    );
  }

  // Lista de clientes
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {clients.map((client) => (
        <ClientCard key={client.id} client={client} />
      ))}
    </div>
  );
}
