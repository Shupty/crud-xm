// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB3aQRGS4B_Upy5MHoC3XSW8R_hZTG52oI",
  authDomain: "crud-exam-e1bf3.firebaseapp.com",
  databaseURL: "https://crud-exam-e1bf3-default-rtdb.firebaseio.com",
  projectId: "crud-exam-e1bf3",
  storageBucket: "crud-exam-e1bf3.firebasestorage.app",
  messagingSenderId: "949817377852",
  appId: "1:949817377852:web:c9127a4805056a2eb3ef39",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default firebaseConfig;
