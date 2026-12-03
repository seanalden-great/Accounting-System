// src/components/ProtectedRoute.tsx
// import { Navigate, Outlet } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';

// export default function ProtectedRoute() {
//   const { token } = useAuth();

//   // Jika tidak ada token JWT, paksa kembali ke halaman Login
//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   // Jika aman, render layout halaman ERP
//   return <Outlet />;
// }

// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "../../contexts/AuthContext";

// export default function ProtectedRoute() {
//   const { token } = useAuth();
//   const activeToken = token || localStorage.getItem("token");

//   if (!activeToken) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Outlet />;
// }

// src/components/ProtectedRoute.tsx
import { useCallback } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../../contexts/AuthContext";
import { useIdleLogout } from "../hooks/useIdleLogout";

const IDLE_TIMEOUT_MINUTES = 15; // Ubah sesuai kebutuhan (misal 5, 10, 15)

export default function ProtectedRoute() {
  const { token, logout } = useAuth();
  const activeToken = token || localStorage.getItem("token");

  const handleIdle = useCallback(() => {
    logout();
    Swal.fire({
      icon: "info",
      title: "Sesi Berakhir",
      text: `Anda otomatis keluar karena tidak ada aktivitas selama ${IDLE_TIMEOUT_MINUTES} menit.`,
      confirmButtonColor: "#2563eb",
    });
  }, [logout]);

  useIdleLogout({
    timeoutMs: IDLE_TIMEOUT_MINUTES * 60 * 1000,
    enabled: Boolean(activeToken),
    onIdle: handleIdle,
  });

  if (!activeToken) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}