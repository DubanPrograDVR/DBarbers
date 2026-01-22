import { supabase } from "../lib/supabase";
import { storageService } from "./storageService";
import type { Haircut, CreateHaircutDTO } from "../types";

/**
 * Servicio de gestión de cortes/historial
 * Single Responsibility: Solo maneja operaciones CRUD de cortes
 */
export const haircutService = {
  /**
   * Obtener todos los cortes de un cliente
   */
  async getHaircutsByClient(clientId: string): Promise<Haircut[]> {
    const { data, error } = await supabase
      .from("haircuts")
      .select("*")
      .eq("client_id", clientId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  /**
   * Obtener un corte por ID
   */
  async getHaircutById(haircutId: string): Promise<Haircut | null> {
    const { data, error } = await supabase
      .from("haircuts")
      .select("*")
      .eq("id", haircutId)
      .single();

    if (error) {
      if (error.code === "PGRST116") return null;
      throw error;
    }

    return data;
  },

  /**
   * Crear un nuevo registro de corte con las 4 imágenes
   */
  async createHaircut(dto: CreateHaircutDTO): Promise<Haircut> {
    const imageUrls: Partial<Record<string, string>> = {};

    // Subir cada imagen si existe
    const uploadTasks: Promise<void>[] = [];

    if (dto.before_image) {
      uploadTasks.push(
        storageService
          .uploadFile("haircuts", dto.before_image, dto.client_id)
          .then((url) => {
            imageUrls.before_image_url = url;
          }),
      );
    }

    if (dto.face_markup) {
      uploadTasks.push(
        storageService
          .uploadFile("haircuts", dto.face_markup, dto.client_id)
          .then((url) => {
            imageUrls.face_markup_url = url;
          }),
      );
    }

    if (dto.process_image) {
      uploadTasks.push(
        storageService
          .uploadFile("haircuts", dto.process_image, dto.client_id)
          .then((url) => {
            imageUrls.process_image_url = url;
          }),
      );
    }

    if (dto.result_image) {
      uploadTasks.push(
        storageService
          .uploadFile("haircuts", dto.result_image, dto.client_id)
          .then((url) => {
            imageUrls.result_image_url = url;
          }),
      );
    }

    // Esperar todas las subidas
    await Promise.all(uploadTasks);

    // Crear registro en la base de datos
    const { data, error } = await supabase
      .from("haircuts")
      .insert({
        client_id: dto.client_id,
        notes: dto.notes,
        ...imageUrls,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Actualizar notas de un corte
   */
  async updateHaircutNotes(haircutId: string, notes: string): Promise<Haircut> {
    const { data, error } = await supabase
      .from("haircuts")
      .update({ notes })
      .eq("id", haircutId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Actualizar una imagen específica de un corte
   */
  async updateHaircutImage(
    haircutId: string,
    imageType: "before" | "face_markup" | "process" | "result",
    file: File,
  ): Promise<Haircut> {
    const haircut = await this.getHaircutById(haircutId);
    if (!haircut) throw new Error("Corte no encontrado");

    const urlField = `${imageType}_image_url` as keyof Haircut;
    const currentUrl = haircut[urlField] as string | undefined;

    // Eliminar imagen anterior si existe
    if (currentUrl) {
      const oldPath = storageService.getFilePathFromUrl(currentUrl, "haircuts");
      if (oldPath) {
        await storageService.deleteFile("haircuts", oldPath);
      }
    }

    // Subir nueva imagen
    const newUrl = await storageService.uploadFile(
      "haircuts",
      file,
      haircut.client_id,
    );

    // Actualizar registro
    const { data, error } = await supabase
      .from("haircuts")
      .update({ [urlField]: newUrl })
      .eq("id", haircutId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Eliminar un corte y sus imágenes
   */
  async deleteHaircut(haircutId: string): Promise<void> {
    const haircut = await this.getHaircutById(haircutId);
    if (!haircut) return;

    // Recopilar todas las URLs de imágenes
    const imageUrls = [
      haircut.before_image_url,
      haircut.face_markup_url,
      haircut.process_image_url,
      haircut.result_image_url,
    ].filter(Boolean) as string[];

    // Eliminar imágenes del storage
    const deleteTasks = imageUrls.map((url) => {
      const path = storageService.getFilePathFromUrl(url, "haircuts");
      if (path) {
        return storageService.deleteFile("haircuts", path);
      }
      return Promise.resolve();
    });

    await Promise.all(deleteTasks);

    // Eliminar registro
    const { error } = await supabase
      .from("haircuts")
      .delete()
      .eq("id", haircutId);

    if (error) throw error;
  },

  /**
   * Obtener el último corte de un cliente
   */
  async getLastHaircut(clientId: string): Promise<Haircut | null> {
    const { data, error } = await supabase
      .from("haircuts")
      .select("*")
      .eq("client_id", clientId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (error) {
      if (error.code === "PGRST116") return null;
      throw error;
    }

    return data;
  },

  /**
   * Contar cortes de un cliente
   */
  async countClientHaircuts(clientId: string): Promise<number> {
    const { count, error } = await supabase
      .from("haircuts")
      .select("id", { count: "exact", head: true })
      .eq("client_id", clientId);

    if (error) throw error;
    return count || 0;
  },
};
