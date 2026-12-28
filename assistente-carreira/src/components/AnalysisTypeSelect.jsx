import { analysisTypes } from "../services/deepseekService";

// Componente responsavel por permitir a escolha do tipo de analise do curriculo.
function AnalysisTypeSelect({ value, onChange, disabled }) {
  return (
    <label>
      Tipo de análise
      <select
        value={value}
        // Envia o novo tipo de analise para o componente pai.
        onChange={(event) => onChange(event.target.value)}
        // Desativa o campo quando uma analise esta em andamento.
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
