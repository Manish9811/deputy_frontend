import { Navigate, Outlet } from "react-router-dom";

export function PublicRoute({ children }) {
  const session = localStorage.getItem("session");

  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
