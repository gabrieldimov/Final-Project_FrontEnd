import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase.js";

export async function registerUser(email, password) {
  const result = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password,
  );
  return result.user;
}

export async function loginUser(email, password) {
  const result = await signInWithEmailAndPassword(auth, email.trim(), password);
  return result.user;
}

export function logoutUser() {
  return signOut(auth);
}

export function authErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "Este e-mail já está registado.",
    "auth/invalid-credential": "E-mail ou palavra-passe incorretos.",
    "auth/invalid-email": "O e-mail não é válido.",
    "auth/too-many-requests":
      "Demasiadas tentativas. Tenta novamente mais tarde.",
    "auth/weak-password": "A palavra-passe é demasiado fraca.",
  };

  return (
    messages[error?.code] ??
    error?.message ??
    "Ocorreu um erro de autenticação."
  );
}
