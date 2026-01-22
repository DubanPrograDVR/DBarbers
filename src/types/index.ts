// ============================================
// TIPOS BASE - Entidades principales del dominio
// ============================================

/**
 * Usuario autenticado (Barbero)
 * Single Responsibility: Solo datos del usuario
 */
export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
}

/**
 * Cliente del barbero
 * Single Responsibility: Solo datos del cliente
 */
export interface Client {
  id: string;
  barber_id: string;
  name: string;
  city: string;
  phone?: string;
  notes?: string;
  profile_photo_url?: string;
  created_at: string;
  updated_at: string;
}

/**
 * Historial de corte con las 4 imágenes clave
 * Single Responsibility: Solo datos del corte
 */
export interface Haircut {
  id: string;
  client_id: string;
  before_image_url?: string; // Cabello largo (antes)
  face_markup_url?: string; // Rostro con marcas/líneas
  process_image_url?: string; // Proceso/referencia
  result_image_url?: string; // Resultado final
  notes?: string;
  created_at: string;
}

// ============================================
// TIPOS PARA FORMULARIOS (DTOs)
// ============================================

/**
 * DTO para crear un nuevo cliente
 * Interface Segregation: Solo campos necesarios para creación
 */
export interface CreateClientDTO {
  name: string;
  city: string;
  phone?: string;
  notes?: string;
  profile_photo?: File;
}

/**
 * DTO para actualizar un cliente existente
 */
export interface UpdateClientDTO extends Partial<CreateClientDTO> {
  id: string;
}

/**
 * DTO para crear un nuevo registro de corte
 */
export interface CreateHaircutDTO {
  client_id: string;
  before_image?: File;
  face_markup?: File;
  process_image?: File;
  result_image?: File;
  notes?: string;
}

// ============================================
// TIPOS PARA AUTENTICACIÓN
// ============================================

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  full_name: string;
}

// ============================================
// TIPOS PARA UI/ESTADO
// ============================================

/**
 * Estado de carga genérico
 * Open/Closed: Extensible para diferentes tipos de datos
 */
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Filtros de búsqueda para clientes
 */
export interface ClientFilters {
  search: string;
  city?: string;
}

/**
 * Tipo para notificaciones/toasts
 */
export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

// ============================================
// TIPOS PARA COMPONENTES (Props)
// ============================================

/**
 * Props base para componentes con className opcional
 * Liskov Substitution: Todos los componentes pueden recibir className
 */
export interface BaseComponentProps {
  className?: string;
}

/**
 * Props para componentes con children
 */
export interface WithChildren {
  children: React.ReactNode;
}

/**
 * Variantes de botones disponibles
 */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

/**
 * Tamaños disponibles para componentes
 */
export type ComponentSize = "sm" | "md" | "lg";

/**
 * Props para imágenes del historial de cortes
 */
export interface HaircutImageType {
  key: "before" | "face_markup" | "process" | "result";
  label: string;
  description: string;
}

export const HAIRCUT_IMAGE_TYPES: HaircutImageType[] = [
  {
    key: "before",
    label: "Antes",
    description: "Cabello largo antes del corte",
  },
  {
    key: "face_markup",
    label: "Rostro",
    description: "Plano del rostro con marcas",
  },
  {
    key: "process",
    label: "Proceso",
    description: "Referencia o proceso del corte",
  },
  {
    key: "result",
    label: "Resultado",
    description: "Resultado final del corte",
  },
];
