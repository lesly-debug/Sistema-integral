import type { RouteObject } from "react-router-dom";
import AppointmentsPage from "../pages/AppointmentsPage";
import BookAppointmentPage from "../pages/BookAppointmentPage";
import { ROUTES } from "./paths";

const appointmentRoutes: RouteObject[] = [
  {
    path: ROUTES.APPOINTMENTS,
    element: <AppointmentsPage />,
  },
  {
    path: ROUTES.BOOK_APPOINTMENT,
    element: <BookAppointmentPage />,
  },
];

export default appointmentRoutes;
