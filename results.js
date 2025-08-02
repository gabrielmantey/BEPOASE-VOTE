// results.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Firebase config (same as your existing)
const firebaseConfig = {
  apiKey: "AIzaSyASiebd3Qi0Gy4N3FOKRerQ2neExpYk1KM",
  authDomain: "bepoasevoting.firebaseapp.com",
  projectId: "bepoasevoting",
  storageBucket: "bepoasevoting.firebasestorage.app",
  messagingSenderId: "545965595989",
  appId: "1:545965595989:web:cb8bd9ccf77458b3e023dc"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Redirect if not logged in
onAuthStateChanged(auth, user => {
  if (!user) {
    window.location.href = 'login.html'; // Redirect to login
  } else {
    loadResults(); // Only load data if logged in
  }
});

// Function to load and display results (example)
async function loadResults() {
  const votesRef = collection(db, 'votes'); // Update this path to your votes collection
  const snapshot = await getDocs(votesRef);

  const results = {}; // Tally votes by candidate

  snapshot.forEach(doc => {
    const data = doc.data();
    const name = data.candidateName || 'Unknown';
    if (!results[name]) results[name] = 0;
    results[name]++;
  });

  renderChart(results);
}

// Render chart using Chart.js
function renderChart(results) {
  const ctx = document.getElementById('barChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(results),
      datasets: [{
        label: 'Total Votes',
        data: Object.values(results),
        backgroundColor: '#1976d2'
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0
          }
        }
      }
    }
  });
}