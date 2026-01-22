import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, Users, TrendingUp } from "lucide-react";
import { PageContainer } from "../../components/layout";
import { SearchBar, Button, Card } from "../../components/ui";
import { ClientList } from "../../components/clients";
import { useClients, useSearch, useFilter, useAuth } from "../../hooks";
import { clientService } from "../../services";
import type { Client } from "../../types";

/**
 * Página principal - Dashboard
 * Muestra el listado de clientes con búsqueda
 */
export function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    data: clients,
    loading,
    error,
    fetchClients: _fetchClients,
  } = useClients();
  const { value: search, setValue: setSearch, debouncedValue } = useSearch();
  const { filteredData } = useFilter<Client>(clients, debouncedValue, [
    "name",
    "city",
  ]);

  // Estadísticas
  const [stats, setStats] = useState({ total: 0, thisMonth: 0 });

  // Cargar estadísticas
  useEffect(() => {
    if (user?.id) {
      clientService.getClientStats(user.id).then(setStats).catch(console.error);
    }
  }, [user?.id, clients]);

  return (
    <PageContainer
      title="Mis Clientes"
      description="Gestiona tu base de clientes"
      actions={
        <Button
          onClick={() => navigate("/clients/new")}
          leftIcon={<UserPlus className="w-5 h-5" />}>
          Nuevo cliente
        </Button>
      }>
      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
            <Users className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-zinc-900">{stats.total}</p>
            <p className="text-sm text-zinc-500">Clientes totales</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-zinc-900">
              {stats.thisMonth}
            </p>
            <p className="text-sm text-zinc-500">Nuevos este mes</p>
          </div>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por nombre o ciudad..."
          size="lg"
        />
      </div>

      {/* Results info */}
      {debouncedValue && filteredData.length > 0 && (
        <p className="text-sm text-zinc-500 mb-4">
          {filteredData.length}{" "}
          {filteredData.length === 1 ? "resultado" : "resultados"} para "
          {debouncedValue}"
        </p>
      )}

      {/* Client List */}
      <ClientList
        clients={filteredData}
        loading={loading}
        error={error}
        emptyAction={
          <Button onClick={() => navigate("/clients/new")}>
            <UserPlus className="w-5 h-5 mr-2" />
            Agregar primer cliente
          </Button>
        }
      />
    </PageContainer>
  );
}
