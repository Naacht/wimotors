import React from 'react';
import './Legal.css';

const Legal = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1 className="legal-title">Mentions légales</h1>
        <p className="legal-update">Dernière mise à jour : [JJ/MM/AAAA]</p>

        <section>
          <h2>1. Éditeur du site</h2>
          <p>
            Le site <strong>[nom du site – ex. wimotors.com]</strong> est édité par :
          </p>
          <ul>
            <li><strong>Raison sociale :</strong> [Nom complet de l’entreprise]</li>
            <li><strong>Forme juridique :</strong> [SARL / SAS / Auto-entreprise, etc.]</li>
            <li><strong>Capital social :</strong> [Montant du capital]</li>
            <li><strong>Siège social :</strong> [Adresse complète]</li>
            <li><strong>Numéro SIRET :</strong> [Numéro SIRET]</li>
            <li><strong>Numéro de TVA intracommunautaire :</strong> [Numéro TVA]</li>
            <li><strong>Email :</strong> info@wimotors.com</li>
            <li><strong>Téléphone :</strong> +33 1 23 45 67 89</li>
            <li><strong>Directeur de la publication :</strong> [Nom et prénom du responsable]</li>
          </ul>
        </section>

        <section>
          <h2>2. Hébergeur</h2>
          <ul>
            <li><strong>Nom de l’hébergeur :</strong> [Nom de l’hébergeur – ex. OVH, Hostinger, etc.]</li>
            <li><strong>Adresse :</strong> [Adresse complète de l’hébergeur]</li>
            <li><strong>Téléphone :</strong> [Téléphone de l’hébergeur]</li>
            <li><strong>Site web :</strong> [URL de l’hébergeur]</li>
          </ul>
        </section>

        <section>
          <h2>3. Propriété intellectuelle</h2>
          <p>
            Le contenu du site, incluant textes, images, graphismes, logo, icônes, et éléments sonores, 
            est la propriété exclusive de <strong>[Nom de l’entreprise]</strong> sauf mention contraire.  
            Toute reproduction, distribution, modification ou exploitation, même partielle, est strictement interdite 
            sans autorisation écrite préalable.
          </p>
        </section>

        <section>
          <h2>4. Responsabilité</h2>
          <p>
            <strong>[Nom de l’entreprise]</strong> s’efforce d’assurer l’exactitude des informations publiées sur le site.  
            Toutefois, elle ne saurait être tenue responsable d’éventuelles erreurs, omissions ou interruptions de service.  
            L’utilisateur reconnaît utiliser le site sous sa propre responsabilité.
          </p>
        </section>

        <section>
          <h2>5. Liens hypertextes</h2>
          <p>
            Le site peut contenir des liens vers d’autres sites.  
            <strong>[Nom de l’entreprise]</strong> décline toute responsabilité quant au contenu de ces sites tiers.  
            L’insertion de liens vers le présent site est autorisée sous réserve de ne pas porter atteinte à son image.
          </p>
        </section>

        <section>
          <h2>6. Données personnelles</h2>
          <p>
            Les données collectées via le site sont traitées conformément à notre 
            <a href="/privacy" className="link-highlight"> Politique de confidentialité</a>.
          </p>
        </section>

        <section>
          <h2>7. Droit applicable</h2>
          <p>
            Les présentes mentions légales sont régies par le droit français.  
            En cas de litige, et à défaut de résolution amiable, les tribunaux compétents seront ceux du ressort du siège social de 
            <strong> [Nom de l’entreprise]</strong>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Legal;
