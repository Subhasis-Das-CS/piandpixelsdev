import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from '../firebase';

export const MAX_CIRCUITS_PER_STUDENT = 30;
const DRAFT_KEY_PREFIX = 'pi_pixels_logic_draft_';

const circuitsCol = (uid) => collection(db, 'users', uid, 'logic_circuits');

export async function listStudentCircuits(uid) {
  if (!uid || !db) return [];
  const q = query(circuitsCol(uid), orderBy('updatedAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

export async function saveStudentCircuit(
  uid,
  { id = null, name, circuitState, gateCount = 0, wireCount = 0 }
) {
  if (!uid || !db) throw new Error('Please sign in to save circuits.');

  const trimmedName = String(name || '').trim().slice(0, 80);
  if (!trimmedName) throw new Error('Please enter a circuit name.');

  const circuitJson = JSON.stringify(circuitState);
  if (circuitJson.length > 200000) {
    throw new Error('Circuit is too large to save.');
  }

  const now = new Date().toISOString();

  // Overwrite an existing saved circuit
  if (id) {
    const ref = doc(db, 'users', uid, 'logic_circuits', id);
    await updateDoc(ref, {
      name: trimmedName,
      circuitJson,
      gateCount,
      wireCount,
      updatedAt: now,
    });
    return { id, name: trimmedName, circuitJson, gateCount, wireCount, updatedAt: now };
  }

  // Creating a new circuit: enforce per-student limit
  const existing = await getDocs(circuitsCol(uid));
  if (existing.size >= MAX_CIRCUITS_PER_STUDENT) {
    throw new Error(
      `You have reached the limit of ${MAX_CIRCUITS_PER_STUDENT} saved circuits. Delete an old one to save a new circuit.`
    );
  }

  const payload = {
    name: trimmedName,
    circuitJson,
    gateCount,
    wireCount,
    schemaVersion: 1,
    createdAt: now,
    updatedAt: now,
  };
  const docRef = await addDoc(circuitsCol(uid), payload);
  return { id: docRef.id, ...payload };
}

export async function renameStudentCircuit(uid, circuitId, newName) {
  if (!uid || !db || !circuitId) return;
  const trimmedName = String(newName || '').trim().slice(0, 80);
  if (!trimmedName) throw new Error('Circuit name cannot be empty.');

  await updateDoc(doc(db, 'users', uid, 'logic_circuits', circuitId), {
    name: trimmedName,
    updatedAt: new Date().toISOString(),
  });
  return trimmedName;
}

export async function deleteStudentCircuit(uid, circuitId) {
  if (!uid || !db || !circuitId) return;
  await deleteDoc(doc(db, 'users', uid, 'logic_circuits', circuitId));
}

export function parseCircuitJson(circuitJson) {
  try {
    return JSON.parse(circuitJson);
  } catch {
    return null;
  }
}

// Optional auto-draft in localStorage so accidental refreshes never wipe unsaved work
export function saveLocalDraft(uid, draft) {
  try {
    localStorage.setItem(`${DRAFT_KEY_PREFIX}${uid || 'guest'}`, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLocalDraft(uid) {
  try {
    const raw = localStorage.getItem(`${DRAFT_KEY_PREFIX}${uid || 'guest'}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearLocalDraft(uid) {
  try {
    localStorage.removeItem(`${DRAFT_KEY_PREFIX}${uid || 'guest'}`);
  } catch {
    // Ignore
  }
}