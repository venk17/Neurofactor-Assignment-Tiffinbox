import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="about" className="experience">
      <div className="container">
        <div className="experience-content">
          <div className="experience-text fade-in">
            <h2>Experience</h2>
            <h3>Authentic <span className="highlight">South Indian</span> Culinary Heritage</h3>
            <p>
              Discover the rich tapestry of South Indian flavors with our carefully curated menu. 
              Each dish is prepared using time-honored recipes and the finest ingredients, 
              bringing you an authentic taste of traditional South Indian cuisine.
            </p>
            <ul className="experience-features">
              <li>🌿 Fresh, locally sourced ingredients</li>
              <li>👨‍🍳 Traditional cooking methods</li>
              <li>🔥 Authentic spice blends</li>
              <li>💫 Family recipes passed down generations</li>
            </ul>
            <a href="#menu" className="btn btn-primary">Explore Menu</a>
          </div>
          
          <div className="experience-visual fade-in-delay">
            <div className="visual-card">
              <img 
                src="https://images.pexels.com/photos/6605214/pexels-photo-6605214.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Traditional cooking process"
              />
              <div className="card-overlay">
                <div className="card-content">
                  <h4>Traditional Methods</h4>
                  <p>Preserving authentic flavors through time-tested techniques</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;