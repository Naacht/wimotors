import React, { useEffect, useState } from 'react';
import './VehicleGrid.css';
import VehicleModal from '../VehicleModal/VehicleModal';

const VehicleGrid = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:1337/api/voitures?populate=image')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (data.data && Array.isArray(data.data)) setCars(data.data);
        else if (Array.isArray(data)) setCars(data);
        else setCars([]);
        setLoading(false);
      })
      .catch(err => {
        console.error('❌ Erreur fetch voitures:', err.message);
        setCars([]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="vehicle-section">
        <h2 className="section-title">Nos véhicules du moment</h2>
        <p className="vehicle-loading">Chargement des véhicules...</p>
      </section>
    );
  }

  return (
    <section className="vehicle-section">
      <h2 className="section-title">Nos véhicules du moment</h2>

      <div className="vehicle-grid">
        {cars && cars.length > 0 ? (
          cars
            .slice(-3)
            .reverse()
            .map((car) => {
              const id = car.id || car.documentId;
              const attributes = car.attributes || car;
              const imageUrl =
                attributes.image?.data?.attributes?.url ||
                attributes.image?.[0]?.url;

              return (
                <div
                  key={id}
                  className="vehicle-card"
                  onClick={() => setSelectedVehicle(car)} // ✅ ouvrir la modale
                >
                  <div className="vehicle-image-container">
                    {imageUrl && (
                      <img
                        src={`http://localhost:1337${imageUrl}`}
                        alt={attributes.model || 'Véhicule'}
                        className="vehicle-image"
                      />
                    )}
                    {attributes.price && (
                      <div className="vehicle-price">
                        {attributes.price.toLocaleString()} €
                      </div>
                    )}
                  </div>

                  <h3 className="vehicle-model">
                    {attributes.model || 'Modèle non spécifié'}
                  </h3>
                  <ul className="vehicle-specs">
                    <li>📅 {attributes.year || 'Année N/A'}</li>
                    <li>⚙️ {attributes.transmission || 'Transmission N/A'}</li>
                    <li>
                      🧭{' '}
                      {attributes.mileage
                        ? `${attributes.mileage.toLocaleString()} km`
                        : 'Kilométrage N/A'}
                    </li>
                  </ul>
                </div>
              );
            })
        ) : (
          <div className="no-vehicle">
            <p>🚗 Aucun véhicule disponible pour le moment.</p>
            <p className="no-vehicle-subtext">
              Vérifiez que Strapi est démarré et que des véhicules sont créés.
            </p>
          </div>
        )}
      </div>

      <div className="vehicle-button-container">
        <a href="/voiture" className="vehicle-button">
          Tous nos véhicules
        </a>
      </div>

      {/* ✅ Modale véhicule */}
      {selectedVehicle && (
        <VehicleModal
          vehicle={selectedVehicle}
          isOpen={true}
          onClose={() => setSelectedVehicle(null)}
        />
      )}
    </section>
  );
};

export default VehicleGrid;
