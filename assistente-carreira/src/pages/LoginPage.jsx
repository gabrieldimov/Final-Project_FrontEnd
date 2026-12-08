import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { authErrorMessage } from "../services/authService";
import ErrorMessage from "../components/ErrorMessage";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Volta à página que a pessoa queria abrir; por defeito vai para /analyze
  const destination = location.state?.from?.pathname ?? "/analyze";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Preenche o e-mail e a palavra-passe.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await login(email.trim(), password);
      navigate(destination, { replace: true });
    } catch (caughtError) {
      setError(authErrorMessage(caughtError));
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Entrar</h1>

      <label>
        E-mail
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label>
        Palavra-passe
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <ErrorMessage message={error} />

      <button type="submit" disabled={loading}>
        {loading ? "A entrar..." : "Entrar"}
      </button>
    </form>
  );
}

export default LoginPage;
