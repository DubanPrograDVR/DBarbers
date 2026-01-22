import { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { cn } from "../../../utils";

/**
 * Props del componente ImageUploader
 */
export interface ImageUploaderProps {
  label: string;
  description?: string;
  value?: File | string | null;
  onChange: (file: File | null) => void;
  className?: string;
  disabled?: boolean;
}

/**
 * Componente para subir imágenes individuales
 * Single Responsibility: Solo maneja la subida de una imagen
 *
 * @example
 * <ImageUploader
 *   label="Antes del corte"
 *   description="Foto del cabello largo"
 *   value={beforeImage}
 *   onChange={setBeforeImage}
 * />
 */
export function ImageUploader({
  label,
  description,
  value,
  onChange,
  className,
  disabled = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(
    typeof value === "string" ? value : null,
  );
  const [dragOver, setDragOver] = useState(false);

  /**
   * Procesar archivo seleccionado
   */
  const processFile = (file: File) => {
    // Validar tipo
    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona una imagen");
      return;
    }

    // Validar tamaño (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("La imagen no debe superar 10MB");
      return;
    }

    // Crear preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    onChange(file);
  };

  /**
   * Manejar selección de archivo
   */
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  /**
   * Manejar drag & drop
   */
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);

    if (disabled) return;

    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  /**
   * Eliminar imagen
   */
  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const hasImage = preview || (typeof value === "string" && value);

  return (
    <div className={className}>
      {/* Label */}
      <label className="block text-sm font-medium text-zinc-700 mb-2">
        {label}
      </label>

      {/* Dropzone */}
      <div
        className={cn(
          "relative rounded-xl border-2 border-dashed overflow-hidden",
          "transition-all duration-200 cursor-pointer",
          "aspect-[4/3]",
          disabled && "opacity-50 cursor-not-allowed",
          dragOver
            ? "border-amber-500 bg-amber-50"
            : hasImage
              ? "border-transparent"
              : "border-zinc-300 hover:border-amber-400 bg-zinc-50",
        )}
        onClick={() => !disabled && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}>
        {hasImage ? (
          <>
            {/* Imagen preview */}
            <img
              src={preview || (value as string)}
              alt={label}
              className="w-full h-full object-cover"
            />

            {/* Overlay con botón eliminar */}
            {!disabled && (
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleRemove}
                  className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        ) : (
          /* Placeholder */
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            <div className="w-12 h-12 rounded-full bg-zinc-200 flex items-center justify-center mb-3">
              {dragOver ? (
                <Upload className="w-6 h-6 text-amber-600" />
              ) : (
                <ImageIcon className="w-6 h-6 text-zinc-400" />
              )}
            </div>
            <p className="text-sm text-zinc-600 font-medium">
              {dragOver ? "Suelta la imagen" : "Haz clic o arrastra"}
            </p>
            {description && (
              <p className="text-xs text-zinc-400 mt-1">{description}</p>
            )}
          </div>
        )}

        {/* Input oculto */}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={disabled}
          className="hidden"
        />
      </div>
    </div>
  );
}
