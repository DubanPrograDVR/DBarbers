import { useState, useCallback, useEffect } from "react";
import { clientService } from "../services";
import type { Client, AsyncState } from "../types";

/**
 * Hook para gestionar un cliente individual
 * Single Responsibility: Solo maneja el estado de un cliente específico
 *
 * @example
 * const { data: client, loading } = useClient(clientId);
 */
export function useClient(clientId: string | undefined) {
  const [state, setState] = useState<AsyncState<Client>>({
    data: null,
    loading: true,
    error: null,
  });

  /**
   * Cargar datos del cliente
   */
  const fetchClient = useCallback(async () => {
    if (!clientId) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const client = await clientService.getClientById(clientId);

      if (!client) {
        setState({
          data: null,
          loading: false,
          error: "Cliente no encontrado",
        });
        return;
      }

      setState({ data: client, loading: false, error: null });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al cargar cliente";
      setState({ data: null, loading: false, error: message });
    }
  }, [clientId]);

  /**
   * Actualizar cliente en el estado local
   */
  const updateLocalClient = useCallback((updates: Partial<Client>) => {
    setState((prev) => ({
      ...prev,
      data: prev.data ? { ...prev.data, ...updates } : null,
    }));
  }, []);

  /**
   * Refrescar datos del cliente
   */
  const refresh = useCallback(() => {
    fetchClient();
  }, [fetchClient]);

  // Cargar al montar o cuando cambia el ID
  useEffect(() => {
    fetchClient();
  }, [fetchClient]);

  return {
    ...state,
    updateLocalClient,
    refresh,
  };
}
