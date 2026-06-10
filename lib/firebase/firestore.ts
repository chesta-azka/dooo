import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  QueryConstraint,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './config';

export async function createDocument(collName: string, data: any) {
  const collRef = collection(db, collName);
  return addDoc(collRef, {
    ...data,
    createdAt: serverTimestamp()
  });
}

export async function createDocumentWithId(collName: string, docId: string, data: any) {
  const docRef = doc(db, collName, docId);
  return setDoc(docRef, {
    ...data,
    createdAt: serverTimestamp()
  });
}

export async function getDocument(collName: string, docId: string) {
  const docRef = doc(db, collName, docId);
  const snap = await getDoc(docRef);
  if (snap.exists()) {
    return { id: snap.id, ...snap.data() };
  }
  return null;
}

export async function queryDocuments(collName: string, ...constraints: QueryConstraint[]) {
  const collRef = collection(db, collName);
  const q = query(collRef, ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function updateDocument(collName: string, docId: string, data: any) {
  const docRef = doc(db, collName, docId);
  return updateDoc(docRef, data);
}

export async function deleteDocument(collName: string, docId: string) {
  const docRef = doc(db, collName, docId);
  return deleteDoc(docRef);
}
