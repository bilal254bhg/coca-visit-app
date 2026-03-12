import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Swal from 'sweetalert2';
import "../stayles/login.css"
import 'bootstrap-icons/font/bootstrap-icons.css';

const Login = () => {
    const visitorType = useSelector((state) => state.auth.visitorType);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = (e) => {
    e.preventDefault();

    // 1. Njibo l'email w l'mot de passe li kteb l'utilisateur f l'formulaire
    const email = e.target[0].value;
    const password = e.target[1].value;

    // 2. Ndiro charte (Condition): nferdo mathalan anaho khasso ykteb 'coca2024'
    if (password !== 'coca2024') {
      
      // ====== ALERT DYAL L'ERREUR ======
      Swal.fire({
        title: 'Erreur !',
        text: 'Email ou mot de passe incorrect.',
        icon: 'error', // Hadi hiya li katjib dik l'علامة ❌ b l'7mer
        confirmButtonText: 'Réessayer',
        confirmButtonColor: '#E60000',
      });

    } else {
      
      // ====== ALERT DYAL NAJA7 (Success) ======
      dispatch(login());
      Swal.fire({
        title: 'Connexion réussie !',
        text: `Bienvenue dans votre espace ${visitorType || ''}`,
        icon: 'success', // Hadi katjib l'علامة ✔️ b l'khder
        confirmButtonText: 'Continuer',
        confirmButtonColor: '#E60000',
      }).then(() => {
        navigate('/'); // Kandiw l'utilisateur l page d'accueil
      });
      
    }
  };
  return (
    <div className="home-container">
      {/* Header sghir l page login */}
      <header className="coca-header auth-header">
        <Navbar />
      </header>

      <div className="auth-wrapper">
        <div className="auth-card">
          <h2 className="text-red">Connexion</h2>
          {visitorType && <p className="subtitle">Espace {visitorType}</p>}
          
          <form onSubmit={handleLogin} className="auth-form">
            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="votre@email.com" required />
            </div>
            <div className="input-group">
              <label>Mot de passe</label>
              <input type="password" placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn-select full-width">Se connecter</button>
          </form>
          <p className="register-link">Pas encore de compte ? <Link to="/register">Inscrivez-vous ici</Link></p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;