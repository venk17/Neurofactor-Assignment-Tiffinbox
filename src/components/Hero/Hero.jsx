import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text fade-in">
            <h1>
              Authentic <span className="highlight">South Indian</span><br />
              Cuisine
            </h1>
            <p>
              Experience the rich flavors and traditional recipes passed down through generations. 
              Every dish tells a story of authentic South Indian heritage.
            </p>
            <div className="hero-buttons">
              <a href="#menu" className="btn btn-primary">Order Now</a>
              <a href="#about" className="btn btn-outline">Learn More</a>
            </div>
          </div>
          
          <div className="hero-image fade-in-delay">
            <div className="image-container">
              <img 
                src="https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Delicious South Indian Cuisine"
              />
              <div className="floating-elements">
                <div className="floating-spice spice-1">🌶️</div>
                <div className="floating-spice spice-2">🧄</div>
                <div className="floating-spice spice-3">🧅</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;