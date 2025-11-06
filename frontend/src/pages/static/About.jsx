import React from 'react';

const About = () => {
  return (
    <section className="container" style={{ padding: '2rem 0' }}>
      <h1 className="section-title">About <span className="text-gradient">AI FoodHub</span></h1>
      <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
        AI FoodHub is your intelligent cooking companion. We help you recognize dishes from images,
        get personalized suggestions based on your mood, and cook step-by-step recipes with
        nutritional insights.
      </p>

      <div className="grid grid-3" style={{ marginTop: '2rem' }}>
        <div className="card">
          <h3>Mission</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
            Make cooking easier, healthier, and more enjoyable using the power of AI.
          </p>
        </div>
        <div className="card">
          <h3>What We Offer</h3>
          <ul style={{ marginTop: '0.5rem', color: 'var(--text-secondary)', lineHeight: 2 }}>
            <li>Food recognition using AI/ML</li>
            <li>Personalized suggestions</li>
            <li>Step-by-step recipes</li>
            <li>Nutrition information</li>
          </ul>
        </div>
        <div className="card">
          <h3>Why Choose Us</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
            Clean UI, practical features, and accurate AI to help home cooks and food lovers.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
