import React from 'react';
import Hero from '../components/Explore/Hero';
import FoodGrid from '../components/Explore/FoodGrid';
import FeatureCards from '../components/Explore/FeatureCards';
import './Explore.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <FeatureCards />
      <FoodGrid />
    </div>
  );
};

export default Home;
