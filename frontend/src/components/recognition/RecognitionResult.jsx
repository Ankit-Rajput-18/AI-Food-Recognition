import React, { useState } from 'react';
import { 
  FaCheckCircle, FaUtensils, FaHeart, FaShareAlt, 
  FaFire, FaClock, FaStar, FaInfoCircle 
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import './RecognitionResult.css';

// Format snake_case to Title Case
const formatDishName = (name) => {
  if (!name) return 'Unknown Dish';
  return name
    .replace(/_/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const RecognitionResult = ({ result, imagePreview }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  if (!result) return null;

  const displayName = formatDishName(result.foodName);
  const confidence = Math.round(result.confidence || 0);

  // Handle Share
  const handleShare = () => {
    const shareText = `🍽️ I just identified ${displayName} using AI with ${confidence}% confidence! Try it yourself!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'AI Food Recognition',
        text: shareText,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success('✅ Copied to clipboard!');
    }
  };

  // Handle Favorite
  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? '❤️ Removed from favorites' : '❤️ Added to favorites');
  };

  return (
    <div className="recognition-result-premium">
      {/* Success Header */}
      <div className="result-header-premium">
        <div className="success-badge-premium">
          <FaCheckCircle />
          <span>Recognition Successful!</span>
        </div>
        
        {/* Confidence Circle */}
        <div className="confidence-circle">
          <svg viewBox="0 0 36 36" className="circular-chart">
            <path
              className="circle-bg"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="circle"
              strokeDasharray={`${confidence}, 100`}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="confidence-text">
            <div className="confidence-number">{confidence}%</div>
            <div className="confidence-label">Match</div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="result-grid-premium">
        {/* Image Section */}
        <div className="result-image-section">
          <div className="result-image-wrapper">
            <img 
              src={imagePreview} 
              alt={displayName} 
              className="result-img" 
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="result-info-section">
          {/* Food Identity */}
          <div className="food-identity-premium">
            <h2 className="food-name-result">{displayName}</h2>
            <div className="food-badges-result">
              <span className="badge-result category">
                {result.category || 'Main Course'}
              </span>
              <span className="badge-result cuisine">
                {result.cuisine || 'International'}
              </span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-mini-card">
              <FaClock className="stat-mini-icon" />
              <div>
                <div className="stat-mini-value">
                  {result.cookingTime || '30 mins'}
                </div>
                <div className="stat-mini-label">Cook Time</div>
              </div>
            </div>
            <div className="stat-mini-card">
              <FaFire className="stat-mini-icon" />
              <div>
                <div className="stat-mini-value">
                  {result.calories || 450}
                </div>
                <div className="stat-mini-label">Calories</div>
              </div>
            </div>
            <div className="stat-mini-card">
              <FaStar className="stat-mini-icon star" />
              <div>
                <div className="stat-mini-value">4.8</div>
                <div className="stat-mini-label">Rating</div>
              </div>
            </div>
          </div>

          {/* Nutrition Grid */}
          <div className="nutrition-grid-compact">
            <div className="nutrient-box">
              <div className="nutrient-emoji">🍗</div>
              <div className="nutrient-amount">
                {result.nutrients?.protein || 25}g
              </div>
              <div className="nutrient-name">Protein</div>
            </div>
            <div className="nutrient-box">
              <div className="nutrient-emoji">🍞</div>
              <div className="nutrient-amount">
                {result.nutrients?.carbs || 45}g
              </div>
              <div className="nutrient-name">Carbs</div>
            </div>
            <div className="nutrient-box">
              <div className="nutrient-emoji">🧈</div>
              <div className="nutrient-amount">
                {result.nutrients?.fat || 15}g
              </div>
              <div className="nutrient-name">Fat</div>
            </div>
          </div>

          {/* Description */}
          {result.description && (
            <div className="food-description-box">
              <FaInfoCircle />
              <p>{result.description}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="result-actions">
            <button className="result-action-btn primary">
              <FaUtensils />
              <span>View Recipe</span>
            </button>
            <button 
              className={`result-action-btn ${isFavorite ? 'active' : ''}`}
              onClick={handleFavorite}
            >
              <FaHeart />
              <span>{isFavorite ? 'Saved' : 'Save'}</span>
            </button>
            <button 
              className="result-action-btn"
              onClick={handleShare}
            >
              <FaShareAlt />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecognitionResult;