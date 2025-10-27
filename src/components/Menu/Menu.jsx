import React from 'react';
import './Menu.css';

const Menu = () => {
  const menuItems = [
    {
      id: 1,
      name: "Masala Dosa",
      description: "Crispy rice crepe filled with spiced potatoes",
      price: "$12",
      image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Breakfast"
    },
    {
      id: 2,
      name: "Idli Sambar",
      description: "Steamed rice cakes with lentil curry",
      price: "$10",
      image: "https://images.pexels.com/photos/6605301/pexels-photo-6605301.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Breakfast"
    },
    {
      id: 3,
      name: "Biryani Delight",
      description: "Fragrant basmati rice with tender meat",
      price: "$18",
      image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Main Course"
    },
    {
      id: 4,
      name: "Chettinad Curry",
      description: "Spicy traditional curry with aromatic spices",
      price: "$15",
      image: "https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Main Course"
    },
    {
      id: 5,
      name: "Filter Coffee",
      description: "Traditional South Indian coffee",
      price: "$6",
      image: "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Beverages"
    },
    {
      id: 6,
      name: "Payasam",
      description: "Sweet rice pudding with nuts",
      price: "$8",
      image: "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Desserts"
    }
  ];

  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Our Menu</h2>
          <h3>Discover Our Most <span className="highlight">Popular Dishes</span></h3>
          <p>Each dish is carefully crafted with authentic spices and traditional cooking methods</p>
        </div>
        
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div key={item.id} className={`menu-item scale-on-hover fade-in-delay-${index % 3}`}>
              <div className="menu-item-image">
                <img src={item.image} alt={item.name} />
                <div className="item-overlay">
                  <div className="category-tag">{item.category}</div>
                </div>
              </div>
              <div className="menu-item-content">
                <div className="item-header">
                  <h4>{item.name}</h4>
                  <span className="price">{item.price}</span>
                </div>
                <p>{item.description}</p>
                <button className="order-btn">Order Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;