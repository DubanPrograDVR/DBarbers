import { useState, useCallback, useEffect } from "react";
import { clientService } from "../services";
import { useAuth } from "./useAuth";
import type {
  Client,
  ClientFilters,
  CreateClientDTO,
  AsyncState,
} from "../types";

/**
 * Estado de los clientes
 */
interface UseClientsState extends AsyncState<Client[]> {
  cities: string[];
}

/**
 * Retorno del hook useClients
 */
interface UseClientsReturn extends UseClientsState {
  fetchClients: (filters?: ClientFilters) => Promise<void>;
  createClient: (dto: CreateClientDTO) => Promise<Client>;
  deleteClient: (clientId: string) => Promise<void>;
  refreshCities: () => Promise<void>;
}

/**
 * Hook para gestionar la lista de clientes
 * Single Responsibility: Solo maneja el estado y operaciones de clientes
 *
 * @example
 * const { data: clients, loading, fetchClients } = useClients();
 */
export function useClients(): UseClientsReturn {
  const { user } = useAuth();
  const [state, setState] = useState<UseClientsState>({
    data: null,
    loading: true,
    error: null,
    cities: [],
  });

  /**
   * Obtener clientes con filtros opcionales
   */
  const fetchClients = useCallback(
    async (filters?: ClientFilters) => {
      if (!user?.id) return;

      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));
        const clients = await clientService.getClients(user.id, filters);
        setState((prev) => ({ ...prev, data: clients, loading: false }));
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Error al cargar clientes";
        setState((prev) => ({ ...prev, error: message, loading: false }));
      }
    },
    [user?.id],
  );

  /**
   * Crear un nuevo cliente
   */
  const createClient = useCallback(
    async (dto: CreateClientDTO): Promise<Client> => {
      if (!user?.id) throw new Error("Usuario no autenticado");

      const newClient = await clientService.createClient(user.id, dto);

      // Actualizar lista local
      setState((prev) => ({
        ...prev,
        data: prev.data ? [newClient, ...prev.data] : [newClient],
      }));

      return newClient;
    },
    [user?.id],
  );

  /**
   * Eliminar un cliente
   */
  const deleteClient = useCallback(async (clientId: string) => {
    await clientService.deleteClient(clientId);

    // Actualizar lista local
    setState((prev) => ({
      ...prev,
      data: prev.data?.filter((c) => c.id !== clientId) || null,
    }));
  }, []);

  /**
   * Refrescar lista de ciudades
   */
  const refreshCities = useCallback(async () => {
    if (!user?.id) return;

    try {
      const cities = await clientService.getCities(user.id);
      setState((prev) => ({ ...prev, cities }));
    } catch (err) {
      console.error("Error fetching cities:", err);
    }
  }, [user?.id]);

  // Cargar clientes al montar
  useEffect(() => {
    if (user?.id) {
      fetchClients();
      refreshCities();
    }
  }, [user?.id, fetchClients, refreshCities]);

  return {
    ...state,
    fetchClients,
    createClient,
    deleteClient,
    refreshCities,
  };
}
