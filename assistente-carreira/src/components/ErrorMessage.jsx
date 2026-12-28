function ErrorMessage({ message }) {
  // Não renderiza nenhum elemento quando não existe uma mensagem.
  if (!message) return null;

  return (
    <p role="alert" className="error">
      {message}
    </p>
  );
}

export default ErrorMessage;
