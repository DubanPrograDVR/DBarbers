import { cn, getInitials } from "../../../utils";
import type { ComponentSize } from "../../../types";

/**
 * Props del componente Avatar
 */
export interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: ComponentSize;
  className?: string;
}

/**
 * Estilos por tamaño
 */
const sizeStyles: Record<ComponentSize, string> = {
  sm: "w-8 h-8 text-xs",
  md: "w-12 h-12 text-sm",
  lg: "w-16 h-16 text-lg",
};

/**
 * Componente Avatar
 * Single Responsibility: Muestra avatar con imagen o iniciales como fallback
 *
 * @example
 * <Avatar src={user.avatar} name={user.name} size="md" />
 */
export function Avatar({
  src,
  alt,
  name = "",
  size = "md",
  className,
}: AvatarProps) {
  const initials = getInitials(name);

  // Si hay imagen válida, mostrarla
  if (src) {
    return (
      <img
        src={src}
        alt={alt || name}
        className={cn(
          "rounded-full object-cover bg-zinc-200",
          sizeStyles[size],
          className,
        )}
      />
    );
  }

  // Fallback: mostrar iniciales
  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center",
        "bg-gradient-to-br from-amber-500 to-amber-600 text-white font-semibold",
        sizeStyles[size],
        className,
      )}
      aria-label={name}>
      {initials || "?"}
    </div>
  );
}
