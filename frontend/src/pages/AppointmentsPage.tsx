
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  type Appointment,
  getAppointments,
  createAppointment,
} from "../services/appointmentService";
import { AppointmentCard } from "../components/AppointmentCard";
import { AppointmentModal } from "../components/AppointmentModal";

const specialties = [
  {
    icon: "♡",
    name: "Medicina general",
    description: "Atención médica integral y orientación para tu bienestar.",
  },
  {
    icon: "✚",
    name: "Odontología",
    description: "Cuida tu salud bucal con atención especializada.",
  },
  {
    icon: "⌁",
    name: "Psicología",
    description: "Un espacio de orientación y cuidado emocional.",
  },
  {
    icon: "＋",
    name: "Enfermería",
    description: "Orientación y servicios básicos de salud.",
  },
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAppointments() {
    try {
      setError("");
      const data = await getAppointments();
      setAppointments(data);
    } catch {
      setError("No se pudieron cargar las citas. Inténtalo nuevamente.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadAppointments();
  }, []);

  async function handleCreateAppointment(
    appointment: Omit<Appointment, "id" | "status">,
  ) {
    try {
      await createAppointment(appointment);
      setIsModalOpen(false);
      await loadAppointments();
    } catch {
      setError("No se pudo registrar la cita. Inténtalo nuevamente.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navegación */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-700 text-xl font-bold text-white">
              +
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">
                Centro Médico UNI
              </p>
              <p className="text-xs text-slate-500">
                Salud y bienestar universitario
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#inicio" className="transition hover:text-red-700">
              Inicio
            </a>
            <a href="#especialidades" className="transition hover:text-red-700">
              Especialidades
            </a>
            <a href="#mis-citas" className="transition hover:text-red-700">
              Mis citas
            </a>
          </nav>

          <button
            onClick={() => setIsModalOpen(true)}
            className="rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-800"
          >
            Solicitar cita
          </button>
        </div>
      </header>

      <main>
        {/* Presentación */}
        <section id="inicio" className="px-6 py-12 md:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-red-700">
                <span className="h-2 w-2 rounded-full bg-red-600" />
                Atención médica universitaria
              </span>

              <h1 className="mt-6 max-w-2xl text-4xl leading-tight font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Cuidamos de ti,{" "}
                <span className="text-red-700">acompañamos tu bienestar.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                Encuentra los servicios de salud que necesitas, conoce
                nuestras especialidades y administra tus citas de manera
                fácil y organizada.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="rounded-xl bg-red-700 px-6 py-3.5 font-semibold text-white shadow-lg shadow-red-700/20 transition hover:-translate-y-0.5 hover:bg-red-800"
                >
                  Solicitar una cita <span aria-hidden="true">→</span>
                </button>

                <a
                  href="#especialidades"
                  className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700"
                >
                  Ver especialidades
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-lg text-red-700">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Gestión sencilla
                    </p>
                    <p className="text-xs text-slate-500">
                      Organiza tus citas
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-lg text-red-700">
                    ♡
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Enfoque integral
                    </p>
                    <p className="text-xs text-slate-500">
                      Tu bienestar importa
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel destacado */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-red-100/70 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl bg-red-800 p-8 text-white shadow-2xl shadow-red-900/20 md:p-10">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[30px] border-white/10" />
                <div className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-red-700" />

                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-4xl">
                    ✚
                  </div>

                  <p className="mt-8 text-sm font-semibold tracking-widest text-red-100 uppercase">
                    Centro Médico UNI
                  </p>

                  <h2 className="mt-3 max-w-sm text-3xl leading-snug font-bold md:text-4xl">
                    Tu salud merece atención.
                  </h2>

                  <p className="mt-4 max-w-sm leading-7 text-red-100">
                    Gestiona tus citas desde un solo lugar y consulta la
                    información de tus atenciones.
                  </p>

                  <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                    <p className="text-sm font-medium text-red-100">
                      Nuestro compromiso
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      Salud, orientación y bienestar para la comunidad
                      universitaria.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mt-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-xl text-red-700">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-slate-800">
                    Organiza tus atenciones
                  </p>
                  <p className="text-sm text-slate-500">
                    Consulta el estado de tus citas registradas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Especialidades */}
        <section id="especialidades" className="border-y border-slate-200 bg-white px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold tracking-widest text-red-700 uppercase">
                  Nuestros servicios
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                  Atención pensada para ti
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                  Conoce las áreas de atención y encuentra la opción que mejor
                  se adapte a tus necesidades.
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="self-start rounded-lg border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50 md:self-auto"
              >
                Reservar una cita →
              </button>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {specialties.map((specialty) => (
                <article
                  key={specialty.name}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-200 hover:-translate-y-1 hover:border-red-200 hover:bg-white hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-2xl text-red-700 transition group-hover:bg-red-700 group-hover:text-white">
                    {specialty.icon}
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {specialty.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {specialty.description}
                  </p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="mt-5 text-sm font-semibold text-red-700 hover:text-red-900"
                  >
                    Solicitar atención →
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Mis citas */}
        <section id="mis-citas" className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold tracking-widest text-red-700 uppercase">
                  Seguimiento
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                  Mis citas médicas
                </h2>
                <p className="mt-3 text-slate-600">
                  Revisa las citas que has registrado y su estado actual.
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="rounded-xl bg-red-700 px-5 py-3 font-semibold text-white transition hover:bg-red-800"
              >
                + Nueva cita
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {isLoading ? (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-slate-600">Cargando tus citas...</p>
              </div>
            ) : appointments.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl text-red-700">
                  +
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Aún no tienes citas registradas
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Cuando registres una cita, podrás consultar aquí la
                  información y el estado de tu solicitud.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 rounded-lg bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
                >
                  Registrar mi primera cita
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {appointments.map((appointment, index) => (
                  <AppointmentCard
                    key={appointment.id ?? `${appointment.date}-${appointment.time}-${index}`}
                    appointment={appointment}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="border-t border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-slate-700">Centro Médico UNI</p>
          <p>Plataforma de gestión de citas médicas universitarias.</p>
        </div>
      </footer>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateAppointment}
      />
    </div>
  );
}