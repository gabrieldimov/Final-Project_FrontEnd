import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { authErrorMessage } from "../services/authService";
import ErrorMessage from "../components/ErrorMessage";

const emailPattern = /^\S+@\S+\.\S+$/;

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Devolve o texto do primeiro problema encontrado, ou "" se estiver tudo certo
  function validateForm() {
    if (!email.trim() || !password || !confirmPassword) {
      return "Preenche todos os campos.";
    }

    if (!emailPattern.test(email.trim())) {
      return "O e-mail não é válido.";
    }

    if (password.length < 6) {
      return "A palavra-passe deve ter pelo menos 6 caracteres.";
    }

    if (password !== confirmPassword) {
      return "As palavras-passe não coincidem.";
    }

    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");

    try {
      await register(email.trim(), password); // o Firebase inicia a sessão
      navigate("/analyze");
    } catch (caughtError) {
      setError(authErrorMessage(caughtError));
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Criar conta</h1>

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

      <label>
        Confirmar palavra-passe
        <input
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
      </label>

      <ErrorMessage message={error} />

      <button type="submit" disabled={loading}>
        {loading ? "A criar..." : "Criar conta"}
      </button>
    </form>
  );
}

export default RegisterPage;
