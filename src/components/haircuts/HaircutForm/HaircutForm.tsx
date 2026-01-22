import { useState } from "react";
import { Button, Textarea } from "../../ui";
import { ImageUploader } from "../ImageUploader";
import { HAIRCUT_IMAGE_TYPES } from "../../../types";

/**
 * Props del componente HaircutForm
 */
export interface HaircutFormProps {
  onSubmit: (data: {
    before_image?: File;
    face_markup?: File;
    process_image?: File;
    result_image?: File;
    notes?: string;
  }) => Promise<void>;
  loading?: boolean;
}

/**
 * Formulario para crear nuevo registro de corte
 * Single Responsibility: Solo maneja el formulario de corte
 */
export function HaircutForm({ onSubmit, loading = false }: HaircutFormProps) {
  const [images, setImages] = useState<{
    before: File | null;
    face_markup: File | null;
    process: File | null;
    result: File | null;
  }>({
    before: null,
    face_markup: null,
    process: null,
    result: null,
  });
  const [notes, setNotes] = useState("");

  /**
   * Actualizar imagen específica
   */
  const handleImageChange = (
    key: "before" | "face_markup" | "process" | "result",
    file: File | null,
  ) => {
    setImages((prev) => ({ ...prev, [key]: file }));
  };

  /**
   * Manejar envío
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Verificar que al menos hay una imagen
    if (
      !images.before &&
      !images.face_markup &&
      !images.process &&
      !images.result
    ) {
      alert("Agrega al menos una imagen");
      return;
    }

    await onSubmit({
      before_image: images.before || undefined,
      face_markup: images.face_markup || undefined,
      process_image: images.process || undefined,
      result_image: images.result || undefined,
      notes: notes.trim() || undefined,
    });

    // Limpiar formulario
    setImages({
      before: null,
      face_markup: null,
      process: null,
      result: null,
    });
    setNotes("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Grid de imágenes */}
      <div className="grid gap-4 sm:grid-cols-2">
        {HAIRCUT_IMAGE_TYPES.map((type) => (
          <ImageUploader
            key={type.key}
            label={type.label}
            description={type.description}
            value={images[type.key]}
            onChange={(file) => handleImageChange(type.key, file)}
            disabled={loading}
          />
        ))}
      </div>

      {/* Notas */}
      <Textarea
        label="Notas del corte (opcional)"
        placeholder="Detalles sobre el corte, técnicas usadas, preferencias del cliente..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={3}
        disabled={loading}
      />

      {/* Submit */}
      <div className="flex justify-end">
        <Button type="submit" loading={loading} size="lg">
          Guardar corte
        </Button>
      </div>
    </form>
  );
}
