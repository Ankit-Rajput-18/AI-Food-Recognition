import React from 'react';

const PrivacyPolicy = () => {
  return (
    <section className="container" style={{ padding: '2rem 0' }}>
      <h1 className="section-title">Privacy <span className="text-gradient">Policy</span></h1>
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
          We respect your privacy. Uploaded images are processed securely and deleted after processing.
          We store minimal user data to provide core features. No data is shared with third parties
          without consent.
        </p>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
