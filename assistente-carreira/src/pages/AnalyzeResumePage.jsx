import { useState } from "react";
import { Link } from "react-router-dom";
import { analysisTypes, askDeepSeek } from "../services/deepseekService";
import { addHistoryItem } from "../services/historyService";
import ResumeForm from "../components/ResumeForm";
import AnalysisResultBox from "../components/AnalysisResultBox";
import ErrorMessage from "../components/ErrorMessage";

function AnalyzeResumePage() {
  const [analysisType, setAnalysisType] = useState(analysisTypes[0]);
  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState(null); // {analysisType, resumeText, analysis}
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return; // evita envios repetidos
    setLoading(true);
    setError("");
    setResult(null);
    setSaved(false);
    setSaveError("");
    try {
      const analysis = await askDeepSeek(resumeText, analysisType);
      // Guardamos uma "fotografia" dos dados que originaram este resultado
      setResult({ analysisType, resumeText, analysis });
      setTitle(analysisType); // título automático, editável antes de guardar
    } catch (err) {
      setError(err.message); // o currículo mantém-se no campo
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (saving || saved || !result) return;

    setSaving(true);
    setSaveError("");

    try {
      await addHistoryItem({
        ...result,
        title: title.trim() || result.analysisType,
      });

      setSaved(true);
    } catch (err) {
      console.error("Erro ao guardar análise:", err);
      setSaveError(err.message || "Não foi possível guardar a análise.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="stack">
      <h1>Analisar currículo</h1>
      <ResumeForm
        analysisType={analysisType}
        onTypeChange={setAnalysisType}
        resumeText={resumeText}
        onTextChange={setResumeText}
        onSubmit={handleSubmit}
        loading={loading}
      />
      <ErrorMessage message={error} />
      {result && (
        <AnalysisResultBox
          result={result}
          title={title}
          onTitleChange={setTitle}
          onSave={handleSave}
          saving={saving}
          saved={saved}
          saveError={saveError}
        />
      )}
      {saved && <Link to="/history">Ver o histórico</Link>}
    </div>
  );
}

export default AnalyzeResumePage;
