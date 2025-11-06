import React, { useState, useEffect } from 'react';
import { FaUtensils, FaUsers, FaFire, FaClock } from 'react-icons/fa';
import './CookWithMe.css';

const CookWithMe = ({ onGetRecipe, initialDishName = '' }) => {
  const [dishName, setDishName] = useState('');
  const [servings, setServings] = useState(4);
  const [cookingTime, setCookingTime] = useState('medium');

  useEffect(() => {
    if (initialDishName) {
      setDishName(initialDishName);
    }
  }, [initialDishName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dishName.trim()) {
      onGetRecipe({ dishName, servings, cookingTime });
    }
  };

  return (
    <div className="cook-form-container">
      <form onSubmit={handleSubmit} className="cook-form-premium card-premium">
        <div className="form-header-premium">
          <div className="form-icon-circle">
            <FaUtensils />
          </div>
          <h2 className="form-title-premium">Cook With Me</h2>
          <p className="form-subtitle-premium">Get step-by-step cooking instructions tailored for you</p>
        </div>

        <div className="form-body-premium">
          <div className="form-group-premium">
            <label className="form-label-premium">
              <FaUtensils className="label-icon-premium" />
              <span>What would you like to cook?</span>
            </label>
            <input
              type="text"
              className="form-input-premium"
              placeholder="e.g., Butter Paneer, Biryani, Pizza..."
              value={dishName}
              onChange={(e) => setDishName(e.target.value)}
              required
            />
            {initialDishName && dishName === initialDishName && (
              <p className="input-hint-premium success">
                ✓ Dish selected from recommendations
              </p>
            )}
          </div>

          <div className="form-group-premium">
            <label className="form-label-premium">
              <FaUsers className="label-icon-premium" />
              <span>Number of Servings</span>
            </label>
            <div className="servings-control">
              <button
                type="button"
                className="serving-btn-premium minus"
                onClick={() => setServings(Math.max(1, servings - 1))}
              >
                −
              </button>
              <div className="serving-display">
                <span className="serving-number">{servings}</span>
                <span className="serving-label">{servings === 1 ? 'person' : 'people'}</span>
              </div>
              <button
                type="button"
                className="serving-btn-premium plus"
                onClick={() => setServings(Math.min(20, servings + 1))}
              >
                +
              </button>
            </div>
          </div>

          <div className="form-group-premium">
            <label className="form-label-premium">
              <FaClock className="label-icon-premium" />
              <span>Cooking Time Preference</span>
            </label>
            <div className="time-selector">
              <button
                type="button"
                className={`time-btn ${cookingTime === 'quick' ? 'active' : ''}`}
                onClick={() => setCookingTime('quick')}
              >
                <FaClock />
                <span>Quick</span>
                <small>15-30 mins</small>
              </button>
              <button
                type="button"
                className={`time-btn ${cookingTime === 'medium' ? 'active' : ''}`}
                onClick={() => setCookingTime('medium')}
              >
                <FaFire />
                <span>Medium</span>
                <small>30-60 mins</small>
              </button>
              <button
                type="button"
                className={`time-btn ${cookingTime === 'slow' ? 'active' : ''}`}
                onClick={() => setCookingTime('slow')}
              >
                <FaUtensils />
                <span>Slow Cook</span>
                <small>60+ mins</small>
              </button>
            </div>
          </div>

          <button type="submit" className="btn-premium btn-submit-recipe">
            <FaUtensils />
            <span>Get My Recipe</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default CookWithMe;