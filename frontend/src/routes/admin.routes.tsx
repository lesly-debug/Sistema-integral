import type { RouteObject } from "react-router-dom";
import AdminAppointmentsPage from "../pages/AdminAppointmentsPage";
import AdminSchedulesPage from "../pages/AdminSchedulesPage";
import { ROUTES } from "./paths";

const adminRoutes: RouteObject[] = [
  {
    path: ROUTES.ADMIN_APPOINTMENTS,
    element: <AdminAppointmentsPage />,
  },
  {
    path: ROUTES.ADMIN_SCHEDULES,
    element: <AdminSchedulesPage />,
  },
];

export default adminRoutes;
