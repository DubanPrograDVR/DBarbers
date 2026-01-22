import { supabase } from "../lib/supabase";
import { storageService } from "./storageService";
import type {
  Client,
  CreateClientDTO,
  UpdateClientDTO,
  ClientFilters,
} from "../types";

/**
 * Servicio de gestión de clientes
 * Single Responsibility: Solo maneja operaciones CRUD de clientes
 * Dependency Inversion: Depende de abstracciones (supabase, storageService)
 */
export const clientService = {
  /**
   * Obtener todos los clientes del barbero actual
   */
  async getClients(
    barberId: string,
    filters?: ClientFilters,
  ): Promise<Client[]> {
    let query = supabase
      .from("clients")
      .select("*")
      .eq("barber_id", barberId)
      .order("created_at", { ascending: false });

    // Aplicar filtros de búsqueda
    if (filters?.search) {
      query = query.or(
        `name.ilike.%${filters.search}%,city.ilike.%${filters.search}%`,
      );
    }

    if (filters?.city) {
      query = query.eq("city", filters.city);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  },

  /**
   * Obtener un cliente por ID
   */
  async getClientById(clientId: string): Promise<Client | null> {
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .eq("id", clientId)
      .single();

    if (error) {
      if (error.code === "PGRST116") return null; // No encontrado
      throw error;
    }

    return data;
  },

  /**
   * Crear un nuevo cliente
   */
  async createClient(barberId: string, dto: CreateClientDTO): Promise<Client> {
    let profilePhotoUrl: string | undefined;

    // Subir foto de perfil si existe
    if (dto.profile_photo) {
      profilePhotoUrl = await storageService.uploadFile(
        "clients",
        dto.profile_photo,
        barberId,
      );
    }

    const { data, error } = await supabase
      .from("clients")
      .insert({
        barber_id: barberId,
        name: dto.name,
        city: dto.city,
        phone: dto.phone,
        notes: dto.notes,
        profile_photo_url: profilePhotoUrl,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Actualizar un cliente existente
   */
  async updateClient(dto: UpdateClientDTO): Promise<Client> {
    const updates: Partial<Client> = {};

    if (dto.name !== undefined) updates.name = dto.name;
    if (dto.city !== undefined) updates.city = dto.city;
    if (dto.phone !== undefined) updates.phone = dto.phone;
    if (dto.notes !== undefined) updates.notes = dto.notes;

    // Subir nueva foto si se proporciona
    if (dto.profile_photo) {
      // Obtener cliente actual para eliminar foto anterior
      const currentClient = await this.getClientById(dto.id);

      if (currentClient?.profile_photo_url) {
        const oldPath = storageService.getFilePathFromUrl(
          currentClient.profile_photo_url,
          "clients",
        );
        if (oldPath) {
          await storageService.deleteFile("clients", oldPath);
        }
      }

      updates.profile_photo_url = await storageService.uploadFile(
        "clients",
        dto.profile_photo,
        currentClient?.barber_id,
      );
    }

    const { data, error } = await supabase
      .from("clients")
      .update(updates)
      .eq("id", dto.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Eliminar un cliente
   */
  async deleteClient(clientId: string): Promise<void> {
    // Primero obtener el cliente para eliminar sus archivos
    const client = await this.getClientById(clientId);

    if (client?.profile_photo_url) {
      const filePath = storageService.getFilePathFromUrl(
        client.profile_photo_url,
        "clients",
      );
      if (filePath) {
        await storageService.deleteFile("clients", filePath);
      }
    }

    const { error } = await supabase
      .from("clients")
      .delete()
      .eq("id", clientId);

    if (error) throw error;
  },

  /**
   * Obtener lista de ciudades únicas (para filtros)
   */
  async getCities(barberId: string): Promise<string[]> {
    const { data, error } = await supabase
      .from("clients")
      .select("city")
      .eq("barber_id", barberId)
      .not("city", "is", null);

    if (error) throw error;

    // Obtener ciudades únicas
    const cities = [...new Set(data?.map((c) => c.city).filter(Boolean))];
    return cities.sort();
  },

  /**
   * Obtener estadísticas de clientes
   */
  async getClientStats(barberId: string): Promise<{
    total: number;
    thisMonth: number;
  }> {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const [totalResult, monthResult] = await Promise.all([
      supabase
        .from("clients")
        .select("id", { count: "exact", head: true })
        .eq("barber_id", barberId),
      supabase
        .from("clients")
        .select("id", { count: "exact", head: true })
        .eq("barber_id", barberId)
        .gte("created_at", startOfMonth.toISOString()),
    ]);

    return {
      total: totalResult.count || 0,
      thisMonth: monthResult.count || 0,
    };
  },
};
