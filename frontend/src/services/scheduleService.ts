
import { apiGet, apiPost, apiPatch, apiDelete } from "./api";

export interface Schedule {
  id: string;
  specialty: string;
  doctorName: string;
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface CreateSchedule {
  specialty: string;
  doctorName: string;
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export function getAvailableSchedules(
  specialty?: string,
  date?: string
): Promise<Schedule[]> {
  const params = new URLSearchParams();

  if (specialty) params.set("specialty", specialty);
  if (date) params.set("date", date);

  const query = params.toString();

  return apiGet<Schedule[]>(
    `/schedules/available${query ? `?${query}` : ""}`
  );
}

export function getSchedules(): Promise<Schedule[]> {
  return apiGet<Schedule[]>("/schedules");
}

export function createSchedule(
  schedule: CreateSchedule
): Promise<Schedule> {
  return apiPost<Schedule>("/schedules", schedule);
}

export function updateSchedule(
  id: string,
  schedule: Partial<CreateSchedule>
): Promise<Schedule> {
  return apiPatch<Schedule>(
    `/schedules/${encodeURIComponent(id)}`,
    schedule
  );
}

export function deleteSchedule(id: string): Promise<void> {
  return apiDelete<void>(
    `/schedules/${encodeURIComponent(id)}`
  );
}
