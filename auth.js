import { auth, db } from "./firebase.js";
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { 
  doc, 
  setDoc, 
  getDoc, 
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const googleProvider = new GoogleAuthProvider();

// Google Sign-In
async function loginWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Check if user already exists in firestore
    const userDocRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userDocRef);
    
    if (!userDoc.exists()) {
      // Create new citizen user profile
      await setDoc(userDocRef, {
        uid: user.uid,
        name: user.displayName || "Anonymous Citizen",
        email: user.email,
        photoURL: user.photoURL || "",
        role: "citizen",
        reputation: 100, // starting reputation points
        createdAt: serverTimestamp()
      });
    }
    return user;
  } catch (error) {
    console.error("Google Sign-In failed:", error);
    throw error;
  }
}

// Logout
async function logoutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout failed:", error);
    throw error;
  }
}

// Get current logged in user
function getCurrentUser() {
  return auth.currentUser;
}

// Authentication state listener
function setupAuthListener(callback) {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      // Get role and other info from firestore
      const userDocRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        const userData = userDoc.data();
        callback({ ...user, ...userData });
      } else {
        // Fallback if user document is still creating
        callback({ ...user, role: "citizen", reputation: 100 });
      }
    } else {
      callback(null);
    }
  });
}

export { loginWithGoogle, logoutUser, getCurrentUser, setupAuthListener };
