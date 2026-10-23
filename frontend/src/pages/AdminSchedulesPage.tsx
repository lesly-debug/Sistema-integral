
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  type Schedule,
  type CreateSchedule,
  getSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} from "../services/scheduleService";
import { ScheduleCard } from "../components/ScheduleCard";

const initialForm: CreateSchedule = {
  specialty: "Medicina General",
  doctorName: "",
  date: "",
  startTime: "",
  endTime: "",
  available: true,
};

export default function AdminSchedulesPage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [form, setForm] = useState<CreateSchedule>(initialForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadSchedules() {
    setError("");
    setIsLoading(true);

    try {
      const data = await getSchedules();
      setSchedules(data);
    } catch {
      setError("No se pudieron cargar los horarios.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadSchedules();
  }, []);

  function updateField<K extends keyof CreateSchedule>(
    field: K,
    value: CreateSchedule[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.startTime >= form.endTime) {
      setError("La hora de inicio debe ser anterior a la hora de fin.");
      return;
    }

    setIsSaving(true);

    try {
      const created = await createSchedule(form);

      setSchedules((current) => [...current, created]);
      setForm(initialForm);
      setSuccess("El horario se registró correctamente.");
    } catch {
      setError(
        "No se pudo registrar el horario. Verifica los datos e inténtalo nuevamente."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggle(schedule: Schedule) {
    setError("");
    setSuccess("");
    setProcessingId(schedule.id);

    try {
      const updated = await updateSchedule(schedule.id, {
        available: !schedule.available,
      });

      setSchedules((current) =>
        current.map((item) =>
          item.id === schedule.id ? updated : item
        )
      );

      setSuccess("La disponibilidad se actualizó correctamente.");
    } catch {
      setError("No se pudo actualizar la disponibilidad.");
    } finally {
      setProcessingId(null);
    }
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "¿Seguro que deseas eliminar este horario?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");
    setProcessingId(id);

    try {
      await deleteSchedule(id);

      setSchedules((current) =>
        current.filter((item) => item.id !== id)
      );

      setSuccess("El horario se eliminó correctamente.");
    } catch {
      setError(
        "No se pudo eliminar el horario. Comprueba si tiene citas asociadas."
      );
    } finally {
      setProcessingId(null);
    }
  }

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-6 bg-gray-50 p-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">
          Gestión de horarios
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Registra y administra los horarios de atención médica.
        </p>
      </header>

      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-xl border bg-white p-5 shadow-sm"
      >
        <h2 className="text-lg font-semibold">Nuevo horario</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Especialidad
            </label>
            <select
              value={form.specialty}
              onChange={(e) => updateField("specialty", e.target.value)}
              className="w-full rounded-lg border p-3"
            >
              <option>Medicina General</option>
              <option>Odontología</option>
              <option>Psicología</option>
              <option>Tópico</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Médico
            </label>
            <input
              required
              value={form.doctorName}
              onChange={(e) => updateField("doctorName", e.target.value)}
              placeholder="Nombre del médico"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Fecha
            </label>
            <input
              type="date"
              required
              min={minDate}
              value={form.date}
              onChange={(e) => updateField("date", e.target.value)}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Hora de inicio
            </label>
            <input
              type="time"
              required
              value={form.startTime}
              onChange={(e) => updateField("startTime", e.target.value)}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Hora de fin
            </label>
            <input
              type="time"
              required
              value={form.endTime}
              onChange={(e) => updateField("endTime", e.target.value)}
              className="w-full rounded-lg border p-3"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSaving ? "Guardando..." : "Registrar horario"}
        </button>
      </form>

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

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Horarios registrados ({schedules.length})
        </h2>

        {isLoading ? (
          <p className="text-sm text-gray-500">Cargando horarios...</p>
        ) : schedules.length === 0 ? (
          <p className="rounded-xl border bg-white p-6 text-center text-gray-500">
            No hay horarios registrados.
          </p>
        ) : (
          schedules.map((schedule) => (
            <ScheduleCard
              key={schedule.id}
              schedule={schedule}
              onToggleAvailability={handleToggle}
              onDelete={handleDelete}
              isProcessing={processingId === schedule.id}
            />
          ))
        )}
      </section>
    </main>
  );
}
