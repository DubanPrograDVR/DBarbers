import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "../../../utils";
import type { ComponentSize, WithChildren } from "../../../types";

/**
 * Props del componente Modal
 */
export interface ModalProps extends WithChildren {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: ComponentSize;
  className?: string;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
}

/**
 * Estilos de tamaño del modal
 */
const sizeStyles: Record<ComponentSize, string> = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

/**
 * Componente Modal reutilizable
 * Single Responsibility: Solo maneja la presentación de un modal
 *
 * @example
 * <Modal isOpen={isOpen} onClose={onClose} title="Confirmar">
 *   <p>¿Estás seguro?</p>
 * </Modal>
 */
export function Modal({
  isOpen,
  onClose,
  title,
  size = "md",
  className,
  showCloseButton = true,
  closeOnOverlayClick = true,
  children,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Focus trap básico
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "modal-title" : undefined}>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" />

      {/* Modal content */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className={cn(
          "relative z-10 w-full bg-white rounded-xl shadow-xl",
          "animate-in fade-in zoom-in-95 duration-200",
          sizeStyles[size],
          className,
        )}>
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
            {title && (
              <h2
                id="modal-title"
                className="text-lg font-semibold text-zinc-900">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors"
                aria-label="Cerrar modal">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  );
}

/**
 * Subcomponente para el footer del modal
 */
export function ModalFooter({
  children,
  className,
}: WithChildren & { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-end gap-3 px-6 py-4 border-t border-zinc-200",
        className,
      )}>
      {children}
    </div>
  );
}

Modal.Footer = ModalFooter;
