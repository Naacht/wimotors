import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../Hero/Hero';
import './Home.css';

// 🖼️ Import direct des images
import carRental from '../../assets/images/car-rental.png';
import checklist from '../../assets/images/checklist.png';
import carDocument from '../../assets/images/car-document.png';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />

      {/* Section Nos Services */}
      <section className="services-section">
        <div className="services-container">
          <h2 className="services-title">Nos services sur mesure</h2>
          <p className="services-subtitle">
            Découvrez notre savoir-faire dans l’achat, la revente et les démarches administratives automobiles.
          </p>

          <div className="services-cards">
            {/* Carte 1 */}
            <div className="service-card">
              <img
                src={carRental}
                alt="Achat de véhicules"
                className="service-image"
              />
              <h3>Achat de véhicules</h3>
              <p>Des offres personnalisées pour tous les modèles, du premium au sportif.</p>
            </div>

            {/* Carte 2 */}
            <div className="service-card">
              <img
                src={checklist}
                alt="Revente rapide"
                className="service-image"
              />
              <h3>Revente rapide</h3>
              <p>Un accompagnement complet pour vendre votre véhicule en toute confiance.</p>
            </div>

            {/* Carte 3 */}
            <div className="service-card">
              <img
                src={carDocument}
                alt="Carte grise"
                className="service-image"
              />
              <h3>Carte grise</h3>
              <p>Un service administratif simplifié et rapide, sans tracas.</p>
            </div>
          </div>

          <Link to="/services" className="services-main-button">
            Tous nos services
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
