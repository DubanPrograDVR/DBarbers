import { Scissors } from "lucide-react";
import { HaircutCard } from "../HaircutCard";
import { EmptyState, LoadingScreen } from "../../ui";
import type { Haircut } from "../../../types";

/**
 * Props del componente HaircutGallery
 */
export interface HaircutGalleryProps {
  haircuts: Haircut[] | null;
  loading: boolean;
  error: string | null;
  onView?: (haircut: Haircut) => void;
  onDelete?: (haircutId: string) => void;
  emptyAction?: React.ReactNode;
}

/**
 * Galería de historial de cortes
 * Single Responsibility: Solo renderiza la lista de cortes
 */
export function HaircutGallery({
  haircuts,
  loading,
  error,
  onView,
  onDelete,
  emptyAction,
}: HaircutGalleryProps) {
  // Estado de carga
  if (loading) {
    return <LoadingScreen message="Cargando historial..." />;
  }

  // Estado de error
  if (error) {
    return (
      <EmptyState
        icon={<Scissors className="w-12 h-12" />}
        title="Error al cargar"
        description={error}
      />
    );
  }

  // Estado vacío
  if (!haircuts || haircuts.length === 0) {
    return (
      <EmptyState
        icon={<Scissors className="w-12 h-12" />}
        title="Sin historial"
        description="Aún no hay registros de cortes para este cliente"
        action={emptyAction}
      />
    );
  }

  // Lista de cortes
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {haircuts.map((haircut) => (
        <HaircutCard
          key={haircut.id}
          haircut={haircut}
          onView={onView}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
