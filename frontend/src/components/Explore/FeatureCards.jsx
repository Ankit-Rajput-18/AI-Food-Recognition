import React from 'react';
import { FaCamera, FaMagic, FaUtensils, FaChartBar, FaBookmark, FaUsers } from 'react-icons/fa';
import './FeatureCards.css';

const FeatureCards = () => {
  const features = [
    {
      icon: <FaCamera />,
      title: 'Food Recognition',
      description: 'Upload a photo and our AI will identify the dish instantly with high accuracy'
    },
    {
      icon: <FaMagic />,
      title: 'AI Suggestions',
      description: 'Get personalized food recommendations based on your mood and preferences'
    },
    {
      icon: <FaUtensils />,
      title: 'Cook With Me',
      description: 'Step-by-step cooking instructions with ingredient lists for any dish'
    },
    {
      icon: <FaChartBar />,
      title: 'Nutritional Info',
      description: 'Detailed nutritional information and health benefits for every dish'
    },
    {
      icon: <FaBookmark />,
      title: 'Save Recipes',
      description: 'Bookmark your favorite recipes and access them anytime, anywhere'
    },
    {
      icon: <FaUsers />,
      title: 'Serving Adjustment',
      description: 'Automatically adjust ingredient quantities based on number of servings'
    }
  ];

  return (
    <section className="features-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Our <span className="text-gradient">Features</span>
          </h2>
          <p className="section-subtitle">
            Everything you need for your cooking journey
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
