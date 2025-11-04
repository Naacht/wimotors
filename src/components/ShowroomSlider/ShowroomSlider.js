import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './ShowroomSlider.css';

const cars = [
  {
    name: "McLaren 720S",
    image: "https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    description: "Supercar britannique d'exception"
  },
  {
    name: "Lamborghini Huracán",
    image: "https://images.pexels.com/photos/3849554/pexels-photo-3849554.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    description: "Puissance et élégance italienne"
  },
  {
    name: "Ferrari 488 GTB",
    image: "https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    description: "L'art de la performance"
  },
  {
    name: "Porsche 911 GT3",
    image: "https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    description: "Précision allemande légendaire"
  }
];

const ShowroomSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % cars.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % cars.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + cars.length) % cars.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <div className="relative w-full bg-black">
      {/* IMAGE - Hauteur adaptée */}
      <div className="relative w-full h-[250px] md:h-[500px] overflow-hidden">
        <img
          src={cars[currentSlide].image}
          alt={cars[currentSlide].name}
          className="w-full h-full object-cover transition-all duration-700 ease-in-out"
        />

        {/* Flèches navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full"
        >
          <ChevronRight />
        </button>
      </div>

      {/* TEXTE + TITRE */}
      <div className="text-center px-4 py-6">
        <h2 className="text-xl md:text-3xl font-bold text-white">{cars[currentSlide].name}</h2>
        <p className="text-sm md:text-base text-gray-300 mt-2">{cars[currentSlide].description}</p>
      </div>

      {/* INDICATEURS */}
      <div className="flex justify-center space-x-2 pb-4">
        {cars.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white' : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ShowroomSlider;
