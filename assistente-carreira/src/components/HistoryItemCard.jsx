import { Link } from "react-router-dom";

function HistoryItemCard({ item, onDelete }) {
  const displayTitle = item.title || item.analysisType;
  const createdDate = item.createdAt?.toDate().toLocaleString("pt-PT");
  const tags = item.tags ?? [];

  return (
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
      <Link to={`/history/${item.id}`}>Ver detalhes</Link>{" "}
      <button className="secondary" onClick={() => onDelete(item.id)}>
        Eliminar
      </button>
    </article>
  );
}

export default HistoryItemCard;
