import React, { useState } from 'react';
import { X, Calendar, Settings, Navigation, Euro, FileText, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import './VehicleModal.css';

const VehicleModal = ({ vehicle, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen || !vehicle) return null;

  const attributes = vehicle.attributes || vehicle;

  const getMainImageUrl = () => {
    console.log('Vehicle data:', vehicle);
    console.log('Image data:', attributes.image);
    
    let imageUrl = null;
    
    if (attributes.image?.data) {
      if (Array.isArray(attributes.image.data) && attributes.image.data.length > 0) {
        imageUrl = attributes.image.data[0]?.attributes?.url;
      } else if (attributes.image.data?.attributes?.url) {
        imageUrl = attributes.image.data.attributes.url;
      }
    }
    else if (typeof attributes.image === 'string') {
      imageUrl = attributes.image;
    }
    else if (attributes.image?.url) {
      imageUrl = attributes.image.url;
    }
    else if (Array.isArray(attributes.image) && attributes.image.length > 0) {
      imageUrl = attributes.image[0]?.url || attributes.image[0]?.attributes?.url;
    }

    if (imageUrl) {
      if (imageUrl.startsWith('http')) {
        return imageUrl;
      }
      return `http://localhost:1337${imageUrl}`;
    }

    console.warn('No image found, using fallback');
    return 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800';
  };

  const getAllImages = () => {
    let images = [];
    
    // Ajouter l'image principale en premier
    const mainImage = getMainImageUrl();
    images.push({
      url: mainImage,
      alt: attributes.model || 'Véhicule principal'
    });

    // Ajouter les images de la galerie
    if (attributes.image?.data && Array.isArray(attributes.image.data)) {
      const galleryImages = attributes.image.data.slice(1).map(img => ({
        url: img.attributes?.url ? `http://localhost:1337${img.attributes.url}` : null,
        alt: img.attributes?.alternativeText || 'Image véhicule'
      }));
      images = [...images, ...galleryImages.filter(img => img.url)];
    } else if (Array.isArray(attributes.image)) {
      const galleryImages = attributes.image.slice(1).map(img => ({
        url: img.url ? (img.url.startsWith('http') ? img.url : `http://localhost:1337${img.url}`) : null,
        alt: img.alternativeText || 'Image véhicule'
      }));
      images = [...images, ...galleryImages.filter(img => img.url)];
    }
    
    return images;
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleImageError = (e) => {
    console.error('Image failed to load:', e.target.src);
    e.target.src = 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800';
  };

  const nextImage = () => {
    const allImages = getAllImages();
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    const allImages = getAllImages();
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const allImages = getAllImages();
  const currentImage = allImages[currentImageIndex];

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        {/* Header avec carrousel d'images */}
        <div className="modal-header">
          <div className="image-carousel">
            <img
              src={currentImage?.url}
              alt={currentImage?.alt || 'Véhicule'}
              className="modal-image"
              onError={handleImageError}
              onLoad={() => console.log('Image loaded successfully:', currentImage?.url)}
            />
            
            {allImages.length > 1 && (
              <>
                <button className="carousel-btn carousel-prev" onClick={prevImage}>
                  <ChevronLeft size={24} />
                </button>
                <button className="carousel-btn carousel-next" onClick={nextImage}>
                  <ChevronRight size={24} />
                </button>
                
                <div className="image-indicators">
                  {allImages.map((_, index) => (
                    <button
                      key={index}
                      className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                      onClick={() => setCurrentImageIndex(index)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          
          <div className="modal-title-section">
            <h2 className="modal-title">{attributes.model || 'Modèle inconnu'}</h2>
            <p className="modal-price">
              {attributes.price ? `${attributes.price.toLocaleString()} €` : 'Prix sur demande'}
            </p>
          </div>
        </div>

        <div className="modal-body">
          {/* Galerie de miniatures */}
          {allImages.length > 1 && (
            <div className="modal-thumbnails">
              <h3>Galerie ({allImages.length} photos)</h3>
              <div className="thumbnails-grid">
                {allImages.map((img, index) => (
                  <div
                    key={index}
                    className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      onError={handleImageError}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Spécifications - Mise en avant */}
          <div className="modal-specs">
            <h3>Caractéristiques techniques</h3>
            <div className="specs-grid">
              <div className="spec-item highlight">
                <Euro size={20} />
                <span className="spec-label">Prix</span>
                <span className="spec-value price-highlight">
                  {attributes.price ? `${attributes.price.toLocaleString()} €` : 'Sur demande'}
                </span>
              </div>

              <div className="spec-item">
                <Calendar size={18} />
                <span className="spec-label">Année</span>
                <span className="spec-value">{attributes.year || 'Non précisée'}</span>
              </div>

              <div className="spec-item">
                <Navigation size={18} />
                <span className="spec-label">Kilométrage</span>
                <span className="spec-value">
                  {attributes.mileage ? `${attributes.mileage.toLocaleString()} km` : 'Non précisé'}
                </span>
              </div>

              <div className="spec-item">
                <Settings size={18} />
                <span className="spec-label">Transmission</span>
                <span className="spec-value">{attributes.transmission || 'Non précisée'}</span>
              </div>

              {attributes.fuel && (
                <div className="spec-item">
                  <span className="spec-icon">⛽</span>
                  <span className="spec-label">Carburant</span>
                  <span className="spec-value">{attributes.fuel}</span>
                </div>
              )}

              {attributes.color && (
                <div className="spec-item">
                  <span className="spec-icon">🎨</span>
                  <span className="spec-label">Couleur</span>
                  <span className="spec-value">{attributes.color}</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="modal-description">
            <h3><FileText size={20} /> Description</h3>
            <div className="description-content">
              <p>{attributes.description || 'Aucune description disponible.'}</p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-contact">
            <span className="btn-icon">📞</span>
            Contacter le vendeur
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleModal;