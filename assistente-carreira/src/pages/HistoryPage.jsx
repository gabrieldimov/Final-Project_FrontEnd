import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import {
  deleteHistoryItem,
  getHistoryItemsByUser,
} from "../services/historyService";
import HistoryList from "../components/HistoryList";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function HistoryPage() {
  const { currentUser } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadItems() {
      try {
        const userItems = await getHistoryItemsByUser();
        setItems(userItems);
      } catch (caughtError) {
        console.error(caughtError);
        setError("Não foi possível carregar o histórico.");
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, [currentUser.uid]);

  async function handleDelete(itemId) {
    const confirmed = window.confirm("Eliminar esta análise?");

    if (!confirmed) {
      return;
    }

    try {
      await deleteHistoryItem(itemId);

      // Remove o item do ecrã sem voltar a pedir tudo ao Firestore
      setItems((currentItems) => {
        return currentItems.filter((item) => item.id !== itemId);
      });
    } catch (caughtError) {
      console.error(caughtError);
      setError("Não foi possível eliminar a análise.");
    }
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <h1>Histórico</h1>
      <ErrorMessage message={error} />
      {!error && <HistoryList items={items} onDelete={handleDelete} />}
    </div>
  );
}

export default HistoryPage;
