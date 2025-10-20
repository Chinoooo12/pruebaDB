
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

  
  import { datos } from "./elementos.js";

   const firebaseConfig = {
    apiKey: "AIzaSyDThadktQu2xXPpeKEzVVnD4Rk17fyPCwg",
    authDomain: "hola-e582a.firebaseapp.com",
    projectId: "hola-e582a",
    storageBucket: "hola-e582a.firebasestorage.app",
    messagingSenderId: "407566920375",
    appId: "1:407566920375:web:89047e83af44e6fb11bb32",
    measurementId: "G-QMJXDJDNQ7"
  };

  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getFirestore(app);


datos.btn.addEventListener("click", async function () {
  // call guardarDatos if it's defined
  if (typeof guardarDatos === "function") guardarDatos();
  try {
    const docRef = await addDoc(collection(db, "users"), {
      first: datos.nombre.value,
      last: datos.apellido.value,
      born: datos.fecha.value
    });

    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }
});

