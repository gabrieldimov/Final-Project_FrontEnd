import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function ProtectedRoute() {
  const { currentUser, loadingAuth } = useAuth();
  const location = useLocation();

  // Enquanto verifica a autenticação
  if (loadingAuth) {
    return <p>A verificar sessão...</p>;
  }

  // Se não estiver autenticado, vai para o Login
  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Se estiver autenticado, permite aceder à página
  return <Outlet />;
}

export default ProtectedRoute;
