import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    // Example: session stored in localStorage
    const session = localStorage.getItem("session");

    if (!session) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
