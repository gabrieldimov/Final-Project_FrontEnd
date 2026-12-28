import ReactMarkdown from "react-markdown";
import ErrorMessage from "./ErrorMessage";

// Componente que mostra o resultado de uma análise e permite guardar o resultado no histórico.
function AnalysisResultBox({
  result,
  title,
  onTitleChange,
  onSave,
  saving,
  saved,
  saveError,
}) {
  let saveButtonText = "Guardar";

  // Altera o texto do botão conforme o estado atual da operação de guardar.
  if (saving) {
    saveButtonText = "A guardar...";
  } else if (saved) {
    saveButtonText = "Guardado";
  }

  return (
    <section className="card">
      <h2>Resultado ({result.analysisType})</h2>

      <div className="result">
        <ReactMarkdown>{result.analysis}</ReactMarkdown>
      </div>

      {/* Área onde o utilizador define o título e guarda a análise. */}
      <div className="stack">
        <label>
          Título
          {/* Campo limitado a 80 caracteres; envia alterações ao componente pai.
              Fica bloqueado depois de a análise ser guardada. */}
          <input
            value={title}
            maxLength={80}
            onChange={(event) => onTitleChange(event.target.value)}
            disabled={saved}
          />
        </label>

        {/* Executa a ação de guardar e fica desativado durante ou após o sucesso. */}
        <button onClick={onSave} disabled={saving || saved}>
          {saveButtonText}
        </button>

        {saved && <p className="ok">Análise guardada no histórico.</p>}
        {/* Apresenta uma mensagem de erro caso o processo de guardar falhe. */}
        <ErrorMessage message={saveError} />
      </div>
    </section>
  );
}

export default AnalysisResultBox;
