import { apiGet, apiPost } from "./api";

export interface Appointment {
  id?: string;
  specialty: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status?: "pending" | "confirmed" | "cancelled";
}

export function getAppointments(): Promise<Appointment[]> {
  return apiGet<Appointment[]>("/appointments");
}

export function createAppointment(
  appointment: Appointment
): Promise<Appointment> {
  return apiPost<Appointment>("/appointments", appointment);
}
