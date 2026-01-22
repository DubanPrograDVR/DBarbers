import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../../utils";
import type { Haircut } from "../../../types";

/**
 * Props del componente HaircutViewer
 */
export interface HaircutViewerProps {
  haircut: Haircut;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Visor de imágenes de un corte a pantalla completa
 * Single Responsibility: Solo muestra las imágenes ampliadas
 */
export function HaircutViewer({
  haircut,
  isOpen,
  onClose,
}: HaircutViewerProps) {
  const images = [
    { key: "before", url: haircut.before_image_url, label: "Antes" },
    { key: "face_markup", url: haircut.face_markup_url, label: "Rostro" },
    { key: "process", url: haircut.process_image_url, label: "Proceso" },
    { key: "result", url: haircut.result_image_url, label: "Resultado" },
  ].filter((img) => img.url);

  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
      onClick={onClose}>
      {/* Botón cerrar */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white hover:bg-white/10 rounded-full z-10">
        <X className="w-6 h-6" />
      </button>

      {/* Navegación */}
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-4 p-2 text-white hover:bg-white/10 rounded-full z-10">
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-4 p-2 text-white hover:bg-white/10 rounded-full z-10">
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}

      {/* Imagen */}
      <div
        className="max-w-4xl max-h-[80vh] relative"
        onClick={(e) => e.stopPropagation()}>
        <img
          src={currentImage.url!}
          alt={currentImage.label}
          className="max-w-full max-h-[80vh] object-contain rounded-lg"
        />

        {/* Label */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 px-4 py-2 rounded-full">
          <span className="text-white font-medium">
            {currentImage.label} ({currentIndex + 1}/{images.length})
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 mt-16">
          {images.map((img, index) => (
            <button
              key={img.key}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(index);
              }}
              className={cn(
                "w-16 h-16 rounded-lg overflow-hidden border-2 transition-all",
                index === currentIndex
                  ? "border-amber-500 scale-110"
                  : "border-transparent opacity-60 hover:opacity-100",
              )}>
              <img
                src={img.url!}
                alt={img.label}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
