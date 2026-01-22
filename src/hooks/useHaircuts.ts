import { useState, useCallback, useEffect } from "react";
import { haircutService } from "../services";
import type { Haircut, CreateHaircutDTO, AsyncState } from "../types";

/**
 * Hook para gestionar el historial de cortes de un cliente
 * Single Responsibility: Solo maneja el estado de cortes
 *
 * @example
 * const { data: haircuts, createHaircut } = useHaircuts(clientId);
 */
export function useHaircuts(clientId: string | undefined) {
  const [state, setState] = useState<AsyncState<Haircut[]>>({
    data: null,
    loading: true,
    error: null,
  });

  /**
   * Cargar historial de cortes
   */
  const fetchHaircuts = useCallback(async () => {
    if (!clientId) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const haircuts = await haircutService.getHaircutsByClient(clientId);
      setState({ data: haircuts, loading: false, error: null });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al cargar historial";
      setState({ data: null, loading: false, error: message });
    }
  }, [clientId]);

  /**
   * Crear un nuevo corte
   */
  const createHaircut = useCallback(
    async (dto: Omit<CreateHaircutDTO, "client_id">): Promise<Haircut> => {
      if (!clientId) throw new Error("ID de cliente requerido");

      const newHaircut = await haircutService.createHaircut({
        ...dto,
        client_id: clientId,
      });

      // Actualizar lista local
      setState((prev) => ({
        ...prev,
        data: prev.data ? [newHaircut, ...prev.data] : [newHaircut],
      }));

      return newHaircut;
    },
    [clientId],
  );

  /**
   * Eliminar un corte
   */
  const deleteHaircut = useCallback(async (haircutId: string) => {
    await haircutService.deleteHaircut(haircutId);

    // Actualizar lista local
    setState((prev) => ({
      ...prev,
      data: prev.data?.filter((h) => h.id !== haircutId) || null,
    }));
  }, []);

  /**
   * Actualizar notas de un corte
   */
  const updateNotes = useCallback(async (haircutId: string, notes: string) => {
    const updated = await haircutService.updateHaircutNotes(haircutId, notes);

    // Actualizar lista local
    setState((prev) => ({
      ...prev,
      data: prev.data?.map((h) => (h.id === haircutId ? updated : h)) || null,
    }));

    return updated;
  }, []);

  // Cargar al montar
  useEffect(() => {
    fetchHaircuts();
  }, [fetchHaircuts]);

  return {
    ...state,
    fetchHaircuts,
    createHaircut,
    deleteHaircut,
    updateNotes,
  };
}
