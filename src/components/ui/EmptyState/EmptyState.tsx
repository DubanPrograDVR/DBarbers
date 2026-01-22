import { cn } from "../../../utils";

/**
 * Props de EmptyState
 */
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Componente para mostrar estados vacíos
 * Single Responsibility: Solo muestra un mensaje cuando no hay datos
 *
 * @example
 * <EmptyState
 *   icon={<Users className="w-12 h-12" />}
 *   title="No hay clientes"
 *   description="Agrega tu primer cliente para comenzar"
 *   action={<Button>Agregar cliente</Button>}
 * />
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className,
      )}>
      {icon && <div className="mb-4 text-zinc-300">{icon}</div>}
      <h3 className="text-lg font-semibold text-zinc-900 mb-1">{title}</h3>
      {description && (
        <p className="text-zinc-500 mb-4 max-w-sm">{description}</p>
      )}
      {action && <div>{action}</div>}
    </div>
  );
}
