import React from "react";
import "./Services.css";

// Import local images
import garantie from "../../assets/images/checklist.png";
import financement from "../../assets/images/checklist.png";
import reprise from "../../assets/images/checklist.png";
import cartegrise from "../../assets/images/checklist.png";
import assurance from "../../assets/images/checklist.png";
import lavage from "../../assets/images/checklist.png";
import livraison from "../../assets/images/checklist.png";
import sav from "../../assets/images/checklist.png";

const Services = () => {
  const servicesPremium = [
    { title: "Garantie panne mécanique", description: "Protégez votre véhicule contre les imprévus grâce à nos solutions de garantie personnalisées.", image: garantie },
    { title: "Financement automobile", description: "Des solutions flexibles et adaptées à votre budget pour financer votre prochain véhicule.", image: financement },
    { title: "Reprise de véhicule", description: "Nous rachetons votre ancien véhicule dans les meilleures conditions du marché.", image: reprise },
  ];

  const servicesAdmin = [
    { title: "Carte grise", description: "Simplifiez vos démarches d’immatriculation avec notre service rapide et sécurisé.", image: cartegrise },
    { title: "Assurance automobile", description: "Profitez de nos partenaires pour assurer votre véhicule au meilleur tarif.", image: assurance },
  ];

  const servicesEntretien = [
    { title: "Lavage & préparation", description: "Un nettoyage complet pour sublimer votre véhicule avant livraison.", image: lavage },
    { title: "Livraison personnalisée", description: "Livraison à domicile ou sur le lieu de votre choix, partout en France.", image: livraison },
    { title: "Service après-vente", description: "Un accompagnement professionnel et transparent après votre achat.", image: sav },
  ];

  // Reusable render section
  const renderSection = (title, services) => (
    <div className="service-section">
      <h2 className="section-title">{title}</h2>
      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">
              <img src={service.image} alt={service.title} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="services-page">
      <div className="services-container">
        <header className="services-header">
          <h1 className="main-title">Nos Services sur mesure</h1>
          <p className="main-subtitle">
            Découvrez les solutions W&I Motors : un accompagnement complet avant, pendant et après l’achat de votre véhicule.
          </p>
        </header>

        {renderSection("Services Premium", servicesPremium)}
        {renderSection("Services Administratifs", servicesAdmin)}
        {renderSection("Entretien & Livraison", servicesEntretien)}
      </div>
    </section>
  );
};

export default Services;
