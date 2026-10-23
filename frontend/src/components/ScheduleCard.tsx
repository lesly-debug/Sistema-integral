
import type { Schedule } from "../services/scheduleService";

interface Props {
  schedule: Schedule;
  onToggleAvailability: (schedule: Schedule) => void;
  onDelete: (id: string) => void;
  isProcessing?: boolean;
}

export function ScheduleCard({
  schedule,
  onToggleAvailability,
  onDelete,
  isProcessing = false,
}: Props) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-gray-900">
            {schedule.specialty}
          </h3>

          <p className="text-sm text-gray-600">
            Médico: {schedule.doctorName}
          </p>

          <p className="text-sm text-gray-600">
            Fecha: {schedule.date}
          </p>

          <p className="text-sm text-gray-600">
            Horario: {schedule.startTime} - {schedule.endTime}
          </p>

          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              schedule.available
                ? "bg-green-100 text-green-800"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {schedule.available ? "Disponible" : "No disponible"}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={isProcessing}
            onClick={() => onToggleAvailability(schedule)}
            className="rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 disabled:opacity-50"
          >
            {schedule.available
              ? "Deshabilitar"
              : "Habilitar"}
          </button>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => onDelete(schedule.id)}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
