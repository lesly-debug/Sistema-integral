
import { useEffect, useState } from "react";
import {
  type Appointment,
  getAppointments,
} from "../services/appointmentService";
import { apiPatch } from "../services/api";
import { StatusBadge } from "../components/StatusBadge";

type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadAppointments() {
    setError("");
    setIsLoading(true);

    try {
      const data = await getAppointments();
      setAppointments(data);
    } catch {
      setError("No se pudieron cargar las citas.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadAppointments();
  }, []);

  async function changeStatus(
    appointment: Appointment,
    status: AppointmentStatus
  ) {
    if (!appointment.id) {
      setError("La cita no tiene un identificador válido.");
      return;
    }

    setUpdatingId(appointment.id);
    setError("");
    setSuccess("");

    try {
      const updated = await apiPatch<Appointment>(
        `/appointments/${encodeURIComponent(appointment.id)}/status`,
        { status }
      );

      setAppointments((current) =>
        current.map((item) =>
          item.id === appointment.id ? updated : item
        )
      );

      setSuccess("El estado de la cita se actualizó correctamente.");
    } catch {
      setError("No se pudo actualizar el estado de la cita.");
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredAppointments = appointments.filter((appointment) => {
    return filter === "all" || appointment.status === filter;
  });

  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-6 bg-gray-50 p-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">
          Administración de citas
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Revisa las solicitudes y administra sus estados.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        <div className="rounded-lg border bg-white p-4">
          <p className="text-sm text-gray-500">Total de citas</p>
          <p className="text-2xl font-bold">{appointments.length}</p>
        </div>

        <div className="rounded-lg border bg-white p-4">
          <p className="text-sm text-gray-500">Pendientes</p>
          <p className="text-2xl font-bold">
            {appointments.filter((a) => a.status === "pending").length}
          </p>
        </div>

        <div className="rounded-lg border bg-white p-4">
          <p className="text-sm text-gray-500">Confirmadas</p>
          <p className="text-2xl font-bold">
            {appointments.filter((a) => a.status === "confirmed").length}
          </p>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Filtrar por estado
        </label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border bg-white p-2"
        >
          <option value="all">Todas las citas</option>
          <option value="pending">Pendientes</option>
          <option value="confirmed">Confirmadas</option>
          <option value="cancelled">Canceladas</option>
        </select>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="text-sm text-green-700">
          {success}
        </p>
      )}

      {isLoading ? (
        <p className="text-sm text-gray-500">Cargando citas...</p>
      ) : filteredAppointments.length === 0 ? (
        <p className="rounded-xl border bg-white p-6 text-center text-gray-500">
          No hay citas para mostrar.
        </p>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => (
            <article
              key={appointment.id}
              className="space-y-3 rounded-xl border bg-white p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-gray-900">
                    {appointment.specialty}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Médico: {appointment.doctorName}
                  </p>
                  <p className="text-sm text-gray-600">
                    Fecha: {appointment.date} · Hora: {appointment.time}
                  </p>
                  <p className="mt-2 text-sm text-gray-700">
                    Motivo: {appointment.reason}
                  </p>
                </div>

                <StatusBadge status={appointment.status} />
              </div>

              <div className="flex flex-wrap gap-2 border-t pt-3">
                <button
                  type="button"
                  disabled={
                    updatingId === appointment.id ||
                    appointment.status === "confirmed" ||
                    appointment.status === "cancelled"
                  }
                  onClick={() =>
                    void changeStatus(appointment, "confirmed")
                  }
                  className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white disabled:opacity-40"
                >
                  Confirmar
                </button>

                <button
                  type="button"
                  disabled={
                    updatingId === appointment.id ||
                    appointment.status === "cancelled"
                  }
                  onClick={() =>
                    void changeStatus(appointment, "cancelled")
                  }
                  className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white disabled:opacity-40"
                >
                  Cancelar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
