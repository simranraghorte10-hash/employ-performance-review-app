import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../../context/AuthContext';
import './Login.css';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    setAuthError('');
    const res = await login(data.email, data.password);
    setIsLoading(false);
    if (res.success) {
      navigate('/');
    } else {
      setAuthError(res.error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass">
        <div className="login-header">
          <h2>Welcome to PerformX</h2>
          <p>Login to access your performance dashboard</p>
        </div>
        
        {authError && <div className="alert alert-danger">{authError}</div>}
        
        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="Enter your email"
              {...register('email', { required: 'Email is required' })} 
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="Enter your password"
              {...register('password', { required: 'Password is required' })} 
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </div>
          
          <button type="submit" className="btn-primary login-btn" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>

          <p className="register-link" style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--color-primary-dark)', fontWeight: '600' }}>Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
