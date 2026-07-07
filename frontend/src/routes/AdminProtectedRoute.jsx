import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const AdminProtectedRoute = () => {
  const user = useSelector((state) => state.auth.user);
  console.log("USER:", user);

    if (user === undefined) return null;
    
  return user && user.role === "admin" ? (
    <Outlet />
  ) : (
    <Navigate to="/admin/login" />
  );
};

export default AdminProtectedRoute;