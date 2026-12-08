import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function HomePage() {
  const { currentUser } = useAuth();

  let callToAction;

  if (currentUser) {
    callToAction = <Link to="/analyze">Analisar um currículo</Link>;
  } else {
    callToAction = (
      <p>
        <Link to="/login">Entrar</Link> ou{" "}
        <Link to="/register">criar conta</Link>
      </p>
    );
  }

  return (
    <div className="stack">
      <h1>Assistente de carreira com IA</h1>
      <p>
        Cola um currículo, escolhe o tipo de análise e guarda o resultado no teu
        histórico.
      </p>
      {callToAction}
    </div>
  );
}

export default HomePage;
