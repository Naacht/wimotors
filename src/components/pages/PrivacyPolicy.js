import React from 'react';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-page">
      <div className="privacy-container">
        <h1 className="privacy-title">Politique de Confidentialité</h1>
        <p className="privacy-update">Dernière mise à jour : [JJ/MM/AAAA]</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            La présente politique de confidentialité décrit la manière dont <strong>[Nom de l’entreprise]</strong> 
            (« nous », « notre », « nos ») collecte, utilise et protège les informations personnelles 
            des utilisateurs du site <strong>[nom du site ou domaine – ex. wimotors.com]</strong>.
            Nous nous engageons à assurer la confidentialité et la sécurité de vos données personnelles 
            conformément au Règlement Général sur la Protection des Données (RGPD).
          </p>
        </section>

        <section>
          <h2>2. Responsable du traitement</h2>
          <ul>
            <li><strong>Société :</strong> [Nom complet de l’entreprise / raison sociale]</li>
            <li><strong>Adresse :</strong> [Adresse du siège social]</li>
            <li><strong>Email :</strong> [Adresse de contact pour la protection des données]</li>
            <li><strong>Téléphone :</strong> [Numéro de téléphone]</li>
          </ul>
        </section>

        <section>
          <h2>3. Données collectées</h2>
          <p>
            Nous collectons uniquement les informations nécessaires à la gestion de nos services et à la relation client, 
            notamment : nom, prénom, coordonnées (email, téléphone, adresse), informations sur le véhicule, 
            historique des demandes et données de navigation (adresse IP, pages consultées, etc.).
          </p>
        </section>

        <section>
          <h2>4. Finalités du traitement</h2>
          <p>
            Vos données sont utilisées pour répondre à vos demandes, gérer les devis, commandes ou rendez-vous, 
            assurer le suivi commercial et améliorer la qualité de nos services. 
            Elles peuvent également servir à vous informer sur nos offres, avec votre consentement.
          </p>
        </section>

        <section>
          <h2>5. Base légale du traitement</h2>
          <p>
            Le traitement de vos données repose sur votre consentement, l’exécution d’un contrat ou nos obligations légales, 
            selon la nature de la relation.
          </p>
        </section>

        <section>
          <h2>6. Conservation des données</h2>
          <p>
            Vos données sont conservées pour la durée nécessaire à la réalisation des finalités décrites, 
            puis archivées ou supprimées conformément à la législation en vigueur.
          </p>
        </section>

        <section>
          <h2>7. Partage des données</h2>
          <p>
            Les données peuvent être partagées avec nos prestataires techniques et partenaires, 
            uniquement dans le cadre de la fourniture de nos services. 
            Aucune donnée n’est vendue à des tiers à des fins commerciales.
          </p>
        </section>

        <section>
          <h2>8. Sécurité des données</h2>
          <p>
            Nous appliquons des mesures de sécurité techniques et organisationnelles afin de protéger vos informations 
            contre tout accès non autorisé, perte ou altération.
          </p>
        </section>

        <section>
          <h2>9. Vos droits</h2>
          <p>
            Conformément au RGPD, vous disposez des droits d’accès, de rectification, de suppression, de portabilité, 
            d’opposition et de limitation du traitement.  
            Pour exercer vos droits :  
            📧 <strong>[Adresse email RGPD]</strong>  
            📮 ou par courrier à <strong>[Adresse postale complète]</strong>.
          </p>
        </section>

        <section>
          <h2>10. Cookies</h2>
          <p>
            Ce site utilise des cookies afin d’améliorer votre expérience et d’analyser le trafic.  
            Vous pouvez gérer vos préférences à tout moment via les paramètres de votre navigateur.
          </p>
        </section>

        <section>
          <h2>11. Modifications de la politique</h2>
          <p>
            Nous pouvons modifier cette politique à tout moment. Les changements seront publiés sur cette page 
            avec la date de mise à jour correspondante.
          </p>
        </section>

        <section>
          <h2>12. Contact</h2>
          <p>
            Pour toute question relative à cette politique de confidentialité, veuillez nous contacter à :  
            📧 <strong>info@wimotors.com</strong>  
            📞 <strong>+33 1 23 45 67 89</strong>
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
