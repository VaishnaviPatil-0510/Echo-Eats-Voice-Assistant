import React, { useState, useEffect, useContext } from 'react';
import './CSS/Items.css';
import { GlobalStateContext } from '../context/GlobalStateContext';

// Category → image mapping using the showcase assets (copied to /public)
const CATEGORY_IMAGES = {
  'Pizza':       '/food-pizza.png',
  'Burger':      '/food-burger.png',
  'Main Course': '/food-curry.png',
  'Snacks':      '/food-fries.png',
  'Dessert':     '/food-dessert.png',
};

const ItemsPage = () => {
  const { foodData, updateQuantity } = useContext(GlobalStateContext);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (foodData.length > 0) {
      const unique = ['All', ...new Set(foodData.map((i) => i.Category))];
      setCategories(unique);
    }
  }, [foodData]);

  const filteredItems =
    selectedCategory === 'All'
      ? foodData
      : foodData.filter((i) => i.Category === selectedCategory);

  const handleQty = async (item, delta) => {
    await updateQuantity(item.FoodID, delta);
  };

  // Pick best image: DB image → category stock → placeholder
  const getImg = (item) => {
    if (item.ImageName && !item.ImageName.startsWith('http')) return `/${item.ImageName}`;
    if (item.ImageName) return item.ImageName;
    return CATEGORY_IMAGES[item.Category] || '/food-pizza.png';
  };

  return (
    <section className="menu-section" id="items">
      <div className="menu-inner">
        {/* Header */}
        <div className="menu-header">
          <p className="menu-label">Our Menu</p>
          <h2 className="menu-title">
            Pick your <span className="gradient">cravings</span>
          </h2>
          <p className="menu-subtitle">
            Hand-picked dishes from top chefs, delivered piping hot.
          </p>
        </div>

        {/* Category filter */}
        <div className="categories-nav">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="cards-grid">
          {filteredItems.map((item) => (
            <article key={item.FoodID} className="card">
              {/* Image */}
              <div className="card-image">
                <img
                  src={getImg(item)}
                  alt={item.FoodName}
                  onError={(e) => {
                    e.target.src = CATEGORY_IMAGES[item.Category] || '/food-pizza.png';
                  }}
                />
                <span className="card-category">{item.Category}</span>
              </div>

              {/* Content */}
              <div className="card-content">
                <div className="card-top-row">
                  <h3 className="card-title">{item.FoodName}</h3>
                  <span className="card-price">₹{parseFloat(item.Price).toFixed(0)}</span>
                </div>
                {item.Description && (
                  <p className="card-description">{item.Description}</p>
                )}
              </div>

              {/* Footer – Add / Qty */}
              <div className="card-footer">
                {item.Quantity > 0 ? (
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => handleQty(item, -1)}
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span className="quantity-display">{item.Quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleQty(item, 1)}
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button className="add-btn" onClick={() => handleQty(item, 1)}>
                    Add
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ItemsPage;