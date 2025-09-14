import React from 'react';
import './assets/css/style.css';
import Header from './components/header/Header.js';
import Nav from './components/navigation/Nav.js';
import Main from './components/dashboard/Dashboard.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
//import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js'; 

function App() {
  return (
    <div>
      <Header />
      <div class="main-container">
        <Nav />
        <Main />
      </div>
    </div>
  );
}

export default App;