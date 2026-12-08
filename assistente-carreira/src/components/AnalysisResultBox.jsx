import ReactMarkdown from "react-markdown";
import ErrorMessage from "./ErrorMessage";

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

      <div className="stack">
        <label>
          Título
          <input
            value={title}
            maxLength={80}
            onChange={(event) => onTitleChange(event.target.value)}
            disabled={saved}
          />
        </label>

        <button onClick={onSave} disabled={saving || saved}>
          {saveButtonText}
        </button>

        {saved && <p className="ok">Análise guardada no histórico.</p>}
        <ErrorMessage message={saveError} />
      </div>
    </section>
  );
}

export default AnalysisResultBox;
