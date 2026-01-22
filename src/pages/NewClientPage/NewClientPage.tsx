import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageContainer } from "../../components/layout";
import { Card } from "../../components/ui";
import { ClientForm } from "../../components/clients";
import { useClients, useToast } from "../../hooks";
import type { CreateClientDTO } from "../../types";

/**
 * Página para crear nuevo cliente
 */
export function NewClientPage() {
  const navigate = useNavigate();
  const { createClient } = useClients();
  const { success, error: showError } = useToast();
  const [loading, setLoading] = useState(false);

  /**
   * Manejar creación de cliente
   */
  const handleSubmit = async (data: CreateClientDTO) => {
    try {
      setLoading(true);
      const newClient = await createClient(data);
      success("Cliente creado exitosamente");
      navigate(`/clients/${newClient.id}`);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al crear cliente";
      showError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer
      title="Nuevo Cliente"
      description="Agrega un nuevo cliente a tu base de datos"
      backTo="/">
      <Card padding="lg" className="max-w-2xl">
        <ClientForm
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Crear cliente"
        />
      </Card>
    </PageContainer>
  );
}
