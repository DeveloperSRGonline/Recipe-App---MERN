import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/PagesStyles/Form.scss';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
    alert('Login functionality not yet implemented!');
  };

  return (
    <div className="form-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Login to Foodima</h2>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your_email@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />
        </div>

        <button type="submit" className="form-submit-button">Login</button>

        <p className="form-footer-text">
          Don't have an account? <Link to="/signup" className="form-link">Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;