import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export async function getProfileById(uid) {
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function saveProfile(uid, fields) {
  const profileref = doc(db, "users", uid);
  await setDoc(profileref, fields, { merge: true });
}
