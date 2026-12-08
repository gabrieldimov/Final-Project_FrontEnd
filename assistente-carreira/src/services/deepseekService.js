const prompts = new Map([
  ["Resume Review", "Avalia clareza, estrutura e impacto. Sugere melhorias."],
  [
    "Strengths and Weaknesses",
    "Identifica competências demonstradas e aspetos a melhorar.",
  ],
  [
    "Interview Preparation",
    "Sugere perguntas de entrevista com base no currículo.",
  ],
]);

// Tipos de análise disponíveis no formulário
export const analysisTypes = [
  "Resume Review",
  "Strengths and Weaknesses",
  "Interview Preparation",
];

export async function askDeepSeek(resumeText, analysisType) {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY?.trim();
  const text = resumeText.trim();
  const prompt = prompts.get(analysisType);

  if (!text) throw new Error("Cola um currículo fictício.");
  if (!prompt) throw new Error("Escolhe um tipo de análise.");
  if (!apiKey) throw new Error("Configura a chave da aula em .env.local.");

  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-flash",
      stream: false,
      thinking: { type: "disabled" },
      messages: [
        { role: "system", content: `Responde em português. ${prompt}` },
        { role: "user", content: text },
      ],
    }),
  });

  if (!response.ok) throw new Error(`Erro DeepSeek (HTTP ${response.status}).`);

  const data = await response.json();
  const choice = data?.choices?.[0];

  if (choice?.finish_reason === "length") {
    throw new Error("A resposta ficou incompleta. Experimenta um texto menor.");
  }

  if (choice && choice.finish_reason !== "stop") {
    throw new Error("A análise foi interrompida. Tenta novamente.");
  }

  const analysis = choice?.message?.content?.trim();

  if (!analysis) throw new Error("O DeepSeek devolveu uma análise vazia.");

  return analysis;
}
