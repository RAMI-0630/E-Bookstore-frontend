import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoutes = ({ children }) => {
  const token = JSON.parse(sessionStorage.getItem("token"));
  //   return token ? children : <Navigate to="/login" />;
  return token ? <Outlet /> : <Navigate to="/login" />;
};
