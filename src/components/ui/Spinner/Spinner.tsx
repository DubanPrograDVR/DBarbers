import { Loader2 } from "lucide-react";
import { cn } from "../../../utils";

/**
 * Props del componente Spinner
 */
export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Estilos por tamaño
 */
const sizeStyles = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
};

/**
 * Componente Spinner para estados de carga
 * Single Responsibility: Solo muestra un indicador de carga
 */
export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <Loader2
      className={cn(
        "animate-spin text-barber-red",
        sizeStyles[size],
        className,
      )}
      aria-label="Cargando"
    />
  );
}

/**
 * Componente para pantalla de carga completa
 */
export function LoadingScreen({
  message = "Cargando...",
}: {
  message?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] gap-3">
      <Spinner size="lg" />
      <p className="text-silver">{message}</p>
    </div>
  );
}
