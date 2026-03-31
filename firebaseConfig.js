// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";


// Config Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBgFd1f4zkzs6nTftAfZi46w5EsxYxezz8",
  authDomain: "temperatura-45a15.firebaseapp.com",
  projectId: "temperatura-45a15",
  storageBucket: "temperatura-45a15.firebasestorage.app",
  messagingSenderId: "207291966765",
  appId: "1:207291966765:web:e84a9dae14421c0a8a5fa4",
  measurementId: "G-J2GQ723EDG"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Exporta apenas o banco de dados
export { database };