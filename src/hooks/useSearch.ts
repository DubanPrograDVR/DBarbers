import { useState, useCallback, useMemo, useEffect } from "react";
import { debounce } from "../utils";

/**
 * Hook para búsqueda con debounce
 * Single Responsibility: Solo maneja la lógica de búsqueda
 *
 * @example
 * const { value, debouncedValue, setValue } = useSearch();
 */
export function useSearch(initialValue: string = "", delay: number = 300) {
  const [value, setValue] = useState(initialValue);
  const [debouncedValue, setDebouncedValue] = useState(initialValue);

  // Crear función debounced
  const debouncedSetValue = useMemo(
    () => debounce((val: string) => setDebouncedValue(val), delay),
    [delay],
  );

  // Actualizar valor debounced cuando cambia el valor
  useEffect(() => {
    debouncedSetValue(value);
  }, [value, debouncedSetValue]);

  /**
   * Limpiar búsqueda
   */
  const clear = useCallback(() => {
    setValue("");
    setDebouncedValue("");
  }, []);

  return {
    value,
    debouncedValue,
    setValue,
    clear,
  };
}

/**
 * Hook para filtrar datos localmente
 *
 * @example
 * const { filteredData } = useFilter(clients, search, ['name', 'city']);
 */
export function useFilter<T extends object>(
  data: T[] | null,
  searchTerm: string,
  searchFields: (keyof T)[],
): { filteredData: T[] } {
  const filteredData = useMemo(() => {
    if (!data) return [];
    if (!searchTerm.trim()) return data;

    const term = searchTerm.toLowerCase().trim();

    return data.filter((item) =>
      searchFields.some((field) => {
        const value = item[field];
        if (typeof value === "string") {
          return value.toLowerCase().includes(term);
        }
        return false;
      }),
    );
  }, [data, searchTerm, searchFields]);

  return { filteredData };
}
