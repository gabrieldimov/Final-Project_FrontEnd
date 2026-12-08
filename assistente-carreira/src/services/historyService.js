import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";

import { auth, db } from "./firebase.js";

const history = collection(db, "history");

// Verifica se existe um utilizador autenticado
function requireUser() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Inicia sessão para continuar.");
  }

  return user;
}

// Verifica e limpa o título
function cleanTitle(title) {
  const cleaned = title.trim();

  if (!cleaned) {
    throw new Error("Escreve um título.");
  }

  return cleaned;
}

// ADICIONAR análise ao histórico
export async function addHistoryItem({
  title,
  analysisType,
  resumeText,
  analysis,
}) {
  console.log("1. A iniciar gravação...");

  const user = requireUser();

  console.log("2. Utilizador autenticado:", user.uid);

  try {
    const item = await addDoc(history, {
      uid: user.uid,
      title: cleanTitle(title),
      analysisType,
      resumeText,
      analysis,
      createdAt: serverTimestamp(),
    });

    console.log("3. Documento guardado:", item.id);

    return item.id;
  } catch (error) {
    console.error("Erro ao guardar no Firestore:", error);
    throw error;
  }
}

// BUSCAR todas as análises do utilizador
export async function getHistoryItemsByUser() {
  const { uid } = requireUser();

  const ownHistory = query(history, where("uid", "==", uid));

  const result = await getDocs(ownHistory);

  return result.docs.map((item) => ({
    ...item.data(),
    id: item.id,
  }));
}

// BUSCAR uma análise específica
export async function getHistoryItemById(id) {
  const user = requireUser();

  const item = await getDoc(doc(history, id));

  if (!item.exists()) {
    return null;
  }

  if (item.data().uid !== user.uid) {
    throw new Error("Não tens permissão para aceder a esta análise.");
  }

  return {
    ...item.data(),
    id: item.id,
  };
}

// EDITAR título e etiquetas
export async function updateHistoryItem(id, { title, tags }) {
  const user = requireUser();
  const itemRef = doc(history, id);
  const existingItem = await getDoc(itemRef);

  if (!existingItem.exists() || existingItem.data().uid !== user.uid) {
    throw new Error("Análise não encontrada ou sem permissão.");
  }

  await updateDoc(itemRef, {
    title: cleanTitle(title),
    tags,
  });
}

// ELIMINAR análise
export async function deleteHistoryItem(id) {
  const user = requireUser();
  const itemRef = doc(history, id);
  const existingItem = await getDoc(itemRef);

  if (!existingItem.exists() || existingItem.data().uid !== user.uid) {
    throw new Error("Análise não encontrada ou sem permissão.");
  }

  await deleteDoc(itemRef);
}
