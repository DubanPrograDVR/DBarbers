import { useContext } from 'react';
import { ToastContext, type ToastContextType } from '../contexts/ToastContext';

/**
 * Hook para acceder al sistema de notificaciones
 * 
 * @example
 * const { success, error } = useToast();
 * success('Cliente guardado correctamente');
 */
export function useToast(): ToastContextType {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast debe usarse dentro de un ToastProvider');
  }

  return context;
}
