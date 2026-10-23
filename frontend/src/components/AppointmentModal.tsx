import { useState } from "react";
import type { FormEvent } from "react";
import type { Appointment } from "../services/appointmentService";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (appointment: Appointment) => Promise<void>;
}

export const AppointmentModal = ({
  isOpen,
  onClose,
  onSubmit,
}: Props) => {
  const [formData, setFormData] = useState<Appointment>({
    specialty: "Medicina General",
    doctorName: "Dr. López",
    date: "",
    time: "",
    reason: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;
    if (!formData.reason.trim()) {
    setError('Ingresa el motivo de la consulta.');
    return;
    }
    setIsSubmitting(true);
    setError("");

    try {
      await onSubmit(formData);

      setFormData({
        specialty: "Medicina General",
        doctorName: "Dr. López",
        date: "",
        time: "",
        reason: "",
      });
    } catch {
      setError("No se pudo registrar la cita. Inténtalo nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          Reservar Cita Médica
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Especialidad
            </label>
            <select
              required
              className="w-full border rounded-lg p-2 text-sm mt-1"
              value={formData.specialty}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  specialty: e.target.value,
                })
              }
            >
              <option value="Medicina General">Medicina General</option>
              <option value="Odontología">Odontología</option>
              <option value="Psicología">Psicología</option>
              <option value="Tópico">Tópico</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Fecha
            </label>
            <input
              type="date"
              required
              min={new Date().toLocaleDateString("en-CA")}
              className="w-full border rounded-lg p-2 text-sm mt-1"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Hora
            </label>
            <input
              type="time"
              required
              className="w-full border rounded-lg p-2 text-sm mt-1"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Motivo de consulta
            </label>
            <textarea
              required
              rows={2}
              className="w-full border rounded-lg p-2 text-sm mt-1"
              placeholder="Describe brevemente el motivo..."
              value={formData.reason}
              onChange={(e) =>
                setFormData({ ...formData, reason: e.target.value })
              }
            />
          </div>

          {error && (
            <p role="alert" className="text-red-600 text-sm">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? "Guardando..." : "Confirmar Cita"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
