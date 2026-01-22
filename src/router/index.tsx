import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "../components/layout";
import { ProtectedRoute } from "../components/auth";
import {
  LandingPage,
  DashboardPage,
  NewClientPage,
  ClientDetailPage,
} from "../pages";

/**
 * Configuración de rutas de la aplicación
 * Open/Closed: Fácil de extender con nuevas rutas
 *
 * Flujo mejorado:
 * - "/" = Landing page pública (muestra la app, invita a probar)
 * - "/dashboard" = Dashboard protegido (requiere auth)
 * - El modal de auth aparece cuando el usuario intenta crear un cliente
 */
const router = createBrowserRouter([
  // Landing page pública
  {
    path: "/",
    element: <LandingPage />,
  },

  // Rutas protegidas (app)
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/clients", element: <DashboardPage /> },
      { path: "/clients/new", element: <NewClientPage /> },
      { path: "/clients/:id", element: <ClientDetailPage /> },
    ],
  },
]);

/**
 * Componente AppRouter
 */
export function AppRouter() {
  return <RouterProvider router={router} />;
}
