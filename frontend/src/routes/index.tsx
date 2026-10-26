import {
  BrowserRouter,
  Navigate,
  useRoutes,
  type RouteObject,
} from "react-router-dom";

import appointmentRoutes from "./appointment.routes";
import adminRoutes from "./admin.routes";
import { ROUTES } from "./paths";

export const appRoutes: RouteObject[] = [
  {
    path: ROUTES.HOME,
    element: <Navigate to={ROUTES.APPOINTMENTS} replace />,
  },
  ...appointmentRoutes,
  ...adminRoutes,
  {
    path: "*",
    element: <Navigate to={ROUTES.APPOINTMENTS} replace />,
  },
];

function RouteRenderer() {
  return useRoutes(appRoutes);
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <RouteRenderer />
    </BrowserRouter>
  );
}
