/* Bundled into public/firebase.js by `npm run build`; loaded by index.html. */
export { initializeApp, deleteApp } from 'firebase/app';
export {
  getFirestore, connectFirestoreEmulator, doc, collection, getDoc, getDocs, onSnapshot, writeBatch
} from 'firebase/firestore';
export {
  getAuth, connectAuthEmulator, onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword,
  sendPasswordResetEmail, updatePassword, reauthenticateWithCredential, EmailAuthProvider
} from 'firebase/auth';
export { getAnalytics, isSupported as analyticsSupported } from 'firebase/analytics';
