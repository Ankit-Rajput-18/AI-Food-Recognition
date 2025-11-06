import React, { useState } from 'react';
import { FaShoppingBasket, FaCheckCircle } from 'react-icons/fa';
import './IngredientsList.css';

const IngredientsList = ({ ingredients }) => {
  const [checkedItems, setCheckedItems] = useState([]);

  const toggleIngredient = (index) => {
    if (checkedItems.includes(index)) {
      setCheckedItems(checkedItems.filter(i => i !== index));
    } else {
      setCheckedItems([...checkedItems, index]);
    }
  };

  return (
    <div className="ingredients-list-premium">
      <h3 className="section-title-premium">
        <FaShoppingBasket className="section-icon-premium" />
        Ingredients
      </h3>
      <ul className="ingredients-items-premium">
        {ingredients.map((ingredient, index) => (
          <li 
            key={index} 
            className={`ingredient-item-premium ${checkedItems.includes(index) ? 'checked' : ''}`}
            onClick={() => toggleIngredient(index)}
          >
            <div className="ingredient-checkbox">
              {checkedItems.includes(index) && <FaCheckCircle />}
            </div>
            <div className="ingredient-details">
              <span className="ingredient-name-premium">{ingredient.name}</span>
              <span className="ingredient-quantity-premium">{ingredient.quantity}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IngredientsList;