
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  type Schedule,
  getAvailableSchedules,
} from "../services/scheduleService";
import {
  type Appointment,
  createAppointment,
} from "../services/appointmentService";

const specialties = [
  "Medicina General",
  "Odontología",
  "Psicología",
  "Tópico",
];

export default function BookAppointmentPage() {
  const [specialty, setSpecialty] = useState(specialties[0]);
  const [date, setDate] = useState("");
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [reason, setReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSchedules() {
      setIsLoading(true);
      setError("");
      setSelectedId("");
      setSchedules([]);

      if (!date) {
        setIsLoading(false);
        return;
      }

      try {
        const data = await getAvailableSchedules(specialty, date);

        if (active) {
          setSchedules(
            data.filter(
              (schedule) =>
                schedule.available &&
                schedule.specialty === specialty &&
                schedule.date === date
            )
          );
        }
      } catch {
        if (active) {
          setError("No se pudieron cargar los horarios disponibles.");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadSchedules();

    return () => {
      active = false;
    };
  }, [specialty, date]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const selected = schedules.find(
      (schedule) => schedule.id === selectedId
    );

    if (!selected || !selected.available) {
      setError("Selecciona un horario disponible.");
      return;
    }

    if (!reason.trim()) {
      setError("Ingresa el motivo de la consulta.");
      return;
    }

    setIsSubmitting(true);

    const appointment: Appointment = {
      specialty: selected.specialty,
      doctorName: selected.doctorName,
      date: selected.date,
      time: selected.startTime,
      reason: reason.trim(),
    };

    try {
      await createAppointment(appointment);
      setSuccess("Tu solicitud de cita se registró correctamente.");
      setReason("");
      setSelectedId("");

      // Actualiza los horarios para no seguir mostrando
      // el horario que acabas de solicitar.
      const updated = await getAvailableSchedules(specialty, date);

      setSchedules(
        updated.filter(
          (schedule) =>
            schedule.available &&
            schedule.specialty === specialty &&
            schedule.date === date
        )
      );
    } catch {
      setError(
        "No se pudo registrar la cita. Verifica la disponibilidad e inténtalo nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <main className="mx-auto min-h-screen max-w-3xl space-y-6 bg-gray-50 p-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">
          Reservar cita médica
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Selecciona una especialidad, una fecha y un horario disponible.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border bg-white p-6 shadow-sm"
      >
        <div>
          <label className="mb-1 block text-sm font-medium">
            Especialidad
          </label>
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            {specialties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Fecha
          </label>
          <input
            type="date"
            required
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Horarios disponibles
          </label>

          {!date ? (
            <p className="text-sm text-gray-500">
              Selecciona una fecha para consultar los horarios.
            </p>
          ) : isLoading ? (
            <p className="text-sm text-gray-500">
              Consultando horarios...
            </p>
          ) : schedules.length === 0 ? (
            <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
              No hay horarios disponibles para esta selección.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {schedules.map((schedule) => (
                <label
                  key={schedule.id}
                  className={`cursor-pointer rounded-lg border p-4 ${
                    selectedId === schedule.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="schedule"
                    value={schedule.id}
                    checked={selectedId === schedule.id}
                    onChange={() => setSelectedId(schedule.id)}
                    className="mr-2"
                  />
                  <span className="font-medium">
                    {schedule.startTime} - {schedule.endTime}
                  </span>
                  <p className="mt-1 text-sm text-gray-600">
                    {schedule.doctorName}
                  </p>
                </label>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Motivo de consulta
          </label>
          <textarea
            required
            rows={3}
            maxLength={500}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe brevemente el motivo..."
            className="w-full rounded-lg border p-3"
          />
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

        <button
          type="submit"
          disabled={isSubmitting || isLoading || !date}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "Registrando..." : "Solicitar cita"}
        </button>
      </form>
    </main>
  );
}
