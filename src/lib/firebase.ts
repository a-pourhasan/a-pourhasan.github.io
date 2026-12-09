import { initializeApp } from 'firebase/app';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDBi03wWRmoylTtpuRS-JvXiwF8pfc2mPY',
  authDomain: 'amirp-portfolio.firebaseapp.com',
  projectId: 'amirp-portfolio',
  storageBucket: 'amirp-portfolio.firebasestorage.app',
  messagingSenderId: '414375744930',
  appId: '1:414375744930:web:5bf82209a434f1d1e24efb',
  measurementId: 'G-N3ZZECPJD9',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export interface ContactMessagePayload {
  name: string;
  email: string;
  message: string;
  projectType?: string;
  budget?: string;
  sourceUrl?: string;
}

export async function saveContactMessage(payload: ContactMessagePayload): Promise<void> {
  await addDoc(collection(db, 'messages'), {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
    projectType: payload.projectType || 'General Inquiry',
    budget: payload.budget || 'Flexible',
    sourceUrl: payload.sourceUrl || '',
    createdAt: serverTimestamp(),
  });
}
