import { Link } from "react-router-dom";

// Componente responsavel por apresentar uma analise guardada no historico.
function HistoryItemCard({ item, onDelete }) {
  const displayTitle = item.title || item.analysisType;
  const createdDate = item.createdAt?.toDate().toLocaleString("pt-PT");
  const tags = item.tags ?? [];

  return (
    // Container visual do item no historico.
    <article className="card">
      <h2>{displayTitle}</h2>
      <p>
        {item.analysisType} · {createdDate}
      </p>
      <p>
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </p>
      {/* Navega para a pagina com os detalhes completos da analise. */}
      <Link to={`/history/${item.id}`}>Ver detalhes</Link>{" "}
      <button className="secondary" onClick={() => onDelete(item.id)}>
        Eliminar
      </button>
    </article>
  );
}

export default HistoryItemCard;
