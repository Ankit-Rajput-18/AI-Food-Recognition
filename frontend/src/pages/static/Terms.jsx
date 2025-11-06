import React from 'react';

const Terms = () => {
  return (
    <section className="container" style={{ padding: '2rem 0' }}>
      <h1 className="section-title">Terms & <span className="text-gradient">Conditions</span></h1>
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
          By using AI FoodHub, you agree to our terms of service. The application is provided "as is".
          We are not responsible for any cooking mishaps. Always follow food safety guidelines.
        </p>
      </div>
    </section>
  );
};

export default Terms;
