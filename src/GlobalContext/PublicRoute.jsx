import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Context } from "./GlobalContext";

export function PublicRoute({ children }) {
  const {isLogin} = useContext(Context)

  if (isLogin) {
    return <Navigate to="/" replace />;
  }

  return children;
}
