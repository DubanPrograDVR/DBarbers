import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../../utils";
import type { WithChildren } from "../../../types";

/**
 * Props del componente PageContainer
 */
export interface PageContainerProps extends WithChildren {
  title?: string;
  description?: string;
  backTo?: string;
  actions?: React.ReactNode;
  className?: string;
}

/**
 * Contenedor de página con header y área de contenido
 * Single Responsibility: Solo maneja la estructura de una página
 *
 * @example
 * <PageContainer
 *   title="Mis clientes"
 *   description="Gestiona tu lista de clientes"
 *   actions={<Button>Agregar</Button>}
 * >
 *   {content}
 * </PageContainer>
 */
export function PageContainer({
  title,
  description,
  backTo,
  actions,
  className,
  children,
}: PageContainerProps) {
  return (
    <div className={cn("p-4 md:p-6 lg:p-8", className)}>
      {/* Page header */}
      {(title || actions || backTo) && (
        <div className="mb-6">
          {/* Back button */}
          {backTo && (
            <Link
              to={backTo}
              className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 mb-3">
              <ArrowLeft className="w-4 h-4" />
              Volver
            </Link>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              {title && (
                <h1 className="text-2xl font-bold text-zinc-900">{title}</h1>
              )}
              {description && (
                <p className="text-zinc-500 mt-1">{description}</p>
              )}
            </div>

            {/* Actions */}
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
          </div>
        </div>
      )}

      {/* Page content */}
      {children}
    </div>
  );
}
