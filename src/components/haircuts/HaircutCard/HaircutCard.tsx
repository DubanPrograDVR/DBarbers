import { Calendar, Trash2 } from "lucide-react";
import { Card, Badge, Button } from "../../ui";
import { formatDate } from "../../../utils";
import type { Haircut } from "../../../types";

/**
 * Props del componente HaircutCard
 */
export interface HaircutCardProps {
  haircut: Haircut;
  onView?: (haircut: Haircut) => void;
  onDelete?: (haircutId: string) => void;
}

/**
 * Tarjeta de historial de corte con las 4 imágenes
 * Single Responsibility: Solo muestra un registro de corte
 */
export function HaircutCard({ haircut, onView, onDelete }: HaircutCardProps) {
  const images = [
    { key: "before", url: haircut.before_image_url, label: "Antes" },
    { key: "face_markup", url: haircut.face_markup_url, label: "Rostro" },
    { key: "process", url: haircut.process_image_url, label: "Proceso" },
    { key: "result", url: haircut.result_image_url, label: "Resultado" },
  ];

  const imageCount = images.filter((img) => img.url).length;

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(haircut.created_at)}</span>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="info">{imageCount}/4 imágenes</Badge>

          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(haircut.id)}
              className="text-red-500 hover:text-red-700 hover:bg-red-50">
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Grid de imágenes */}
      <div
        className="grid grid-cols-2 gap-2 cursor-pointer"
        onClick={() => onView?.(haircut)}>
        {images.map((img) => (
          <div
            key={img.key}
            className="relative aspect-square rounded-lg overflow-hidden bg-zinc-100">
            {img.url ? (
              <img
                src={img.url}
                alt={img.label}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-400 text-xs">
                Sin imagen
              </div>
            )}

            {/* Label */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
              <span className="text-xs text-white font-medium">
                {img.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Notas */}
      {haircut.notes && (
        <div className="mt-4 p-3 bg-zinc-50 rounded-lg">
          <p className="text-sm text-zinc-600">{haircut.notes}</p>
        </div>
      )}
    </Card>
  );
}
