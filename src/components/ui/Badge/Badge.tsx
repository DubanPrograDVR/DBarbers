import { cn } from "../../../utils";
import type { WithChildren } from "../../../types";

/**
 * Props del componente Badge
 */
export interface BadgeProps extends WithChildren {
  variant?: "default" | "success" | "warning" | "error" | "info";
  className?: string;
}

/**
 * Estilos por variante
 */
const variantStyles = {
  default: "bg-zinc-100 text-zinc-700",
  success: "bg-green-100 text-green-700",
  warning: "bg-amber-100 text-amber-700",
  error: "bg-red-100 text-red-700",
  info: "bg-blue-100 text-blue-700",
};

/**
 * Componente Badge para etiquetas y estados
 * Single Responsibility: Solo muestra una etiqueta con estilo
 */
export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variantStyles[variant],
        className,
      )}>
      {children}
    </span>
  );
}
