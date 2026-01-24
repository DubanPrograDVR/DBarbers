import { NavLink } from "react-router-dom";
import { Home, Users, UserPlus, Settings, X } from "lucide-react";
import { cn } from "../../../utils";

/**
 * Props del componente Sidebar
 */
export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

/**
 * Elementos de navegación
 * Open/Closed: Fácil de extender con nuevas rutas
 */
const navItems = [
  { to: "/", icon: Home, label: "Inicio" },
  { to: "/clients", icon: Users, label: "Clientes" },
  { to: "/clients/new", icon: UserPlus, label: "Nuevo cliente" },
  { to: "/settings", icon: Settings, label: "Configuración" },
];

/**
 * Componente Sidebar para navegación lateral
 * Single Responsibility: Solo maneja la navegación lateral
 */
export function Sidebar({ isOpen, onClose, className }: SidebarProps) {
  return (
    <>
      {/* Overlay móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed md:sticky top-0 left-0 z-50 md:z-0",
          "h-screen w-64 bg-zinc-950 border-r border-silver-dark",
          "transform transition-transform duration-200 ease-in-out",
          "md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className,
        )}>
        {/* Header del sidebar (móvil) */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-silver-dark md:hidden">
          <span className="font-bold text-lg text-white">Menú</span>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-silver hover:bg-zinc-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1 md:mt-16">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg",
                  "text-sm font-medium transition-colors",
                  isActive
                    ? "bg-barber-red/10 text-barber-red border-l-2 border-barber-red"
                    : "text-silver hover:bg-zinc-800 hover:text-white",
                )
              }>
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Footer del sidebar */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-silver-dark">
          <p className="text-xs text-silver-dark text-center">
            DB Barbers Pro v1.0.0
          </p>
        </div>
      </aside>
    </>
  );
}
