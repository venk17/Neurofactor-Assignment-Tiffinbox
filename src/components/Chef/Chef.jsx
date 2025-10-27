import React from 'react';
import './Chef.css';

const Chef = () => {
  return (
    <section id="chef" className="chef">
      <div className="container">
        <div className="chef-content">
          <div className="chef-image fade-in">
            <div className="image-container">
              <img 
                src="https://images.pexels.com/photos/4253302/pexels-photo-4253302.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Executive Chef"
              />
              <div className="chef-badge">
                <div className="badge-content">
                  <span className="badge-text">Head Chef</span>
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="chef-info fade-in-delay">
            <h2>Meet Our Chef</h2>
            <h3>Arjun <span className="highlight">Krishnan</span></h3>
            <p className="chef-title">Executive Chef & Founder</p>
            
            <p className="chef-description">
              With over 15 years of experience in traditional South Indian cuisine, 
              Chef Arjun brings authentic flavors and innovative techniques to every dish. 
              His passion for preserving culinary traditions while creating modern interpretations 
              has earned him recognition across the culinary world.
            </p>
            
            <div className="chef-achievements">
              <div className="achievement">
                <h4>15+</h4>
                <p>Years of Experience</p>
              </div>
              <div className="achievement">
                <h4>50+</h4>
                <p>Signature Dishes</p>
              </div>
              <div className="achievement">
                <h4>10k+</h4>
                <p>Happy Customers</p>
              </div>
            </div>
            
            <blockquote>
              "Cooking is not just about feeding the body, it's about nourishing the soul 
              with flavors that tell stories of our heritage."
            </blockquote>
            
            <a href="#contact" className="btn btn-primary">Meet the Team</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chef;