// Unconfigured isolated project. Replace only with a NEW Firebase project.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { initializeAuth, inMemoryPersistence } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
export const firebaseApp=initializeApp({apiKey:"sandbox-not-configured",authDomain:"providence-sandbox-unconfigured.invalid",projectId:"providence-sandbox-unconfigured",appId:"sandbox-not-configured"},"providence-sandbox");
export const auth=initializeAuth(firebaseApp,{persistence:inMemoryPersistence});
export const db=getFirestore(firebaseApp);
