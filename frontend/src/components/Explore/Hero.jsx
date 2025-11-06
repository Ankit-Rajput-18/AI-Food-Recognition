import React from 'react';
import { Link } from 'react-router-dom';
import { FaCamera, FaMagic, FaUtensils } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content fade-in-up">
          <h1 className="hero-title">
            Welcome to <span className="text-gradient">AI FoodHub</span>
          </h1>
          <p className="hero-subtitle">
            Your intelligent cooking companion powered by Artificial Intelligence
          </p>
          <p className="hero-description">
            Recognize dishes from images, get personalized suggestions, and cook like a professional chef with step-by-step guidance.
          </p>
          
          <div className="hero-buttons">
            <Link to="/recognize" className="btn btn-primary hero-btn">
              <FaCamera /> Recognize Food
            </Link>
            <Link to="/suggest" className="btn btn-secondary hero-btn">
              <FaMagic /> AI Suggest
            </Link>
            <Link to="/cook-with-me" className="btn btn-secondary hero-btn">
              <FaUtensils /> Cook With Me
            </Link>
          </div>
        </div>

        <div className="hero-image fade-in-up">
          <div className="floating-card card-1">
            <FaCamera className="card-icon" />
            <span>Food Recognition</span>
          </div>
          <div className="floating-card card-2">
            <FaMagic className="card-icon" />
            <span>AI Suggestions</span>
          </div>
          <div className="floating-card card-3">
            <FaUtensils className="card-icon" />
            <span>Cooking Guide</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
