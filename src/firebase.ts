import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  //   // COPY this from your Firebase Console
  //   apiKey: "your-api-key-goes-here",
  //   authDomain: "your-project-name-here.firebaseapp.com",
  //   databaseURL: "https://your-project-name-here.firebaseio.com",
  //   projectId: "your-project-name-here",
  //   storageBucket: "your-project-name.appspot.com",
  //   messagingSenderId: "xxxxxxxx",
  apiKey: "AIzaSyDygMxbT9tLqi51vaxaDuPUXw9VIZ9fHhc",
  authDomain: "brew-and-save-6f7aa.firebaseapp.com",
  projectId: "brew-and-save-6f7aa",
  storageBucket: "brew-and-save-6f7aa.firebasestorage.app",
  messagingSenderId: "174954587925",
  appId: "1:174954587925:web:24db48bd8957eb398b2b1c",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { auth };
export default db;
