import { supabase } from "../lib/supabase";
import { generateId } from "../utils";

/**
 * Tipos de bucket disponibles en Storage
 */
type StorageBucket = "avatars" | "clients" | "haircuts";

/**
 * Servicio de almacenamiento de archivos
 * Single Responsibility: Solo maneja operaciones de storage
 * Open/Closed: Fácil de extender con nuevos buckets
 */
export const storageService = {
  /**
   * Sube un archivo a un bucket específico
   * @returns URL pública del archivo
   */
  async uploadFile(
    bucket: StorageBucket,
    file: File,
    folder?: string,
  ): Promise<string> {
    // Generar nombre único para el archivo
    const fileExt = file.name.split(".").pop();
    const fileName = `${generateId()}.${fileExt}`;
    const filePath = folder ? `${folder}/${fileName}` : fileName;

    // Subir archivo
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) throw uploadError;

    // Obtener URL pública
    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

    return data.publicUrl;
  },

  /**
   * Sube múltiples archivos
   * @returns Array de URLs públicas
   */
  async uploadMultipleFiles(
    bucket: StorageBucket,
    files: File[],
    folder?: string,
  ): Promise<string[]> {
    const uploadPromises = files.map((file) =>
      this.uploadFile(bucket, file, folder),
    );

    return Promise.all(uploadPromises);
  },

  /**
   * Elimina un archivo de un bucket
   */
  async deleteFile(bucket: StorageBucket, filePath: string): Promise<void> {
    const { error } = await supabase.storage.from(bucket).remove([filePath]);

    if (error) throw error;
  },

  /**
   * Elimina múltiples archivos
   */
  async deleteMultipleFiles(
    bucket: StorageBucket,
    filePaths: string[],
  ): Promise<void> {
    const { error } = await supabase.storage.from(bucket).remove(filePaths);

    if (error) throw error;
  },

  /**
   * Obtiene la URL pública de un archivo
   */
  getPublicUrl(bucket: StorageBucket, filePath: string): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  },

  /**
   * Extrae el path del archivo de una URL pública de Supabase
   */
  getFilePathFromUrl(url: string, bucket: StorageBucket): string | null {
    try {
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split(`/${bucket}/`);
      return pathParts.length > 1 ? pathParts[1] : null;
    } catch {
      return null;
    }
  },

  /**
   * Genera una URL firmada temporal (para archivos privados)
   */
  async getSignedUrl(
    bucket: StorageBucket,
    filePath: string,
    expiresIn: number = 3600,
  ): Promise<string> {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(filePath, expiresIn);

    if (error) throw error;
    return data.signedUrl;
  },
};
