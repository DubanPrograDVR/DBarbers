import { useState, useRef } from "react";
import { Camera, X } from "lucide-react";
import { Button, Input, Textarea } from "../../ui";
import { cn } from "../../../utils";
import type { CreateClientDTO } from "../../../types";

/**
 * Props del componente ClientForm
 */
export interface ClientFormProps {
  onSubmit: (data: CreateClientDTO) => Promise<void>;
  loading?: boolean;
  initialData?: Partial<CreateClientDTO>;
  submitLabel?: string;
}

/**
 * Errores del formulario
 */
interface FormErrors {
  name?: string;
  city?: string;
  phone?: string;
}

/**
 * Formulario para crear/editar clientes
 * Single Responsibility: Solo maneja el formulario de cliente
 * Open/Closed: Extensible via initialData para modo edición
 */
export function ClientForm({
  onSubmit,
  loading = false,
  initialData,
  submitLabel = "Guardar cliente",
}: ClientFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    city: initialData?.city || "",
    phone: initialData?.phone || "",
    notes: initialData?.notes || "",
  });
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * Validar formulario
   */
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }

    if (!formData.city.trim()) {
      newErrors.city = "La ciudad es requerida";
    }

    if (formData.phone && !/^[0-9+\-\s()]{7,20}$/.test(formData.phone)) {
      newErrors.phone = "Número de teléfono inválido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Manejar cambios en inputs
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Limpiar error del campo
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  /**
   * Manejar selección de foto
   */
  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar tipo
    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona una imagen");
      return;
    }

    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("La imagen no debe superar 5MB");
      return;
    }

    setProfilePhoto(file);

    // Crear preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  /**
   * Eliminar foto seleccionada
   */
  const handleRemovePhoto = () => {
    setProfilePhoto(null);
    setPhotoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  /**
   * Manejar envío del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    await onSubmit({
      name: formData.name.trim(),
      city: formData.city.trim(),
      phone: formData.phone.trim() || undefined,
      notes: formData.notes.trim() || undefined,
      profile_photo: profilePhoto || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Foto de perfil */}
      <div className="flex flex-col items-center">
        <label className="block text-sm font-medium text-zinc-700 mb-3">
          Foto del cliente
        </label>

        <div className="relative">
          {/* Preview o placeholder */}
          <div
            className={cn(
              "w-32 h-32 rounded-full overflow-hidden",
              "bg-zinc-100 border-2 border-dashed border-zinc-300",
              "flex items-center justify-center",
              "cursor-pointer hover:border-amber-500 transition-colors",
            )}
            onClick={() => fileInputRef.current?.click()}>
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <Camera className="w-8 h-8 text-zinc-400" />
            )}
          </div>

          {/* Botón eliminar foto */}
          {photoPreview && (
            <button
              type="button"
              onClick={handleRemovePhoto}
              className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600">
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Input file oculto */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoSelect}
            className="hidden"
          />
        </div>

        <p className="text-xs text-zinc-500 mt-2">
          Haz clic para subir una foto
        </p>
      </div>

      {/* Campos del formulario */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="name"
          label="Nombre del cliente *"
          placeholder="Ej: Juan Pérez"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        <Input
          name="city"
          label="Ciudad *"
          placeholder="Ej: Bogotá"
          value={formData.city}
          onChange={handleChange}
          error={errors.city}
        />
      </div>

      <Input
        name="phone"
        label="Teléfono (opcional)"
        placeholder="Ej: +57 300 123 4567"
        value={formData.phone}
        onChange={handleChange}
        error={errors.phone}
      />

      <Textarea
        name="notes"
        label="Notas (opcional)"
        placeholder="Preferencias, observaciones o detalles importantes del cliente..."
        value={formData.notes}
        onChange={handleChange}
        rows={4}
      />

      {/* Botón submit */}
      <div className="flex justify-end gap-3">
        <Button type="submit" loading={loading} size="lg">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
