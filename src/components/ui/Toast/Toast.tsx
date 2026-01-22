import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { cn } from "../../../utils";
import { useToast } from "../../../hooks";
import type {
  Toast as ToastType,
  ToastType as ToastVariant,
} from "../../../types";

/**
 * Iconos por tipo de toast
 */
const toastIcons: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle className="w-5 h-5" />,
  error: <XCircle className="w-5 h-5" />,
  warning: <AlertTriangle className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
};

/**
 * Estilos por tipo de toast
 */
const toastStyles: Record<ToastVariant, string> = {
  success: "bg-green-50 border-green-200 text-green-800",
  error: "bg-red-50 border-red-200 text-red-800",
  warning: "bg-amber-50 border-amber-200 text-amber-800",
  info: "bg-blue-50 border-blue-200 text-blue-800",
};

/**
 * Componente Toast individual
 */
function ToastItem({
  toast,
  onRemove,
}: {
  toast: ToastType;
  onRemove: () => void;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg",
        "animate-in slide-in-from-right fade-in duration-300",
        toastStyles[toast.type],
      )}>
      {/* Icon */}
      <div className="flex-shrink-0">{toastIcons[toast.type]}</div>

      {/* Message */}
      <p className="flex-1 text-sm font-medium">{toast.message}</p>

      {/* Close button */}
      <button
        onClick={onRemove}
        className="flex-shrink-0 p-1 rounded hover:bg-black/5 transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

/**
 * Contenedor de toasts
 * Single Responsibility: Solo renderiza los toasts activos
 */
export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] space-y-2 max-w-md">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onRemove={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}
