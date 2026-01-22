import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../../../utils";

/**
 * Props del componente Textarea
 */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

/**
 * Componente Textarea reutilizable
 * Single Responsibility: Solo renderiza un textarea con label y mensajes
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const textareaId = id || label?.toLowerCase().replace(/\s/g, "-");

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-zinc-700 mb-1.5">
            {label}
          </label>
        )}

        {/* Textarea */}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            // Estilos base
            "w-full rounded-lg border bg-white px-4 py-2.5",
            "transition-all duration-200",
            "placeholder:text-zinc-400",
            "focus:outline-none focus:ring-2 focus:ring-offset-0",
            "resize-none",
            // Estado normal vs error
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-200"
              : "border-zinc-300 focus:border-amber-500 focus:ring-amber-200",
            className,
          )}
          rows={4}
          {...props}
        />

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

Textarea.displayName = "Textarea";
