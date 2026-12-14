// 1) Firebase Console -> Project settings -> Your apps (Web)
const FIREBASE = {
  apiKey: "AIzaSyBHnucbkz-ANt4czPwiAW2dPXJ91XdvHdI",
  authDomain: "pertimstudio-c0e1a.firebaseapp.com",
  projectId: "pertimstudio-c0e1a",
  storageBucket: "pertimstudio-c0e1a.firebasestorage.app",
  messagingSenderId: "1022915143776",
  appId: "1:1022915143776:web:dc3dcd21963f8bc58efb05",
  measurementId: "G-G10NN5LFBM"
};
// 2) emailjs.com. В шаблоне письма: To = {{to_email}}, в тексте {{nickname}} и {{code}}
const MAIL = { publicKey:"WK7og_huDo-ifTdnZ", service:"service_tn4842z", template:"template_pdvqt2p" };
// Только почта, без пароля. Та же почта указана в firestore.rules
const ADMIN = "pertim.studio@gmail.com";