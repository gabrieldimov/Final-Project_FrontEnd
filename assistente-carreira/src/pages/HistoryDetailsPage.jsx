import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getHistoryItemById,
  updateHistoryItem,
} from "../services/historyService";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function HistoryDetailsPage() {
  // O nome "id" tem de coincidir com o da rota: /history/:id
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [title, setTitle] = useState("");
  const [tagsText, setTagsText] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function loadItem() {
      try {
        const foundItem = await getHistoryItemById(id);

        if (foundItem) {
          const savedTags = foundItem.tags ?? [];

          setItem(foundItem);
          setTitle(foundItem.title ?? "");
          setTagsText(savedTags.join(", "));
        }
      } catch (caughtError) {
        // Inclui "permission-denied" (registo de outra conta)
        console.error(caughtError);
        setLoadError("Este registo não existe ou não tens acesso a ele.");
      } finally {
        setLoading(false);
      }
    }

    loadItem();
  }, [id]);

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    setSaveError("");

    // Converte "estágio, React" em ["estágio", "React"]
    const separatedTags = tagsText.split(",");
    const trimmedTags = separatedTags.map((tag) => tag.trim());
    const tags = trimmedTags.filter((tag) => tag !== "");

    const newTitle = title.trim() || item.analysisType;

    try {
      await updateHistoryItem(id, { title: newTitle, tags: tags });
      setSaved(true);
    } catch (caughtError) {
      console.error(caughtError);
      setSaveError("Não foi possível guardar as alterações.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <Loader />;
  }

  if (loadError) {
    return <ErrorMessage message={loadError} />;
  }

  if (!item) {
    return (
      <p>
        Registo não encontrado. <Link to="/history">Voltar ao histórico</Link>
      </p>
    );
  }

  return (
    <div className="stack">
      <Link to="/history">← Voltar ao histórico</Link>

      <h1>{item.title || item.analysisType}</h1>

      <label>
        Título
        <input
          value={title}
          maxLength={80}
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>

      <label>
        Etiquetas (separadas por vírgulas)
        <input
          value={tagsText}
          placeholder="estágio, React"
          onChange={(event) => setTagsText(event.target.value)}
        />
      </label>

      <button onClick={handleSave} disabled={saving}>
        {saving ? "A guardar..." : "Guardar alterações"}
      </button>

      {saved && <p className="ok">Alterações guardadas.</p>}
      <ErrorMessage message={saveError} />

      <h2>Currículo</h2>
      <p className="result">{item.resumeText}</p>

      <h2>Análise ({item.analysisType})</h2>
      <p className="result">{item.analysis}</p>
    </div>
  );
}

export default HistoryDetailsPage;
