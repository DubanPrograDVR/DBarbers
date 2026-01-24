import { Outlet } from "react-router-dom";

// Logo
const logoUrl = "/Logo_B.png";

/**
 * Layout para páginas de autenticación (Login, Registro)
 * Single Responsibility: Solo maneja la estructura del layout de auth
 */
export function AuthLayout() {
  return (
    <div className="min-h-screen bg-black flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 bg-gradient-to-br from-zinc-950 to-black">
        <div className="max-w-md text-center">
          {/* Logo */}
          <img
            src={logoUrl}
            alt="DB Barbers Pro"
            className="w-64 h-auto mx-auto mb-8"
          />

          <h1 className="text-4xl font-bold text-white mb-4">DB Barbers Pro</h1>
          <p className="text-xl text-silver">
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
                className="flex items-center gap-3 text-silver-light">
                <div className="w-2 h-2 rounded-full bg-barber-red" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-zinc-950">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <img src={logoUrl} alt="DB Barbers Pro" className="w-40 h-auto" />
          </div>

          {/* Auth form outlet */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
