import React from 'react';
 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

 
import Header from './components/Header';
import Footer from './components/Footer';
import Products from './components/Products';
import Contact from './components/Contact';
import './App.css';

 
const Home = () => (
  <main className="hero">
    <div className="hero-content">
      <h1>ESTILO URBANO <br /> <span>REDEFINIDO</span></h1>
      <p>Descubre nuestra colección exclusiva de ropa urbana minimalista</p>
      <button className="btn-explore" onClick={() => window.location.href='/products'}>
        EXPLORAR COLECCIÓN
      </button>
    </div>
  </main>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        
        <Routes>
        
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;