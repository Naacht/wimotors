import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Layout & composants globaux
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

// Pages
import Home from './components/pages/Home';
import About from './components/pages/About';
import AllVehiclesPage from './components/pages/AllVehicles';
import Services from './components/pages/Services';
import VehicleGrid from './components/VehicleGrid/VehicleGrid';
import Contact from './components/pages/Contact';
import ReviewCarousel from './components/ReviewCarousel/ReviewCarousel';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import Terms from './components/pages/Terms';
import Legal from './components/pages/Legal';
import Sitemap from './components/pages/Sitemap';



function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        
        <Routes>
          <Route path="/" element={
            <>
              <Home />
              <VehicleGrid />
              <ReviewCarousel />
            </>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/voiture" element={<AllVehiclesPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/sitemap" element={<Sitemap />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
