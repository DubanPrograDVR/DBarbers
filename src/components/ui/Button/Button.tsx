import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../../utils";
import type { ButtonVariant, ComponentSize } from "../../../types";

/**
 * Props del componente Button
 * Interface Segregation: Solo props necesarias para un botón
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ComponentSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Estilos por variante - Open/Closed Principle
 * Fácil de extender con nuevas variantes sin modificar el componente
 */
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-barber-red text-white hover:bg-barber-red-dark focus:ring-barber-red",
  secondary: "bg-zinc-800 text-white hover:bg-zinc-700 focus:ring-zinc-500",
  outline:
    "border-2 border-barber-red text-barber-red hover:bg-barber-red/10 focus:ring-barber-red",
  ghost: "text-silver hover:bg-zinc-800 focus:ring-zinc-500",
  danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
};

/**
 * Estilos por tamaño
 */
const sizeStyles: Record<ComponentSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

/**
 * Componente Button reutilizable
 * Single Responsibility: Solo renderiza un botón con estilos
 *
 * @example
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   Guardar
 * </Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={cn(
          // Estilos base
          "inline-flex items-center justify-center gap-2 font-medium rounded-lg",
          "transition-all duration-200 ease-in-out",
          "focus:outline-none focus:ring-2 focus:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          // Variante y tamaño
          variantStyles[variant],
          sizeStyles[size],
          // Ancho completo
          fullWidth && "w-full",
          className,
        )}
        disabled={isDisabled}
        {...props}>
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";
