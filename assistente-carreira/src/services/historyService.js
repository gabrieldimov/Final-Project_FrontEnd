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

function requireUser() {
  const user = auth.currentUser;
  if (!user) throw new Error("Inicia sessão para continuar.");
  return user;
}

function cleanTitle(title) {
  const cleaned = title.trim();
  if (!cleaned) throw new Error("Escreve um título.");
  return cleaned;
}

export async function addHistoryItem({
  title,
  analysisType,
  resumeText,
  analysis,
}) {
  const { uid } = requireUser();
  const item = await addDoc(history, {
    uid,
    title: cleanTitle(title),
    analysisType,
    resumeText,
    analysis,
    createdAt: serverTimestamp(),
  });
  return item.id;
}

export async function getHistoryItemsByUser() {
  const { uid } = requireUser();
  const ownHistory = query(history, where("uid", "==", uid));
  const result = await getDocs(ownHistory);
  return result.docs.map((item) => ({ ...item.data(), id: item.id }));
}

export async function getHistoryItemById(id) {
  requireUser();
  const item = await getDoc(doc(history, id));
  return item.exists() ? { ...item.data(), id: item.id } : null;
}

export async function updateHistoryItem(id, { title, tags }) {
  requireUser();
  await updateDoc(doc(history, id), {
    title: cleanTitle(title),
    tags,
  });
}

export async function deleteHistoryItem(id) {
  requireUser();
  await deleteDoc(doc(history, id));
}
