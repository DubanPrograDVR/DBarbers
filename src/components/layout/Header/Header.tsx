import { Link, useNavigate } from "react-router-dom";
import { LogOut, Menu, User } from "lucide-react";
import { useState } from "react";
import { cn } from "../../../utils";
import { Avatar } from "../../ui";
import { useAuth } from "../../../hooks/useAuth";

// Logo
const logoUrl = "/Logo_B.png";

/**
 * Props del componente Header
 */
export interface HeaderProps {
  onMenuToggle?: () => void;
  className?: string;
}

/**
 * Componente Header principal de la aplicación
 * Single Responsibility: Solo maneja la barra de navegación superior
 */
export function Header({ onMenuToggle, className }: HeaderProps) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-black border-b border-silver-dark",
        className,
      )}>
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        {/* Left side - Logo & Menu */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg text-silver hover:bg-zinc-800 md:hidden"
            aria-label="Abrir menú">
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logoUrl} alt="DB Barbers Pro" className="h-10 w-auto" />
          </Link>
        </div>

        {/* Right side - User menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-zinc-800 transition-colors">
            <Avatar
              src={user?.avatar_url}
              name={user?.full_name || user?.email || ""}
              size="sm"
            />
            <span className="text-sm font-medium text-silver-light hidden sm:block">
              {user?.full_name || user?.email}
            </span>
          </button>

          {/* Dropdown menu */}
          {showUserMenu && (
            <>
              {/* Overlay para cerrar */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowUserMenu(false)}
              />

              {/* Menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-900 rounded-lg border border-silver-dark shadow-lg z-20">
                <div className="p-2">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-silver-light rounded-md hover:bg-zinc-800"
                    onClick={() => setShowUserMenu(false)}>
                    <User className="w-4 h-4" />
                    Mi perfil
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-barber-red rounded-md hover:bg-barber-red/10">
                    <LogOut className="w-4 h-4" />
                    Cerrar sesión
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
