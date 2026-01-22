import { useState, useCallback } from "react";
import { Search, X } from "lucide-react";
import { cn } from "../../../utils";
import type { ComponentSize } from "../../../types";

/**
 * Props del componente SearchBar
 */
export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: ComponentSize;
  className?: string;
  debounceMs?: number;
  onSearch?: (value: string) => void;
}

/**
 * Estilos por tamaño
 */
const sizeStyles: Record<ComponentSize, string> = {
  sm: "py-1.5 text-sm",
  md: "py-2.5 text-base",
  lg: "py-3 text-lg",
};

/**
 * Componente SearchBar reutilizable
 * Single Responsibility: Solo maneja la búsqueda con input y botón de limpiar
 *
 * @example
 * <SearchBar
 *   value={search}
 *   onChange={setSearch}
 *   placeholder="Buscar cliente..."
 * />
 */
export function SearchBar({
  value,
  onChange,
  placeholder = "Buscar...",
  size = "md",
  className,
  onSearch,
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = useCallback(() => {
    onChange("");
    onSearch?.("");
  }, [onChange, onSearch]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onSearch?.(value);
    }
  };

  return (
    <div
      className={cn(
        "relative flex items-center w-full bg-white rounded-lg border",
        "transition-all duration-200",
        isFocused
          ? "border-amber-500 ring-2 ring-amber-200"
          : "border-zinc-300 hover:border-zinc-400",
        className,
      )}>
      {/* Search icon */}
      <div className="pl-4 text-zinc-400">
        <Search className="w-5 h-5" />
      </div>

      {/* Input */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className={cn(
          "flex-1 px-3 bg-transparent outline-none",
          "placeholder:text-zinc-400",
          sizeStyles[size],
        )}
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={handleClear}
          className="pr-3 text-zinc-400 hover:text-zinc-600 transition-colors"
          aria-label="Limpiar búsqueda">
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
