import React from 'react';
import Slider from 'react-slick';
import './Carrousel.css';

import bugatti1 from '../../assets/images/bugatti1.jpg';
import bugatti2 from '../../assets/images/bugatti2.jpg';
import bugatti3 from '../../assets/images/bugatti3.jpg';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carrousel() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  return (
    <div className="carrousel-container">
      <div className="carrousel">
        <Slider {...settings}>
          <div className="slide">
            <img src={bugatti1} alt="Bugatti 1" />
          </div>
          <div className="slide">
            <img src={bugatti2} alt="Bugatti 2" />
          </div>
          <div className="slide">
            <img src={bugatti3} alt="Bugatti 3" />
          </div>
        </Slider>
      </div>
      
    </div>
  );
}

// Flèches personnalisées
function CustomPrevArrow(props) {
  const { onClick } = props;
  return (
    <button className="custom-arrow custom-prev" onClick={onClick}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

function CustomNextArrow(props) {
  const { onClick } = props;
  return (
    <button className="custom-arrow custom-next" onClick={onClick}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

export default Carrousel;