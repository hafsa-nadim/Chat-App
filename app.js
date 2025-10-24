 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword , signInWithEmailAndPassword , onAuthStateChanged , GoogleAuthProvider , signInWithPopup , signOut} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  
  const firebaseConfig = {
    apiKey: "AIzaSyCE00Iq-vCIz19uuD_CsB5S9TeJs9MKLgM",
    authDomain: "real-time-database-8ca56.firebaseapp.com",
    projectId: "real-time-database-8ca56",
    storageBucket: "real-time-database-8ca56.firebasestorage.app",
    messagingSenderId: "395187705387",
    appId: "1:395187705387:web:c47ff0c77a3b963d6afc6e",
    measurementId: "G-48E6KVHVV4"
  };

  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();

  document.getElementById('signup')?.addEventListener('click' , ()=>{
    const email = document.getElementById('email').value;
    const password =document.getElementById('password').value;

    createUserWithEmailAndPassword(auth , email , password)
    .then(()=>{
      alert('SignUp Succesfull!');
      window.location.href = 'user.html';
    })
    .catch((error)=>{
      alert(error.message)
    })
  })


  document.getElementById('login')?.addEventListener('click' , ()=>{
    const email = document.getElementById('email').value;
    const password =document.getElementById('password').value;

    signInWithEmailAndPassword(auth , email , password)
    .then(()=>{
      alert('Login Succesfull!');
      window.location.href = 'user.html';
    })
    .catch((error)=>{
      alert(error.message)
    })
  })

  document.getElementById('google-btn')?.addEventListener('click' , ()=>{
    signInWithPopup(auth , provider)
     .then(()=>{
      alert('Login Successfully');
      window.location.href = 'user.html';
     })
     .catch((error)=>{
       alert(error.message)
     })
  })

  document.getElementById('logout')?.addEventListener('click' , ()=>{
    signOut(auth)
    .then(()=>{
      alert('LogOut Successfully');
      window.location.href = 'index.html';
    })
    .catch((error)=>{
       alert(error.message)
     })
  })

  document.getElementById('user-btn').addEventListener('click', ()=>{
    window.location.href = 'chat.html';
  })