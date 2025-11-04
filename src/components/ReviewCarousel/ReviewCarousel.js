import React, { useState } from "react";
import "./ReviewCarousel.css";

const ReviewCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCards = 2;
  const CARD_WIDTH = 370; // largeur réelle d’une carte + espace entre elles (340 + 30px gap)

  const reviews = [
    {
      id: 1,
      name: "Bouzzak",
      date: "Avril 2025",
      text: "Vendeur très professionnel et sympathique, je suis très content de mon achat. Véhicule livré propre et en parfait état, je recommande fortement !",
      rating: 5,
    },
    {
      id: 2,
      name: "Am CO",
      date: "Avril 2025",
      text: "Super contente de mon achat ! Le véhicule était exactement comme décrit, pas de mauvaise surprise. Gérant à l'écoute et service impeccable.",
      rating: 5,
    },
    {
      id: 3,
      name: "Mathieu Seguier",
      date: "Octobre 2023",
      text: "Merci pour l'accueil chaleureux et le professionnalisme. Nous sommes très satisfaits du véhicule et du suivi. À recommander sans hésiter.",
      rating: 5,
    },
    {
      id: 4,
      name: "Marc-Henri Spiess",
      date: "Octobre 2023",
      text: "Équipe sérieuse et compétente. Détails techniques gérés avant la livraison. Très satisfait du service W&I Motors.",
      rating: 5,
    },
    {
      id: 5,
      name: "Lucie Bernard",
      date: "Janvier 2025",
      text: "Très satisfaite du service, équipe réactive et à l’écoute. Le véhicule correspond parfaitement à la description.",
      rating: 5,
    },
    {
      id: 6,
      name: "Pierre M.",
      date: "Mars 2025",
      text: "Achat rapide et simple. Véhicule impeccable, service client au top. Je recommande sans hésiter !",
      rating: 5,
    },
  ];

  const maxIndex = Math.max(0, reviews.length - visibleCards);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const renderStars = (rating) =>
    Array.from({ length: rating }, (_, i) => (
      <span key={i} className="star">★</span>
    ));

  return (
    <section className="reviews-section-dark">
      <div className="reviews-container-dark">
        <h2 className="reviews-title-dark">Ce que disent nos clients</h2>
        <p className="reviews-subtitle-dark">Basé sur des avis certifiés Google</p>

        <div className="reviews-carousel-dark">
          <button className="carousel-btn-dark prev" onClick={prevSlide}>‹</button>

          <div className="reviews-track-dark">
            <div
              className="reviews-slider-dark"
              style={{
                transform: `translateX(-${currentIndex * CARD_WIDTH}px)`,
                width: `${reviews.length * CARD_WIDTH}px`,
              }}
            >
              {reviews.map((review) => (
                <div key={review.id} className="review-card-dark">
                  <div className="review-stars-dark">
                    {renderStars(review.rating)}
                  </div>
                  <p className="review-text-dark">“{review.text}”</p>
                  <div className="review-author-dark">
                    <strong>{review.name}</strong>
                    <span>{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-btn-dark next" onClick={nextSlide}>›</button>
        </div>

        <a
          href="https://www.google.com/search?q=W%26I+Motors"
          target="_blank"
          rel="noreferrer"
          className="google-link-dark"
        >
          Voir plus d’avis sur Google
        </a>
      </div>
    </section>
  );
};

export default ReviewCarousel;
