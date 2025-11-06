import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  const submit = (e) => {
    e.preventDefault();
    toast.info('Password reset link sent if the email exists.');
    setEmail('');
  };

  return (
    <section className="container" style={{ padding: '2rem 0' }}>
      <h1 className="section-title">Forgot <span className="text-gradient">Password</span></h1>
      <div className="card" style={{ marginTop: '1.5rem', maxWidth: 600 }}>
        <form onSubmit={submit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button className="btn btn-primary">Send Reset Link</button>
        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;
