import AnalysisTypeSelect from "./AnalysisTypeSelect";

function ResumeForm({
  analysisType,
  onTypeChange,
  resumeText,
  onTextChange,
  onSubmit,
  loading,
}) {
  return (
    <form onSubmit={onSubmit}>
      <AnalysisTypeSelect
        value={analysisType}
        onChange={onTypeChange}
        disabled={loading}
      />

      <label>
        Currículo (usa um texto fictício)
        <textarea
          rows={10}
          value={resumeText}
          onChange={(event) => onTextChange(event.target.value)}
          disabled={loading}
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "A analisar..." : "Enviar"}
      </button>
    </form>
  );
}

export default ResumeForm;
