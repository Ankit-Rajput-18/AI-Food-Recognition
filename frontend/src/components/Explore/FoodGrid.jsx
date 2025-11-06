import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaSearch, FaTimes, FaFire, FaClock, FaUtensils } from 'react-icons/fa';
import './FoodGrid.css';

const FoodGrid = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);

  const allDishes = [
    {
      id: 1,
      name: 'Butter Paneer',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500',
      category: 'Indian',
      rating: 4.8,
      prepTime: '30 mins',
      calories: 320,
      description: 'A rich and creamy North Indian curry made with soft paneer cubes in aromatic tomato-based gravy.',
      nutrition: {
        protein: '15g',
        carbs: '12g',
        fat: '24g',
        fiber: '3g'
      },
      benefits: [
        'High in protein for muscle building',
        'Rich in calcium for bone health',
        'Contains vitamin A and D'
      ],
      whenToEat: 'Best for lunch or dinner. Pairs perfectly with naan or rice.',
      whyEat: 'Provides good protein for vegetarians and is rich in essential nutrients.'
    },
    {
      id: 2,
      name: 'Pizza Margherita',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
      category: 'Italian',
      rating: 4.7,
      prepTime: '45 mins',
      calories: 266,
      description: 'Classic Italian pizza with fresh mozzarella, tomato sauce, and basil leaves.',
      nutrition: {
        protein: '11g',
        carbs: '33g',
        fat: '10g',
        fiber: '2g'
      },
      benefits: [
        'Good source of calcium from cheese',
        'Tomatoes provide lycopene',
        'Basil has anti-inflammatory properties'
      ],
      whenToEat: 'Perfect for lunch, dinner, or party occasions.',
      whyEat: 'Balanced meal with carbs, protein, and healthy fats.'
    },
    {
      id: 3,
      name: 'Chicken Biryani',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      category: 'Indian',
      rating: 4.9,
      prepTime: '60 mins',
      calories: 450,
      description: 'Aromatic basmati rice cooked with tender chicken, spices, and herbs.',
      nutrition: {
        protein: '25g',
        carbs: '52g',
        fat: '15g',
        fiber: '4g'
      },
      benefits: [
        'High protein from chicken',
        'Complex carbs for energy',
        'Spices boost metabolism'
      ],
      whenToEat: 'Ideal for lunch when you need sustained energy.',
      whyEat: 'Complete meal with protein, carbs, and essential spices.'
    },
    {
      id: 4,
      name: 'Hakka Noodles',
      image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500',
      category: 'Chinese',
      rating: 4.6,
      prepTime: '20 mins',
      calories: 350,
      description: 'Stir-fried noodles with fresh vegetables and savory sauces.',
      nutrition: {
        protein: '10g',
        carbs: '45g',
        fat: '12g',
        fiber: '5g'
      },
      benefits: [
        'Quick energy from carbs',
        'Vegetables provide vitamins',
        'Low in saturated fats'
      ],
      whenToEat: 'Great for quick lunch or dinner.',
      whyEat: 'Fast to make and provides instant energy.'
    },
    {
      id: 5,
      name: 'Gulab Jamun',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500',
      category: 'Desserts',
      rating: 4.9,
      prepTime: '45 mins',
      calories: 175,
      description: 'Sweet milk-solid balls deep-fried and soaked in sugar syrup.',
      nutrition: {
        protein: '4g',
        carbs: '28g',
        fat: '8g',
        fiber: '0g'
      },
      benefits: [
        'Instant energy boost',
        'Good for celebrations',
        'Contains milk proteins'
      ],
      whenToEat: 'Perfect dessert after meals or for special occasions.',
      whyEat: 'Traditional sweet that satisfies sugar cravings.'
    },
    {
      id: 6,
      name: 'Burger',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
      category: 'Fast Food',
      rating: 4.5,
      prepTime: '15 mins',
      calories: 540,
      description: 'Juicy burger with fresh vegetables, cheese, and special sauce.',
      nutrition: {
        protein: '28g',
        carbs: '45g',
        fat: '25g',
        fiber: '3g'
      },
      benefits: [
        'High protein content',
        'Quick and filling meal',
        'Customizable ingredients'
      ],
      whenToEat: 'Good for quick lunch or when you need filling meal.',
      whyEat: 'Satisfying and provides good amount of protein.'
    }
  ];

  const filteredDishes = allDishes.filter(dish =>
    dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dish.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCookRecipe = (dishName) => {
    navigate('/cook-with-me', { state: { dishName } });
  };

  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <section className="food-grid-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Popular <span className="text-gradient">Dishes</span>
          </h2>
          <p className="section-subtitle">
            Explore our most loved dishes from around the world
          </p>
        </div>

        {/* Search Bar */}
        <form className="search-bar-container" onSubmit={handleSearch}>
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search for dishes or cuisine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearchQuery('')}
              >
                <FaTimes />
              </button>
            )}
          </div>
        </form>

        {/* Dishes Grid */}
        <div className="food-grid">
          {filteredDishes.length > 0 ? (
            filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="food-card"
                onClick={() => setSelectedDish(dish)}
              >
                <div className="food-image-wrapper">
                  <img src={dish.image} alt={dish.name} className="food-image" />
                  <div className="food-overlay">
                    <span className="food-category">{dish.category}</span>
                  </div>
                </div>
                <div className="food-info">
                  <h3 className="food-name">{dish.name}</h3>
                  <div className="food-meta">
                    <div className="food-rating">
                      <FaStar className="star-icon" />
                      <span>{dish.rating}</span>
                    </div>
                    <div className="food-time">
                      <FaClock className="time-icon" />
                      <span>{dish.prepTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No dishes found for "{searchQuery}"</p>
            </div>
          )}
        </div>

        {/* Dish Detail Modal */}
        {selectedDish && (
          <div className="modal-overlay" onClick={() => setSelectedDish(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedDish(null)}>
                <FaTimes />
              </button>

              <div className="modal-body-scroll">
                <div className="modal-header">
                  <img src={selectedDish.image} alt={selectedDish.name} className="modal-image" />
                  <div className="modal-title-section">
                    <h2 className="modal-title">{selectedDish.name}</h2>
                    <div className="modal-meta">
                      <span className="meta-item">
                        <FaStar /> {selectedDish.rating}
                      </span>
                      <span className="meta-item">
                        <FaClock /> {selectedDish.prepTime}
                      </span>
                      <span className="meta-item">
                        <FaFire /> {selectedDish.calories} cal
                      </span>
                    </div>
                  </div>
                </div>

                <div className="modal-body">
                  <div className="modal-section">
                    <h3 className="modal-section-title">About</h3>
                    <p className="modal-description">{selectedDish.description}</p>
                  </div>

                  <div className="modal-section">
                    <h3 className="modal-section-title">Nutrition Facts (per serving)</h3>
                    <div className="nutrition-grid">
                      <div className="nutrition-item">
                        <span className="nutrition-label">Protein</span>
                        <span className="nutrition-value">{selectedDish.nutrition.protein}</span>
                      </div>
                      <div className="nutrition-item">
                        <span className="nutrition-label">Carbs</span>
                        <span className="nutrition-value">{selectedDish.nutrition.carbs}</span>
                      </div>
                      <div className="nutrition-item">
                        <span className="nutrition-label">Fat</span>
                        <span className="nutrition-value">{selectedDish.nutrition.fat}</span>
                      </div>
                      <div className="nutrition-item">
                        <span className="nutrition-label">Fiber</span>
                        <span className="nutrition-value">{selectedDish.nutrition.fiber}</span>
                      </div>
                    </div>
                  </div>

                  <div className="modal-section">
                    <h3 className="modal-section-title">Health Benefits</h3>
                    <ul className="benefits-list">
                      {selectedDish.benefits.map((benefit, index) => (
                        <li key={index}>{benefit}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-section">
                    <h3 className="modal-section-title">When to Eat</h3>
                    <p className="modal-text">{selectedDish.whenToEat}</p>
                  </div>

                  <div className="modal-section">
                    <h3 className="modal-section-title">Why Eat This</h3>
                    <p className="modal-text">{selectedDish.whyEat}</p>
                  </div>

                  <button 
                    className="btn btn-primary cook-recipe-btn"
                    onClick={() => handleCookRecipe(selectedDish.name)}
                  >
                    <FaUtensils /> Cook This Recipe
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FoodGrid;
