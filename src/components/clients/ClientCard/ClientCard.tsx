import { MapPin, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, Avatar, Badge } from "../../ui";
import { formatRelativeDate } from "../../../utils";
import type { Client } from "../../../types";

/**
 * Props del componente ClientCard
 */
export interface ClientCardProps {
  client: Client;
  haircutCount?: number;
}

/**
 * Tarjeta de cliente con foto y datos básicos
 * Single Responsibility: Solo muestra la información resumida de un cliente
 *
 * @example
 * <ClientCard client={client} haircutCount={5} />
 */
export function ClientCard({ client, haircutCount }: ClientCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/clients/${client.id}`);
  };

  return (
    <Card hover onClick={handleClick} className="flex items-center gap-4">
      {/* Avatar/Foto */}
      <Avatar src={client.profile_photo_url} name={client.name} size="lg" />

      {/* Info */}
      <div className="flex-1 min-w-0">
        {/* Nombre */}
        <h3 className="font-semibold text-zinc-900 truncate">{client.name}</h3>

        {/* Ciudad */}
        <div className="flex items-center gap-1 text-sm text-zinc-500 mt-1">
          <MapPin className="w-4 h-4" />
          <span>{client.city}</span>
        </div>

        {/* Fecha */}
        <div className="flex items-center gap-1 text-xs text-zinc-400 mt-1">
          <Calendar className="w-3 h-3" />
          <span>{formatRelativeDate(client.created_at)}</span>
        </div>
      </div>

      {/* Contador de cortes */}
      {haircutCount !== undefined && haircutCount > 0 && (
        <Badge variant="default">
          {haircutCount} {haircutCount === 1 ? "corte" : "cortes"}
        </Badge>
      )}
    </Card>
  );
}
