import React from 'react';
import { Link } from 'react-router-dom'; // إلا كنتي خدام بـ React Router
import "../stayles/footer.css"; // تأكد من المسار الصحيح لملف CSS
import 'bootstrap-icons/font/bootstrap-icons.css';

const Footer = () => {
  return (
    <footer className="custom-footer mt-auto">
      <div className="container py-5">
        <div className="row align-items-center">
          
          {/* 1. الروابط القانونية - Left Side */}
          <div className="col-md-4 text-center text-md-start mb-4 mb-md-0">
            <div className="footer-links">
              <a href="/mentions" className="footer-link-item">Mentions légales</a>
              <span className="divider">|</span>
              <a href="/contact" className="footer-link-item">Contact</a>
            </div>
          </div>

          {/* 2. اللوغو - Center Side */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img 
              src="https://i.pinimg.com/originals/22/de/f7/22def700cfa8fcc5e7af4fa04fd16be8.png" 
              alt="Coca-Cola Logo" 
              className="footer-mini-logo"
              style={{ cursor: 'pointer' }}
            />
          </div>

          {/* 3. وسائل التواصل الاجتماعي - Right Side */}
          <div className="col-md-4 d-flex justify-content-center justify-content-md-end gap-3">
            <a href="https://facebook.com/Coca-Cola" target="_blank" rel="noopener noreferrer" className="social-circle" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="https://twitter.com/CocaCola" target="_blank" rel="noopener noreferrer" className="social-circle" aria-label="Twitter">
              <i className="bi bi-twitter-x"></i>
            </a>
            <a href="https://instagram.com/cocacola" target="_blank" rel="noopener noreferrer" className="social-circle" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="https://youtube.com/cocacola" target="_blank" rel="noopener noreferrer" className="social-circle" aria-label="YouTube">
              <i className="bi bi-youtube"></i>
            </a>
          </div>
          
        </div>

        {/* خط فاصل رقيق */}
        <hr className="footer-hr" />
        
        {/* حقوق الملكية */}
        <div className="row">
          <div className="col-12 text-center">
            <p className="copyright-text">
              © {new Date().getFullYear()} The Coca-Cola Company. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;