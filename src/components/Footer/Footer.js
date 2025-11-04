import React from 'react';
import './Footer.css';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Car } from 'lucide-react';
import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <Car className="logo-icon" />
              <h3>Wi & Motors</h3>
            </div>
            <p className="footer-description">
              Votre partenaire de confiance pour tous vos besoins automobiles. 
              Qualité, service et expertise depuis plus de 10 ans.
            </p>
            <div className="social-links">
              <a href="https://facebook.com/wimotors" className="social-link" target="_blank" rel="noopener noreferrer">
                <Facebook className="social-icon" />
              </a>
              <a href="https://instagram.com/wimotors" className="social-link" target="_blank" rel="noopener noreferrer">
                <Instagram className="social-icon" />
              </a>
              <a href="https://linkedin.com/company/wimotors" className="social-link" target="_blank" rel="noopener noreferrer">
                <Linkedin className="social-icon" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h4 className="footer-title">Nos Services</h4>
            <ul className="footer-links">
              <li><a href="/services/vente">Vente de véhicules</a></li>
              <li><a href="/services/reparation">Réparation & Entretien</a></li>
              <li><a href="/services/pieces">Pièces détachées</a></li>
              <li><a href="/services/expertise">Expertise automobile</a></li>
              <li><a href="/services/financement">Financement</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Liens Rapides</h4>
            <ul className="footer-links">
              <li><a href="/about">À propos</a></li>
              <li><a href="/vehicules">Nos véhicules</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-title">Contact</h4>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <div>
                  <p>123 Avenue des Automobiles</p>
                  <p>75001 Paris, France</p>
                </div>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" />
                <a href="tel:+33123456789">+33 1 23 45 67 89</a>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" />
                <a href="mailto:info@wimotors.com">info@wimotors.com</a>
              </div>
            </div>
            
            {/* Business Hours */}
            <div className="business-hours">
              <h5>Horaires d'ouverture</h5>
              <div className="hours-list">
                <p>Lun - Ven: 8h00 - 18h00</p>
                <p>Samedi: 9h00 - 17h00</p>
                <p>Dimanche: Fermé</p>
              </div>
            </div>
          </div>
        </div>


        {/* Bottom Footer */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              © 2025 WiMotors. Tous droits réservés.
            </div>
            <div className="legal-links">
              <Link to="/privacy">Politique de confidentialité</Link>
              <a href="/terms">Conditions d'utilisation</a>
              <a href="/legal">Mentions légales</a>
              <a href="/sitemap">Plan du site</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;