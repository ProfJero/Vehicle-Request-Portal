/* Bundled into public/firebase.js by `npm run build`; loaded lazily by index.html. */
export { initializeApp } from 'firebase/app';
export {
  initializeFirestore, getFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, collection, getDoc, getDocs, onSnapshot, writeBatch
} from 'firebase/firestore';
export { getAnalytics, isSupported as analyticsSupported } from 'firebase/analytics';
