import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
  // Obtem o utilizador atual, o estado de carregamento e a funcao de terminar sessao.
  const { currentUser, loadingAuth, logout } = useAuth();
  // Permite redirecionar o utilizador para outra pagina sem utilizar um Link.
  const navigate = useNavigate();

  // Termina a sessao e envia o utilizador de volta para a pagina inicial.
  async function handleLogout() {
    await logout();
    navigate("/");
  }

  // Conteudo do menu que sera mostrado ao utilizador.
  let menuLinks;

  // Enquanto a autenticacao esta a ser verificada, mostra uma mensagem de estado.
  if (loadingAuth) {
    menuLinks = <span role="status">A verificar sessão...</span>;
    // Utilizador autenticado: disponibiliza as paginas principais e a opcao de sair.
  } else if (currentUser) {
    menuLinks = (
      <>
        <Link to="/analyze">Analyze Resume</Link>
        <Link to="/history">History</Link>
        {/* Botao que executa o processo de logout. */}
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </>
    );
    // Utilizador nao autenticado: disponibiliza acesso ao login e ao registo.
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
