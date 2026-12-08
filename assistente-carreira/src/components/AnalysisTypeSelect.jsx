import { analysisTypes } from "../services/deepseekService";

function AnalysisTypeSelect({ value, onChange, disabled }) {
  return (
    <label>
      Tipo de análise
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
      >
        {analysisTypes.map((analysisType) => (
          <option key={analysisType} value={analysisType}>
            {analysisType}
          </option>
        ))}
      </select>
    </label>
  );
}

export default AnalysisTypeSelect;
