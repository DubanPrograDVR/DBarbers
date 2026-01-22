import { createContext, useCallback, useState, type ReactNode } from "react";
import type { Toast, ToastType } from "../types";
import { generateId } from "../utils";

/**
 * Interface del contexto de Toast
 */
export interface ToastContextType {
  toasts: Toast[];
  showToast: (type: ToastType, message: string, duration?: number) => void;
  removeToast: (id: string) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

/**
 * Contexto de Toast/Notificaciones
 */
export const ToastContext = createContext<ToastContextType | null>(null);

/**
 * Props del ToastProvider
 */
interface ToastProviderProps {
  children: ReactNode;
}

/**
 * Provider de Toast/Notificaciones
 * Single Responsibility: Solo maneja notificaciones globales
 */
export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  /**
   * Mostrar un toast
   */
  const showToast = useCallback(
    (type: ToastType, message: string, duration: number = 4000) => {
      const id = generateId();
      const toast: Toast = { id, type, message, duration };

      setToasts((prev) => [...prev, toast]);

      // Auto-remover después de la duración
      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [],
  );

  /**
   * Remover un toast
   */
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Helpers para tipos comunes
  const success = useCallback(
    (message: string) => showToast("success", message),
    [showToast],
  );

  const error = useCallback(
    (message: string) => showToast("error", message),
    [showToast],
  );

  const warning = useCallback(
    (message: string) => showToast("warning", message),
    [showToast],
  );

  const info = useCallback(
    (message: string) => showToast("info", message),
    [showToast],
  );

  const value: ToastContextType = {
    toasts,
    showToast,
    removeToast,
    success,
    error,
    warning,
    info,
  };

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}
