import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const PrivateRoutes = ({ element }) => {
  const token = localStorage.getItem("access");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const { exp } = jwtDecode(token);
    if (Date.now() >= exp * 1000) {
      localStorage.removeItem("access");
      return <Navigate to="/login" replace />;
    }
  } catch (error) {
    return <Navigate to="/login" replace />;
  }

  return element;
};

export default PrivateRoutes;
