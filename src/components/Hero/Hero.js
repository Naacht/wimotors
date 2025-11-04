import React from 'react';
import './Hero.css';
import Carrousel from '../Carrousel/Carrousel';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="hero">
      {/* Fond noir */}
      <div className="hero-background"></div>

      {/* Contenu principal */}
      <div className="hero-container">
        {/* Section gauche - Carrousel */}
        <div className="hero-left">
          <Carrousel />
        </div>

        {/* Section droite - Contenu */}
        <div className="hero-right">
          <div className="hero-content">
            <h1 className="hero-title">W&I Motors</h1>

            {/* Sous-titre */}
            <h2 className="hero-subtitle">
              Spécialiste de la vente automobile haut de gamme
            </h2>

            <p className="hero-description">
              Achat, Revente, Carte Grise, nous proposons énormément de services !
            </p>

            <div className="hero-buttons">
              {/* Boutons inversés */}
              <Link to="/services" className="btn btn-secondary">
                SERVICES
              </Link>
              <Link to="/contact" className="btn btn-primary">
                CONTACTEZ-NOUS
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Élément décoratif discret */}
      <div className="hero-decoration"></div>
    </section>
  );
}

export default Hero;
