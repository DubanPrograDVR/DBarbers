import { Outlet } from "react-router-dom";
import { Scissors } from "lucide-react";

/**
 * Layout para páginas de autenticación (Login, Registro)
 * Single Responsibility: Solo maneja la estructura del layout de auth
 */
export function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-zinc-800 flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12">
        <div className="max-w-md text-center">
          {/* Logo */}
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mx-auto mb-8">
            <Scissors className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">BarberPro</h1>
          <p className="text-xl text-zinc-400">
            La herramienta perfecta para gestionar tus clientes y su historial
            de cortes
          </p>

          {/* Features */}
          <div className="mt-12 space-y-4 text-left">
            {[
              "Organiza tu base de clientes",
              "Guarda historial visual de cortes",
              "Acceso desde cualquier dispositivo",
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-zinc-300">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
              <Scissors className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Auth form outlet */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
