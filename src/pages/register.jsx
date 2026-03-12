import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Darouri tkon m-installyha!
import "../stayles/registre.css";
import 'bootstrap-icons/font/bootstrap-icons.css';

const Register = () => {
  const navigate = useNavigate();
  
  // Hadu huma li kyt7kmo f l'3in
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());

    // RegEx dyal l'email w l'password (8 characters + Majuscule)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[A-Z]).{8,}$/;

    if (!emailRegex.test(userData.email)) {
      Swal.fire({ title: 'Erreur de Format', text: "L'email est invalide.", icon: 'error', confirmButtonColor: '#E60000' });
    } else if (!passwordRegex.test(userData.password)) {
      Swal.fire({ title: 'Erreur de Sécurité', text: 'Le mot de passe doit contenir 8 caractères et une Majuscule.', icon: 'warning', confirmButtonColor: '#E60000' });
    } else if (userData.password !== userData.confirmPassword) {
      Swal.fire({ title: 'Erreur de Saisie', text: 'Les mots de passe ne correspondent pas.', icon: 'error', confirmButtonColor: '#E60000' });
    } else {
      Swal.fire({ title: 'Succès !', text: 'Compte créé avec succès.', icon: 'success', confirmButtonColor: '#E60000' }).then(() => navigate('/login'));
    }
  };

  return (
    <div className="home-container">
      <Navbar />
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2 className="text-red">Inscription</h2>
          
          <form onSubmit={handleRegister} className="auth-form">
            
            {/* 1. INPUT EMAIL */}
            <div className="input-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="votre@email.com" required />
            </div>

            {/* 2. INPUT PASSWORD (M9ADD M3A L'3IN) */}
            <div className="input-group">
              <label>Mot de passe</label>
              <div style={{ position: 'relative' }}> 
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password" 
                  placeholder="••••••••" 
                  style={{ width: '100%', paddingRight: '40px' }} // Khalli blassa l'3in
                  required 
                />
                <span 
                  onClick={() => setShowPassword(!showPassword)} 
                  style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#666', display: 'flex' }}
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </span>
              </div>
            </div>

            {/* 3. INPUT CONFIRMATION (M9ADD M3A L'3IN) */}
            <div className="input-group">
              <label>Confirmez le mot de passe</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  name="confirmPassword" 
                  placeholder="••••••••" 
                  style={{ width: '100%', paddingRight: '40px' }}
                  required 
                />
                <span 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                  style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#666', display: 'flex' }}
                >
                  {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </span>
              </div>
            </div>

            <button type="submit" className="btn-select full-width">Créer mon compte</button>
          </form>

          <p className="register-link">Déjà un compte ? <Link to="/login">Connectez-vous</Link></p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Register;