import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAPB07LSZ7bVihyEDXInmm9UrWP8_JPye0",
  authDomain: "civicsense-ai-a8ff3.firebaseapp.com",
  projectId: "civicsense-ai-a8ff3",
  storageBucket: "civicsense-ai-a8ff3.firebasestorage.app",
  messagingSenderId: "983514565094",
  appId: "1:983514565094:web:d6ea971708d91f6b7b2e27"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
