import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../../utils";
import type { ComponentSize } from "../../../types";

/**
 * Props del componente Input
 */
export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  error?: string;
  hint?: string;
  size?: ComponentSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Estilos por tamaño
 */
const sizeStyles: Record<ComponentSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-base",
  lg: "px-4 py-3 text-lg",
};

/**
 * Componente Input reutilizable
 * Single Responsibility: Solo renderiza un input con label y mensajes
 *
 * @example
 * <Input
 *   label="Nombre"
 *   placeholder="Ingresa el nombre"
 *   error={errors.name}
 * />
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      hint,
      size = "md",
      leftIcon,
      rightIcon,
      id,
      ...props
    },
    ref,
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s/g, "-");

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-zinc-700 mb-1.5">
            {label}
          </label>
        )}

        {/* Input container */}
        <div className="relative">
          {/* Left icon */}
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              // Estilos base
              "w-full rounded-lg border bg-zinc-900 text-white",
              "transition-all duration-200",
              "placeholder:text-silver-dark",
              "focus:outline-none focus:ring-2 focus:ring-offset-0",
              // Estado normal vs error
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                : "border-silver-dark focus:border-barber-red focus:ring-barber-red/20",
              // Tamaño
              sizeStyles[size],
              // Padding para iconos
              leftIcon && "pl-10",
              rightIcon && "pr-10",
              className,
            )}
            {...props}
          />

          {/* Right icon */}
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">
              {rightIcon}
            </div>
          )}
        </div>

        {/* Error message */}
        {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}

        {/* Hint message */}
        {hint && !error && (
          <p className="mt-1.5 text-sm text-zinc-500">{hint}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
