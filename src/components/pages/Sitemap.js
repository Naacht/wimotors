import React from 'react';
import './Sitemap.css';

const Sitemap = () => {
  return (
    <div className="sitemap-page">
      <div className="sitemap-container">
        <h1 className="sitemap-title">Plan du site</h1>
        <p className="sitemap-update">Dernière mise à jour : [JJ/MM/AAAA]</p>

        <section>
          <h2>Pages principales</h2>
          <ul className="sitemap-list">
            <li><a href="/">Accueil</a></li>
            <li><a href="/about">À propos</a></li>
            <li><a href="/vehicules">Nos véhicules</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </section>

        <section>
          <h2>Nos services</h2>
          <ul className="sitemap-list">
            <li><a href="/services/vente">Vente de véhicules</a></li>
            <li><a href="/services/reparation">Réparation & Entretien</a></li>
            <li><a href="/services/pieces">Pièces détachées</a></li>
            <li><a href="/services/expertise">Expertise automobile</a></li>
            <li><a href="/services/financement">Financement</a></li>
          </ul>
        </section>

        <section>
          <h2>Informations légales</h2>
          <ul className="sitemap-list">
            <li><a href="/privacy">Politique de confidentialité</a></li>
            <li><a href="/terms">Conditions d’utilisation</a></li>
            <li><a href="/legal">Mentions légales</a></li>
            <li><a href="/sitemap">Plan du site</a></li>
          </ul>
        </section>

        <section>
          <h2>Autres liens</h2>
          <ul className="sitemap-list">
            <li><a href="https://facebook.com/wimotors" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="https://instagram.com/wimotors" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://linkedin.com/company/wimotors" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </section>

        <section>
          <h2>Contact rapide</h2>
          <p>
            📞 <strong>+33 1 23 45 67 89</strong><br />
            ✉️ <a href="mailto:info@wimotors.com" className="link-highlight">info@wimotors.com</a><br />
            📍 123 Avenue des Automobiles, 75001 Paris, France
          </p>
        </section>
      </div>
    </div>
  );
};

export default Sitemap;
