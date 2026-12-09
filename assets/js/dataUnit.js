
import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getDatabase,
    ref,
    onValue
} from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyChDSFiZZl8tk570u3DpW8qmjkCfAIioLs",
    authDomain: "hgi-apps.firebaseapp.com",
    databaseURL: "https://hgi-apps-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "hgi-apps",
    storageBucket: "hgi-apps.firebasestorage.app",
    messagingSenderId: "856359858046",
    appId: "1:856359858046:web:b163e82daca15a80544d2f"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dataRef = ref(db, "siteplan/hapana");
onValue(dataRef, (snapshot) => {

    if (snapshot.exists()) {

        const data = snapshot.val();

        const ttl = Number(data.bf) + Number(data.dp) + Number(data.ls) 
        const ss = Number(data.jml) - ttl
        const ssMes = Number(data["mes-jml"]) - Number(data["mes-sold"])

        document.getElementById("bfId").textContent =
            `${data.bf} ` ?? "-";

        document.getElementById("dpId").textContent =
            `${data.dp} ` ?? "-";

        document.getElementById("ttlId").textContent =
            `${ttl} ` ?? "-";

        document.getElementById("lsId").textContent =
            `${data.ls} ` ?? "-";

        document.getElementById("avlId").textContent =
            `${ss} ` ?? "-";

        document.getElementById("ttlMesId").textContent =
            `${data["mes-sold"]} ` ?? "-";

        document.getElementById("avlMesId").textContent =
            `${ssMes} `  ?? "-";

        console.log("Firebase Data:", data);

    } else {

        console.log("Data tidak ditemukan!");

    }

}, (error) => {

    console.error("Firebase Error:", error);

});
