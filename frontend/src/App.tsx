import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AppointmentsPage from "./pages/AppointmentsPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import AdminAppointmentsPage from "./pages/AdminAppointmentsPage";
import AdminSchedulesPage from "./pages/AdminSchedulesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página principal: citas del estudiante */}
        <Route
          path="/"
          element={<Navigate to="/appointments" replace />}
        />

        {/* Módulo del estudiante */}
        <Route
          path="/appointments"
          element={<AppointmentsPage />}
        />

        <Route
          path="/appointments/new"
          element={<BookAppointmentPage />}
        />

        {/* Módulo administrativo */}
        <Route
          path="/admin/appointments"
          element={<AdminAppointmentsPage />}
        />

        <Route
          path="/admin/schedules"
          element={<AdminSchedulesPage />}
        />

        {/* Página para rutas inexistentes */}
        <Route
          path="*"
          element={<Navigate to="/appointments" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;