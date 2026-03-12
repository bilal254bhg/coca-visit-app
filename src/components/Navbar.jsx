import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css'; // Matnsach t-importi l'CSS
import "../stayles/Navbar.css"

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="coca-navbar">
      <Link to="/" className="coca-logo">
        Coca-Cola
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-item">Accueil</Link>
        <Link to="/demande" className="nav-item">Demande de visite</Link>
        
        {/* Hna l'lien li fih l'khaṭ bhal tsawira */}
        <Link 
          to="/login" 
          className={`nav-item ${location.pathname === '/login' || location.pathname === '/register' ? 'active-link' : ''}`}
        >
          Connexion / Inscription
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;