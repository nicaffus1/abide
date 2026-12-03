import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { initializeAuth, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Providence 2 uses its own Firebase project. This client configuration is
// intentionally public; authorization is enforced by Firebase Authentication
// and Firestore Security Rules.
export const firebaseApp=initializeApp({
 apiKey:"AIzaSyCZxUXX82m_U7StiOcN3VAegCofUTrfzOE",
 authDomain:"providence-2-abide-2026.firebaseapp.com",
 projectId:"providence-2-abide-2026",
 storageBucket:"providence-2-abide-2026.firebasestorage.app",
 messagingSenderId:"941864512301",
 appId:"1:941864512301:web:99f403b0dc18909ab781a4"
},"providence-2");
export const auth=initializeAuth(firebaseApp,{persistence:browserLocalPersistence});
export const db=getFirestore(firebaseApp);
