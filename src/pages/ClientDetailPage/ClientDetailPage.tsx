import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Phone, Calendar, Trash2, Plus, Scissors } from "lucide-react";
import { PageContainer } from "../../components/layout";
import {
  Card,
  Avatar,
  Button,
  Modal,
  Badge,
  LoadingScreen,
  EmptyState,
} from "../../components/ui";
import {
  HaircutGallery,
  HaircutForm,
  HaircutViewer,
} from "../../components/haircuts";
import { useClient, useHaircuts, useToast } from "../../hooks";
import { clientService } from "../../services";
import { formatDate } from "../../utils";
import type { Haircut } from "../../types";

/**
 * Página de detalle de cliente con historial de cortes
 */
export function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();

  // Estados
  const {
    data: client,
    loading: clientLoading,
    error: clientError,
  } = useClient(id);
  const {
    data: haircuts,
    loading: haircutsLoading,
    error: haircutsError,
    createHaircut,
    deleteHaircut,
  } = useHaircuts(id);
  const [showNewHaircutModal, setShowNewHaircutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedHaircut, setSelectedHaircut] = useState<Haircut | null>(null);
  const [savingHaircut, setSavingHaircut] = useState(false);
  const [deletingClient, setDeletingClient] = useState(false);

  /**
   * Crear nuevo corte
   */
  const handleCreateHaircut = async (
    data: Parameters<typeof createHaircut>[0],
  ) => {
    try {
      setSavingHaircut(true);
      await createHaircut(data);
      success("Corte guardado exitosamente");
      setShowNewHaircutModal(false);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al guardar corte";
      showError(message);
    } finally {
      setSavingHaircut(false);
    }
  };

  /**
   * Eliminar corte
   */
  const handleDeleteHaircut = async (haircutId: string) => {
    if (!confirm("¿Estás seguro de eliminar este corte?")) return;

    try {
      await deleteHaircut(haircutId);
      success("Corte eliminado");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al eliminar corte";
      showError(message);
    }
  };

  /**
   * Eliminar cliente
   */
  const handleDeleteClient = async () => {
    if (!id) return;

    try {
      setDeletingClient(true);
      await clientService.deleteClient(id);
      success("Cliente eliminado");
      navigate("/");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al eliminar cliente";
      showError(message);
    } finally {
      setDeletingClient(false);
      setShowDeleteModal(false);
    }
  };

  // Loading state
  if (clientLoading) {
    return <LoadingScreen message="Cargando cliente..." />;
  }

  // Error state
  if (clientError || !client) {
    return (
      <PageContainer backTo="/">
        <EmptyState
          title="Cliente no encontrado"
          description={clientError || "El cliente que buscas no existe"}
          action={
            <Button onClick={() => navigate("/")}>Volver al inicio</Button>
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer backTo="/">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Columna izquierda - Info del cliente */}
        <div className="lg:col-span-1 space-y-6">
          {/* Card del cliente */}
          <Card padding="lg">
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <Avatar
                src={client.profile_photo_url}
                name={client.name}
                size="lg"
                className="w-24 h-24 text-2xl mb-4"
              />

              {/* Nombre */}
              <h2 className="text-xl font-bold text-zinc-900">{client.name}</h2>

              {/* Ciudad */}
              <div className="flex items-center gap-1 text-zinc-500 mt-1">
                <MapPin className="w-4 h-4" />
                <span>{client.city}</span>
              </div>

              {/* Teléfono */}
              {client.phone && (
                <div className="flex items-center gap-1 text-zinc-500 mt-1">
                  <Phone className="w-4 h-4" />
                  <span>{client.phone}</span>
                </div>
              )}

              {/* Fecha de registro */}
              <div className="flex items-center gap-1 text-zinc-400 text-sm mt-2">
                <Calendar className="w-4 h-4" />
                <span>Cliente desde {formatDate(client.created_at)}</span>
              </div>

              {/* Badge de cortes */}
              <Badge variant="info" className="mt-4">
                {haircuts?.length || 0} cortes registrados
              </Badge>
            </div>

            {/* Notas */}
            {client.notes && (
              <div className="mt-6 p-4 bg-zinc-50 rounded-lg">
                <p className="text-sm font-medium text-zinc-700 mb-1">Notas:</p>
                <p className="text-sm text-zinc-600">{client.notes}</p>
              </div>
            )}

            {/* Acciones */}
            <div className="flex gap-2 mt-6">
              <Button
                variant="outline"
                fullWidth
                onClick={() => setShowDeleteModal(true)}
                leftIcon={<Trash2 className="w-4 h-4" />}>
                Eliminar
              </Button>
            </div>
          </Card>
        </div>

        {/* Columna derecha - Historial de cortes */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
              <Scissors className="w-5 h-5 text-amber-600" />
              Historial de cortes
            </h3>

            <Button
              onClick={() => setShowNewHaircutModal(true)}
              leftIcon={<Plus className="w-4 h-4" />}>
              Nuevo corte
            </Button>
          </div>

          {/* Galería de cortes */}
          <HaircutGallery
            haircuts={haircuts}
            loading={haircutsLoading}
            error={haircutsError}
            onView={setSelectedHaircut}
            onDelete={handleDeleteHaircut}
            emptyAction={
              <Button onClick={() => setShowNewHaircutModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Agregar primer corte
              </Button>
            }
          />
        </div>
      </div>

      {/* Modal nuevo corte */}
      <Modal
        isOpen={showNewHaircutModal}
        onClose={() => setShowNewHaircutModal(false)}
        title="Nuevo registro de corte"
        size="lg">
        <HaircutForm onSubmit={handleCreateHaircut} loading={savingHaircut} />
      </Modal>

      {/* Modal confirmar eliminar cliente */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Eliminar cliente"
        size="sm">
        <p className="text-zinc-600 mb-6">
          ¿Estás seguro de eliminar a <strong>{client.name}</strong>? Esta
          acción eliminará todo su historial de cortes y no se puede deshacer.
        </p>
        <Modal.Footer>
          <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={handleDeleteClient}
            loading={deletingClient}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Visor de imágenes */}
      {selectedHaircut && (
        <HaircutViewer
          haircut={selectedHaircut}
          isOpen={!!selectedHaircut}
          onClose={() => setSelectedHaircut(null)}
        />
      )}
    </PageContainer>
  );
}
