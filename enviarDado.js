import { database } from './firebaseConfig.js';
import { ref, push } 
from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

// 🔥 envia temperatura aleatória a cada 5s
setInterval(() => {

    const temperatura = (20 + Math.random() * 10).toFixed(1);

    push(ref(database, 'temperaturas'), {
        valor: Number(temperatura),
        timestamp: Date.now()
    });

    console.log("Enviado:", temperatura);

}, 5000);