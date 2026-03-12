import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setVisitorType } from "../features/auth/authSlice";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../stayles/home.css"; // تصحيح الخطأ

const Home = () => {

const navigate = useNavigate();
const dispatch = useDispatch();

const handleSelection = (type) => {
dispatch(setVisitorType(type)); // Darouri bach t-sauvegarder l-type f Redux
  
  if (type === 'professionnel') {
    navigate('/ProfessionalVisitForm'); 
  } else {
    navigate('/login');
  }
};

return (
<div className="home-container">

<Navbar />

<header className="home-hero-wrapper">
  <div className="hero-section">
    <h1>Coca-Cola</h1>
    <p>Bienvenue chez vous</p>
  </div>
</header>

<section className="cards-section">

<div className="visitor-card">
<h3>Visiteur Professionnel</h3>

<div className="card-image bg-pro"></div>

<div className="card-info">
<span>💼 Accès aux visites d'affaires</span>
<button
onClick={() => handleSelection("professionnel")}
className="btn-select"
>
Selectionner
</button>
</div>
</div>

<div className="visitor-card active-card">
<h3 className="text-red">Visiteur Stagiaire</h3>

<div className="card-image bg-intern"></div>

<div className="card-info">
<span>🎓 Visite pour les stagiaires</span>
<button
onClick={() => handleSelection("stagiaire")}
className="btn-select"
>
Sélectionner
</button>
</div>
</div>

<div className="visitor-card">
<h3>Autre Visiteur</h3>

<div className="card-image bg-other"></div>

<div className="card-info">
<span>👥 Visite grand public</span>
<button
onClick={() => handleSelection("autre")}
className="btn-select"
>
Selectionner
</button>
</div>
</div>

</section>

<section className="steps-section">

<div className="step">📋 <strong>Remplir</strong> le formulaire</div>

<div className="step-arrow">→</div>

<div className="step">✉️ <strong>Attendre</strong> la confirmation</div>

<div className="step-arrow">→</div>

<div className="step">🏢 <strong>Se présenter</strong> au rendez-vous</div>

</section>

<Footer />

</div>
);
};

export default Home;