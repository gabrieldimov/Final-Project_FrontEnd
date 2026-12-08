import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div>
      <h1>Página não encontrada</h1>
      <Link to="/">Voltar à página inicial</Link>
    </div>
  );
}

export default NotFoundPage;
