import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { currentUser, loadingAuth, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  let menuLinks;

  if (loadingAuth) {
    menuLinks = <span role="status">A verificar sessão...</span>;
  } else if (currentUser) {
    menuLinks = (
      <>
        <Link to="/analyze">Analyze Resume</Link>
        <Link to="/history">History</Link>
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </>
    );
  } else {
    menuLinks = (
      <>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </>
    );
  }

  return (
    <nav>
      <Link to="/">Home</Link>
      {menuLinks}
    </nav>
  );
}

export default Navbar;
