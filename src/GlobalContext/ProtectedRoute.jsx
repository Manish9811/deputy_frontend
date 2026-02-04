import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Context } from "./GlobalContext";

export default function ProtectedRoute({ children }) {
    // Example: session stored in localStorage
    const {isLogin} = useContext(Context)

    if (!isLogin) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
