 import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedAdminRoute = ({ children }) => {
  const user = useSelector((state) => state.user.currentUser);
  const localUser = localStorage.getItem("user");

  // Show nothing while checking auth
  if (!user && localUser) {
    return <div className="text-white text-center p-10">Loading...</div>;
  }

  if (!user || user.role !== "ROLE_ADMIN") {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedAdminRoute;

