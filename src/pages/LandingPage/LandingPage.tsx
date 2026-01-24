import { useNavigate } from "react-router-dom";
import {
  UserPlus,
  Camera,
  Clock,
  ChevronRight,
  Sparkles,
  Shield,
  Smartphone,
} from "lucide-react";
import { Button } from "../../components/ui";
import { AuthModal } from "../../components/auth";
import { useAuth } from "../../hooks";
import { useState } from "react";

// Logo importado
const logoUrl = "/Logo_B.png";

/**
 * Landing Page - Página de inicio pública
 * Single Responsibility: Mostrar el valor de la app y capturar usuarios
 *
 * Flujo mejorado: El usuario ve la app primero, luego se le pide
 * autenticarse solo cuando intenta crear un cliente
 */
export function LandingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleStartClick = () => {
    if (user) {
      // Si ya está autenticado, ir directo a crear cliente
      navigate("/clients/new");
    } else {
      // Si no está autenticado, mostrar modal
      setShowAuthModal(true);
    }
  };

  const handleGoToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo pequeño en header */}
            <div className="flex items-center gap-2">
              <img src={logoUrl} alt="DB Barbers Pro" className="h-10 w-auto" />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {user ? (
                <Button onClick={handleGoToDashboard} variant="primary">
                  Ir al Dashboard
                </Button>
              ) : (
                <Button
                  onClick={() => setShowAuthModal(true)}
                  variant="ghost"
                  className="text-white hover:bg-zinc-800">
                  Iniciar sesión
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Logo grande y contenido */}
            <div className="text-center lg:text-left">
              {/* Logo grande prominente */}
              <div className="flex justify-center lg:justify-start mb-8">
                <img
                  src={logoUrl}
                  alt="DB Barbers Pro"
                  className="w-64 sm:w-80 lg:w-96 h-auto drop-shadow-2xl"
                />
              </div>

              <div className="inline-flex items-center gap-2 bg-barber-red/10 text-barber-red px-4 py-2 rounded-full text-sm font-medium mb-6 border border-barber-red/20">
                <Sparkles className="w-4 h-4" />
                La herramienta del barbero moderno
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                Gestiona tus clientes con{" "}
                <span className="text-barber-red">historial visual</span>
              </h1>

              <p className="text-lg text-silver-light mb-8 max-w-xl mx-auto lg:mx-0">
                Guarda fotos del antes, durante y después de cada corte. Cuando
                tu cliente regrese, tendrás toda la referencia visual que
                necesitas para replicar su estilo favorito.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={handleStartClick}
                  size="lg"
                  className="text-lg px-8 bg-barber-red hover:bg-barber-red-dark"
                  rightIcon={<ChevronRight className="w-5 h-5" />}>
                  Agregar mi primer cliente
                </Button>
                <Button
                  onClick={() => {
                    document.getElementById("features")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 border-silver text-white hover:bg-silver/10">
                  Ver cómo funciona
                </Button>
              </div>

              {/* Social proof */}
              <div className="mt-10 flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-barber-red to-barber-red-dark border-2 border-black flex items-center justify-center text-white text-sm font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-silver">
                  <span className="text-white font-semibold">+500</span>{" "}
                  barberos ya lo usan
                </p>
              </div>
            </div>

            {/* Visual mockup */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-barber-red/20 to-barber-blue/20 rounded-3xl blur-3xl" />
              <div className="relative bg-zinc-900 rounded-3xl p-6 border border-silver-dark shadow-2xl">
                {/* Phone mockup */}
                <div className="bg-black rounded-2xl p-4 space-y-4">
                  {/* Header mock */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-barber-red rounded-full flex items-center justify-center text-white font-bold">
                        JD
                      </div>
                      <div>
                        <p className="text-white font-semibold">Juan Diego</p>
                        <p className="text-sm text-zinc-500">
                          Último corte: hace 3 semanas
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Images grid mock */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="aspect-square bg-zinc-800 rounded-lg flex items-center justify-center">
                      <Camera className="w-8 h-8 text-silver-dark" />
                    </div>
                    <div className="aspect-square bg-barber-red/20 rounded-lg flex items-center justify-center border-2 border-barber-red/50">
                      <div className="text-center">
                        <Camera className="w-6 h-6 text-barber-red mx-auto" />
                        <p className="text-xs text-barber-red mt-1">
                          Resultado
                        </p>
                      </div>
                    </div>
                    <div className="aspect-square bg-zinc-800 rounded-lg flex items-center justify-center">
                      <Camera className="w-8 h-8 text-silver-dark" />
                    </div>
                    <div className="aspect-square bg-zinc-800 rounded-lg flex items-center justify-center">
                      <Camera className="w-8 h-8 text-silver-dark" />
                    </div>
                  </div>

                  {/* Notes mock */}
                  <div className="bg-zinc-900 rounded-lg p-3 border border-silver-dark/30">
                    <p className="text-sm text-silver">
                      "Degradado bajo #2, arriba con tijera, patillas
                      desvanecidas..."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Todo lo que necesitas para gestionar tus clientes
            </h2>
            <p className="text-lg text-silver max-w-2xl mx-auto">
              Diseñado específicamente para barberos que quieren ofrecer un
              servicio más personalizado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-black rounded-2xl p-6 border border-silver-dark hover:border-barber-red/50 transition-colors">
              <div className="w-12 h-12 bg-barber-red/10 rounded-xl flex items-center justify-center mb-4">
                <Camera className="w-6 h-6 text-barber-red" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Historial Visual
              </h3>
              <p className="text-silver">
                Guarda 4 fotos por corte: antes, marcas en el rostro, proceso y
                resultado final. Nunca olvides cómo le quedó a tu cliente.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-black rounded-2xl p-6 border border-silver-dark hover:border-barber-red/50 transition-colors">
              <div className="w-12 h-12 bg-barber-red/10 rounded-xl flex items-center justify-center mb-4">
                <UserPlus className="w-6 h-6 text-barber-red" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Fichas de Cliente
              </h3>
              <p className="text-silver">
                Registra los datos de cada cliente con su foto de perfil, ciudad
                y notas personalizadas para un trato más cercano.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-black rounded-2xl p-6 border border-silver-dark hover:border-barber-red/50 transition-colors">
              <div className="w-12 h-12 bg-barber-red/10 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-barber-red" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Línea del Tiempo
              </h3>
              <p className="text-silver">
                Visualiza la evolución de cada cliente. Ve cómo han cambiado sus
                preferencias de estilo con el tiempo.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-black rounded-2xl p-6 border border-silver-dark hover:border-barber-red/50 transition-colors">
              <div className="w-12 h-12 bg-barber-red/10 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-barber-red" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Datos Seguros
              </h3>
              <p className="text-silver">
                Tus clientes son tu negocio. Todos los datos están protegidos y
                solo tú tienes acceso a tu información.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-black rounded-2xl p-6 border border-silver-dark hover:border-barber-red/50 transition-colors">
              <div className="w-12 h-12 bg-barber-red/10 rounded-xl flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-barber-red" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Acceso desde Cualquier Lugar
              </h3>
              <p className="text-silver">
                Usa la app desde tu celular, tablet o computadora. Tus datos
                siempre sincronizados en la nube.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-black rounded-2xl p-6 border border-silver-dark hover:border-barber-red/50 transition-colors">
              <div className="w-12 h-12 bg-barber-red/10 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-barber-red" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Interfaz Intuitiva
              </h3>
              <p className="text-silver">
                Diseñada para ser simple y rápida. Agrega un cliente en segundos
                mientras atiendes en la barbería.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Comienza a gestionar tus clientes hoy
          </h2>
          <p className="text-lg text-silver mb-8">
            Es gratis y solo te tomará unos segundos empezar
          </p>
          <Button
            onClick={handleStartClick}
            size="lg"
            className="text-lg px-10 bg-barber-red hover:bg-barber-red-dark"
            rightIcon={<ChevronRight className="w-5 h-5" />}>
            Agregar mi primer cliente
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-silver-dark bg-black py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="DB Barbers Pro" className="h-8 w-auto" />
            <span className="text-sm text-silver">
              © {new Date().getFullYear()}
            </span>
          </div>
          <p className="text-sm text-silver-dark">Hecho con ❤️ para barberos</p>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        message="Para guardar tus clientes necesitas una cuenta"
      />
    </div>
  );
}
