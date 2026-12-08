import HistoryItemCard from "./HistoryItemCard";

function HistoryList({ items, onDelete }) {
  if (items.length === 0) {
    return <p>Ainda não tens análises guardadas. Faz uma em Analyze Resume.</p>;
  }

  return items.map((item) => (
    <HistoryItemCard key={item.id} item={item} onDelete={onDelete} />
  ));
}

export default HistoryList;
