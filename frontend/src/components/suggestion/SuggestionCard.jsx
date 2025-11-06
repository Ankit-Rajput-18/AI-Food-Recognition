import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaClock, FaFire, FaStar, FaHeart } from 'react-icons/fa';
import './SuggestionCard.css';

const SuggestionCard = ({ suggestion }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="suggestion-card-premium">
      <div className="suggestion-image-container">
        <img 
          src={suggestion.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'} 
          alt={suggestion.name}
          className="suggestion-img"
        />
        <button 
          className={`favorite-btn-card ${isFavorite ? 'active' : ''}`}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <FaHeart />
        </button>
        <div className="suggestion-category-badge">
          {suggestion.category || 'Recommended'}
        </div>
      </div>

      <div className="suggestion-content">
        <h3 className="suggestion-name">{suggestion.name}</h3>
        
        <p className="suggestion-reason">{suggestion.reason || 'Perfect match for your mood!'}</p>

        <div className="suggestion-meta-grid">
          <div className="meta-chip">
            <FaClock />
            <span>{suggestion.time || '30 mins'}</span>
          </div>
          <div className="meta-chip">
            <FaFire />
            <span>{suggestion.cuisine || 'Indian'}</span>
          </div>
          <div className="meta-chip star">
            <FaStar />
            <span>4.8</span>
          </div>
        </div>

        <Link to="/cook-with-me" state={{ dishName: suggestion.name }} className="btn-view-recipe">
          <FaUtensils />
          <span>View Recipe</span>
        </Link>
      </div>
    </div>
  );
};

export default SuggestionCard;