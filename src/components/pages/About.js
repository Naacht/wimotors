import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about" id="about">
        <div className="about-container">
          <h2 className="about-title">À propos de W&I Motors</h2>
          <p className="about-subtitle">
            L’automobile haut de gamme, repensée avec transparence et passion.
          </p>

          <div className="about-content">
            {/* Partie gauche : texte */}
            <div className="about-text">
              <p>
                <strong>W&I MOTORS</strong> est une société française (SASU) fondée par un ancien
                informaticien passionné d’automobile. Nous proposons des véhicules récents,
                soigneusement sélectionnés et contrôlés, avec un historique limpide
                (<em>Histovec, CarVertical</em>, etc.) et un carnet d’entretien complet.
              </p>

              <p>
                Notre priorité absolue est la <strong>satisfaction de nos clients</strong> :
                chaque vente se fait dans un cadre clair, transparent et sécurisé.
                En choisissant <strong>W&I MOTORS</strong>, vous bénéficiez d’un service fiable,
                professionnel et passionné loin des pratiques douteuses que l’on peut parfois
                rencontrer dans ce secteur.
              </p>

              <p className="about-highlight">
               <strong>Notre mission :</strong> redéfinir l’expérience de l’achat automobile
                haut de gamme en alliant confiance, expertise et élégance.
              </p>
            </div>

            {/* Partie droite : photo du fondateur */}
            <div className="about-photo">
              <img
                src="/assets/images/proprietaire.jpg" // 📸 chemin à remplacer par ta vraie image
                alt="Fondateur de W&I Motors"
              />
              <div className="owner-info">
                <h3>Mohamed BEKKOUCH — Fondateur de W&I Motors</h3>
                <p>“Allier passion, fiabilité et élégance pour chaque client.”</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
