
type AppointmentStatus = "pending" | "confirmed" | "cancelled";

interface Props {
  status?: AppointmentStatus;
}

const statusConfig: Record<
  AppointmentStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pendiente",
    className: "bg-yellow-100 text-yellow-800",
  },
  confirmed: {
    label: "Confirmada",
    className: "bg-green-100 text-green-800",
  },
  cancelled: {
    label: "Cancelada",
    className: "bg-red-100 text-red-800",
  },
};

export function StatusBadge({ status = "pending" }: Props) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}
