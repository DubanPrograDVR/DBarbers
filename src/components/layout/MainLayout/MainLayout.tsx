import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../Header";
import { Sidebar } from "../Sidebar";
import { cn } from "../../../utils";

/**
 * Props del MainLayout
 */
export interface MainLayoutProps {
  className?: string;
}

/**
 * Layout principal de la aplicación
 * Composition Pattern: Compone Header, Sidebar y contenido
 * Single Responsibility: Solo maneja la estructura del layout
 */
export function MainLayout({ className }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={cn("min-h-screen bg-zinc-950", className)}>
      {/* Header */}
      <Header onMenuToggle={() => setSidebarOpen(true)} />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main content */}
        <main className="flex-1 min-h-[calc(100vh-4rem)] bg-zinc-900">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
