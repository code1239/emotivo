import firebase from 'firebase/app';
import 'firebase/firebase-database';
const firebaseConfig = {
    apiKey: "***",
    authDomain: "foodemotion-cc22b.firebaseapp.com",
    databaseURL: "https://foodemotion-cc22b-default-rtdb.firebaseio.com",
    projectId: "foodemotion-cc22b",
    storageBucket: "foodemotion-cc22b.appspot.com",
    messagingSenderId: "***",
    appId: "***"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);

export default firebase;