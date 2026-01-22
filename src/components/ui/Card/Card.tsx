import type { ReactNode } from "react";
import { cn } from "../../../utils";
import type { BaseComponentProps, WithChildren } from "../../../types";

/**
 * Props del componente Card
 */
export interface CardProps extends BaseComponentProps, WithChildren {
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
  onClick?: () => void;
}

/**
 * Props del CardHeader
 */
export interface CardHeaderProps extends BaseComponentProps, WithChildren {
  action?: ReactNode;
}

/**
 * Estilos de padding
 */
const paddingStyles = {
  none: "p-0",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

/**
 * Componente Card - Contenedor principal
 * Single Responsibility: Solo renderiza una tarjeta contenedora
 */
export function Card({
  children,
  className,
  padding = "md",
  hover = false,
  onClick,
}: CardProps) {
  const isClickable = !!onClick;

  return (
    <div
      className={cn(
        "bg-white rounded-xl border border-zinc-200 shadow-sm",
        paddingStyles[padding],
        hover &&
          "transition-all duration-200 hover:shadow-md hover:border-zinc-300",
        isClickable && "cursor-pointer",
        className,
      )}
      onClick={onClick}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}>
      {children}
    </div>
  );
}

/**
 * Subcomponente CardHeader
 */
export function CardHeader({ children, className, action }: CardHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between mb-4", className)}>
      <div className="font-semibold text-zinc-900">{children}</div>
      {action && <div>{action}</div>}
    </div>
  );
}

/**
 * Subcomponente CardContent
 */
export function CardContent({
  children,
  className,
}: BaseComponentProps & WithChildren) {
  return <div className={cn("text-zinc-600", className)}>{children}</div>;
}

/**
 * Subcomponente CardFooter
 */
export function CardFooter({
  children,
  className,
}: BaseComponentProps & WithChildren) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 mt-4 pt-4 border-t border-zinc-100",
        className,
      )}>
      {children}
    </div>
  );
}

// Asignar subcomponentes al componente principal para uso con dot notation
Card.Header = CardHeader;
Card.Content = CardContent;
Card.Footer = CardFooter;
