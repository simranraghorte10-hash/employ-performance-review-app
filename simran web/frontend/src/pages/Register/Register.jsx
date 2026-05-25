import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import './Register.css';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    setAuthError('');
    try {
      const res = await api.post('/auth/register', data);
      // Automatically store token and go to dashboard
      localStorage.setItem('token', res.data.token);
      // Force reload to let AuthContext pick up the new token
      window.location.href = '/';
    } catch (error) {
      setIsLoading(false);
      setAuthError(error.response?.data?.error || 'Registration failed. Check details.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass" style={{ maxWidth: '600px' }}>
        <div className="login-header">
          <h2>Create Account</h2>
          <p>Join PerformX and track your progress</p>
        </div>
        
        {authError && <div className="alert alert-danger">{authError}</div>}
        
        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Employee ID</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. EMP123"
                {...register('employeeId', { required: 'Employee ID is required' })} 
              />
              {errors.employeeId && <span className="error-text">{errors.employeeId.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="John Doe"
                {...register('name', { required: 'Name is required' })} 
              />
              {errors.name && <span className="error-text">{errors.name.message}</span>}
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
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
              <label className="form-label">Department</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Engineering"
                {...register('department', { required: 'Department is required' })} 
              />
              {errors.department && <span className="error-text">{errors.department.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Designation</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Software Engineer"
                {...register('designation', { required: 'Designation is required' })} 
              />
              {errors.designation && <span className="error-text">{errors.designation.message}</span>}
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Role</label>
              <select className="form-input" {...register('role', { required: 'Role is required' })}>
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
              </select>
              <p className="helper-text" style={{fontSize: '12px', color: 'gray', marginTop: '4px'}}>
                Select 'Manager' to test the Boss Dashboard view.
              </p>
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="Create a password"
                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })} 
              />
              {errors.password && <span className="error-text">{errors.password.message}</span>}
            </div>
          </div>
          
          <button type="submit" className="btn-primary login-btn" disabled={isLoading} style={{ marginTop: '24px' }}>
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>

          <p className="register-link">
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
