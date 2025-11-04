import React from 'react';
import './Terms.css';

const Terms = () => {
  return (
    <div className="terms-page">
      <div className="terms-container">
        <h1 className="terms-title">Conditions d’utilisation</h1>
        <p className="terms-update">Dernière mise à jour : [JJ/MM/AAAA]</p>

        <section>
          <h2>1. Objet</h2>
          <p>
            Les présentes conditions d’utilisation ont pour objet de définir les modalités et conditions 
            d’accès et d’utilisation du site <strong>[nom du site – ex. wimotors.com]</strong> 
            (ci-après « le Site ») édité par <strong>[Nom de l’entreprise]</strong>.
          </p>
        </section>

        <section>
          <h2>2. Acceptation</h2>
          <p>
            En accédant ou en utilisant le Site, l’utilisateur reconnaît avoir lu, compris et accepté 
            les présentes conditions d’utilisation. Si vous n’acceptez pas ces conditions, 
            vous devez vous abstenir d’utiliser le Site.
          </p>
        </section>

        <section>
          <h2>3. Accès au site</h2>
          <p>
            Le Site est accessible gratuitement à tout utilisateur disposant d’un accès à Internet.  
            Tous les frais relatifs à l’accès (matériel, logiciels, connexion, etc.) sont à la charge de l’utilisateur.  
            <strong>[Nom de l’entreprise]</strong> s’efforce d’assurer un accès permanent au Site, 
            mais ne peut être tenue responsable des interruptions, pannes ou maintenances nécessaires.
          </p>
        </section>

        <section>
          <h2>4. Contenu du site</h2>
          <p>
            Les informations diffusées sur le Site le sont à titre indicatif et peuvent être modifiées 
            à tout moment sans préavis.  
            <strong>[Nom de l’entreprise]</strong> met tout en œuvre pour fournir des informations fiables, 
            mais ne garantit pas l’exactitude, la complétude ou l’actualité des contenus.
          </p>
        </section>

        <section>
          <h2>5. Propriété intellectuelle</h2>
          <p>
            L’ensemble des éléments du Site (textes, images, logos, graphismes, vidéos, icônes, structure, etc.) 
            est la propriété exclusive de <strong>[Nom de l’entreprise]</strong> ou fait l’objet d’une autorisation d’utilisation.  
            Toute reproduction, représentation, diffusion ou exploitation sans autorisation préalable écrite 
            est strictement interdite.
          </p>
        </section>

        <section>
          <h2>6. Comportement de l’utilisateur</h2>
          <p>
            L’utilisateur s’engage à ne pas :  
            - utiliser le Site à des fins illégales ou contraires aux présentes conditions,  
            - perturber ou tenter de perturber le fonctionnement du Site,  
            - collecter ou exploiter des données sans autorisation.
          </p>
        </section>

        <section>
          <h2>7. Responsabilité</h2>
          <p>
            <strong>[Nom de l’entreprise]</strong> ne saurait être tenue responsable en cas de dommages directs ou indirects 
            résultant de l’utilisation ou de l’impossibilité d’utiliser le Site.  
            L’utilisateur est seul responsable de l’utilisation des informations contenues sur le Site.
          </p>
        </section>

        <section>
          <h2>8. Liens externes</h2>
          <p>
            Le Site peut contenir des liens vers des sites tiers.  
            <strong>[Nom de l’entreprise]</strong> décline toute responsabilité quant au contenu, 
            à la politique de confidentialité ou aux pratiques de ces sites externes.
          </p>
        </section>

        <section>
          <h2>9. Protection des données</h2>
          <p>
            Les données collectées via le Site sont traitées conformément à notre 
            <a href="/privacy" className="link-highlight"> Politique de confidentialité</a>.
          </p>
        </section>

        <section>
          <h2>10. Droit applicable</h2>
          <p>
            Les présentes conditions sont régies par le droit français.  
            En cas de litige, les tribunaux compétents seront ceux du ressort du siège social de 
            <strong>[Nom de l’entreprise]</strong>, sauf disposition légale contraire.
          </p>
        </section>

        <section>
          <h2>11. Contact</h2>
          <p>
            Pour toute question relative à ces conditions d’utilisation :  
            📧 <strong>info@wimotors.com</strong>  
            📞 <strong>+33 1 23 45 67 89</strong>
          </p>
        </section>
      </div>
    </div>
  );
};

export default Terms;
