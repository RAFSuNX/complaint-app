import { collection, addDoc, getDocs, doc, deleteDoc, updateDoc, query, where, Timestamp, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export interface Warning {
  id: string;
  type: 'info' | 'warning' | 'error';
  message: string;
  active: boolean;
  createdAt: Date;
  expiresAt?: Date;
}

export async function createWarning(data: Omit<Warning, 'id' | 'createdAt'>) {
  const warningData = {
    ...data,
    createdAt: Timestamp.now(),
    expiresAt: data.expiresAt ? Timestamp.fromDate(data.expiresAt) : null,
  };
  
  const docRef = await addDoc(collection(db, 'warnings'), warningData);
  return { id: docRef.id, ...warningData };
}

// Modified to use a simpler query that doesn't require a composite index
export async function getActiveWarnings() {
  const now = Timestamp.now();
  const q = query(
    collection(db, 'warnings'),
    where('active', '==', true),
    orderBy('createdAt', 'desc')
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs
    .map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      expiresAt: doc.data().expiresAt?.toDate(),
    }))
    .filter(warning => !warning.expiresAt || warning.expiresAt > new Date()) as Warning[];
}

export async function getAllWarnings() {
  const q = query(collection(db, 'warnings'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
    expiresAt: doc.data().expiresAt?.toDate(),
  })) as Warning[];
}

export async function updateWarning(id: string, data: Partial<Warning>) {
  const docRef = doc(db, 'warnings', id);
  if (data.expiresAt) {
    data.expiresAt = Timestamp.fromDate(data.expiresAt);
  }
  await updateDoc(docRef, data);
}

export async function deleteWarning(id: string) {
  const docRef = doc(db, 'warnings', id);
  await deleteDoc(docRef);
}