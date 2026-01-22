import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../hooks";
import { LoadingScreen } from "../../ui";
import type { WithChildren } from "../../../types";

/**
 * Componente para proteger rutas que requieren autenticación
 * Single Responsibility: Solo verifica autenticación y redirige
 *
 * @example
 * <Route element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
 */
export function ProtectedRoute({ children }: WithChildren) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Mostrar loading mientras se verifica la sesión
  if (loading) {
    return <LoadingScreen message="Verificando sesión..." />;
  }

  // Si no hay usuario, redirigir a la landing (el modal se mostrará allí)
  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Usuario autenticado, mostrar contenido
  return <>{children}</>;
}

/**
 * Componente para rutas públicas (redirige si ya está autenticado)
 * Útil para login/registro
 */
export function PublicRoute({ children }: WithChildren) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Mostrar loading mientras se verifica la sesión
  if (loading) {
    return <LoadingScreen message="Cargando..." />;
  }

  // Si hay usuario, redirigir al dashboard
  if (user) {
    const from =
      (location.state as { from?: Location })?.from?.pathname || "/dashboard";
    return <Navigate to={from} replace />;
  }

  // No autenticado, mostrar contenido público
  return <>{children}</>;
}
