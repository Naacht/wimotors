import React, { useEffect, useState } from 'react';
import VehicleModal from '../VehicleModal/VehicleModal';
import './AllVehicles.css';

const AllVehicles = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch('http://localhost:1337/api/voitures?populate=*')
      .then(res => res.json())
      .then(data => {
        console.log('✅ Données reçues:', data);
        // Debug spécifique pour les images
        if (data.data && data.data.length > 0) {
          data.data.forEach((car, index) => {
            console.log(`🚗 Voiture ${index + 1}:`, car);
            console.log(`📸 Tous les attributs:`, car.attributes || car);
            console.log(`🔍 Clés disponibles dans attributes:`, Object.keys(car.attributes || car));
            
            // Tester différents noms de champs d'image
            const possibleImageFields = ['image', 'photo', 'picture', 'img', 'thumbnail'];
            const dataToCheck = car.attributes || car;
            possibleImageFields.forEach(field => {
              if (dataToCheck[field]) {
                console.log(`🖼️ Trouvé champ image "${field}":`, dataToCheck[field]);
              }
            });
            
            if (dataToCheck.image) {
              console.log(`🔍 Type d'image:`, typeof dataToCheck.image);
              console.log(`🔍 Clés disponibles:`, Object.keys(dataToCheck.image));
              if (dataToCheck.image.data) {
                console.log(`🔍 Image.data:`, dataToCheck.image.data);
                if (dataToCheck.image.data.attributes) {
                  console.log(`🔍 Image.data.attributes:`, dataToCheck.image.data.attributes);
                }
              }
            }
          });
        }
        setCars(data.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('❌ Erreur lors du chargement des voitures :', err);
        setCars([]);
        setLoading(false);
      });
  }, []);

  const getImageUrl = (imageData) => {
    // Vérifier si l'image est un tableau (relation multiple dans Strapi)
    if (Array.isArray(imageData) && imageData.length > 0) {
      const firstImage = imageData[0];
      console.log('🖼️ Image trouvée dans tableau:', firstImage);
      
      // Structure Strapi classique avec data.attributes
      if (firstImage?.data?.attributes?.url) {
        const url = `http://localhost:1337${firstImage.data.attributes.url}`;
        console.log('🖼️ URL générée (tableau + data.attributes):', url);
        return url;
      }
      
      // Structure directe
      if (firstImage?.url) {
        const url = `http://localhost:1337${firstImage.url}`;
        console.log('🖼️ URL générée (tableau + url direct):', url);
        return url;
      }
    }
    
    // Vérification structure objet simple (au cas où)
    if (imageData?.data?.attributes?.url) {
      const url = `http://localhost:1337${imageData.data.attributes.url}`;
      console.log('🖼️ URL générée (objet simple):', url);
      return url;
    }
    
    // Si pas d'image, utiliser une image par défaut depuis une URL externe
    console.log('⚠️ Pas d\'image trouvée, utilisation de l\'image par défaut');
    return 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=400';
  };

  const openVehicleModal = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
    // Empêcher le scroll du body quand la modal est ouverte
    document.body.style.overflow = 'hidden';
  };

  const closeVehicleModal = () => {
    setSelectedVehicle(null);
    setIsModalOpen(false);
    // Rétablir le scroll du body
    document.body.style.overflow = 'unset';
  };

  const handleImageError = (e, carModel) => {
    console.error(`❌ Erreur de chargement d'image pour ${carModel}:`, e.target.src);
    // Remplacer par une image par défaut en cas d'erreur
    e.target.src = 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=400';
  };

  if (loading) {
    return (
      <section className="all-vehicles-section">
        <h2 className="section-title">Tous nos véhicules</h2>
        <p>Chargement des véhicules...</p>
      </section>
    );
  }

  return (
    <section className="all-vehicles-section">
      <h2 className="section-title">Tous nos véhicules</h2>
      <div className="vehicle-grid">
        {cars.length > 0 ? (
          cars.map((car) => {
            const attributes = car.attributes || car;

            const model = attributes.model || 'Modèle inconnu';
            const description = attributes.description || '';
            const year = attributes.year || 'Année non précisée';
            const transmission = attributes.transmission || 'Transmission inconnue';
            const mileage = attributes.mileage ? `${attributes.mileage.toLocaleString()} km` : 'Kilométrage inconnu';
            const price = attributes.price ? `${attributes.price.toLocaleString()} €` : 'Prix non précisé';

            const imageUrl = getImageUrl(attributes.image);

            return (
              <div 
                key={car.id} 
                className="vehicle-card"
                onClick={() => openVehicleModal(car)}
              >
                <img 
                  src={imageUrl} 
                  alt={model} 
                  className="vehicle-image"
                  onError={(e) => handleImageError(e, model)}
                  onLoad={() => console.log(`✅ Image chargée avec succès pour ${model}`)}
                />
                <h3 className="vehicle-model">{model}</h3>
                <ul className="vehicle-specs">
                  <li>📅 {year}</li>
                  <li>⚙️ {transmission}</li>
                  <li>🧭 {mileage}</li>
                  <li>💶 {price}</li>
                </ul>
                <div className="vehicle-card-overlay">
                  <span className="view-details">Voir les détails</span>
                </div>
              </div>
            );
          })
        ) : (
          <p>Aucun véhicule disponible pour le moment.</p>
        )}
      </div>
      
      <VehicleModal 
        vehicle={selectedVehicle}
        isOpen={isModalOpen}
        onClose={closeVehicleModal}
      />
    </section>
  );
};

export default AllVehicles;