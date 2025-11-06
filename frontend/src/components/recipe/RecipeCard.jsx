import React, { useState } from 'react';
import { 
  FaCheckCircle, FaClock, FaFire, FaUsers, 
  FaStar, FaHeart, FaShareAlt, FaPrint 
} from 'react-icons/fa';
import IngredientsList from './IngredientsList';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const [completedSteps, setCompletedSteps] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleStep = (index) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter(i => i !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  const progress = ((completedSteps.length / (recipe.steps?.length || 1)) * 100).toFixed(0);

  return (
    <div className="recipe-card-premium fade-in-up">
      {/* Header */}
      <div className="recipe-header-premium">
        <div className="recipe-title-section">
          <h1 className="recipe-name-premium">{recipe.dishName}</h1>
          <p className="recipe-tagline">A delicious recipe just for you</p>
        </div>
        
        <div className="recipe-actions-quick">
          <button 
            className={`action-icon-btn ${isFavorite ? 'active' : ''}`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <FaHeart />
          </button>
          <button className="action-icon-btn">
            <FaShareAlt />
          </button>
          <button className="action-icon-btn">
            <FaPrint />
          </button>
        </div>
      </div>

      {/* Meta Information */}
      <div className="recipe-meta-premium">
        <div className="meta-card-premium">
          <FaClock className="meta-icon-premium" />
          <div>
            <div className="meta-value">{recipe.prepTime || '30 mins'}</div>
            <div className="meta-label">Prep Time</div>
          </div>
        </div>
        <div className="meta-card-premium">
          <FaFire className="meta-icon-premium" />
          <div>
            <div className="meta-value">{recipe.difficulty || 'Medium'}</div>
            <div className="meta-label">Difficulty</div>
          </div>
        </div>
        <div className="meta-card-premium">
          <FaUsers className="meta-icon-premium" />
          <div>
            <div className="meta-value">{recipe.servings}</div>
            <div className="meta-label">Servings</div>
          </div>
        </div>
        <div className="meta-card-premium">
          <FaStar className="meta-icon-premium star" />
          <div>
            <div className="meta-value">4.8</div>
            <div className="meta-label">Rating</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="cooking-progress">
        <div className="progress-header">
          <span>Cooking Progress</span>
          <span className="progress-percentage">{progress}%</span>
        </div>
        <div className="progress-bar-premium">
          <div 
            className="progress-fill-premium" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="progress-text">
          {completedSteps.length} of {recipe.steps?.length || 0} steps completed
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="recipe-content-grid">
        {/* Ingredients Section */}
        <div className="ingredients-section-premium card-premium">
          <IngredientsList ingredients={recipe.ingredients || []} />
        </div>

        {/* Steps Section */}
        <div className="steps-section-premium card-premium">
          <h3 className="section-title-premium">
            <FaCheckCircle className="section-icon-premium" />
            Cooking Steps
          </h3>
          <div className="steps-list-premium">
            {(recipe.steps || []).map((step, index) => (
              <div 
                key={index} 
                className={`step-item-premium ${completedSteps.includes(index) ? 'completed' : ''}`}
                onClick={() => toggleStep(index)}
              >
                <div className="step-number-premium">{index + 1}</div>
                <div className="step-content-premium">
                  <p className="step-text-premium">{step}</p>
                </div>
                <div className="step-checkbox-premium">
                  {completedSteps.includes(index) && <FaCheckCircle />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;