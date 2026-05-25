import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import './Goals.css';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchGoals = async () => {
    try {
      const res = await api.get('/goals');
      setGoals(res.data.data);
    } catch (error) {
      console.error("Failed to fetch goals", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setServerError('');
    try {
      await api.post('/goals', data);
      reset(); // Clear the form
      fetchGoals(); // Refresh the list
    } catch (error) {
      console.error("Failed to create goal", error);
      const exactError = error.response?.data?.error || JSON.stringify(error.response?.data) || error.message;
      setServerError(`Error: ${exactError}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (goalId, newStatus) => {
    try {
      await api.put(`/goals/${goalId}`, { status: newStatus });
      fetchGoals();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const handleDelete = async (goalId) => {
    if (!window.confirm("Are you sure you want to delete this goal?")) return;
    try {
      await api.delete(`/goals/${goalId}`);
      fetchGoals();
    } catch (error) {
      console.error("Failed to delete goal", error);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Goals Management</h1>
        <p className="text-muted">Create and track your performance objectives.</p>
      </div>

      <div className="goals-grid">
        {/* Form Section */}
        <div className="card">
          <h3 className="section-title">Create New Goal</h3>
          {serverError && <div className="alert alert-danger" style={{marginBottom: '16px'}}>{serverError}</div>}
          <form onSubmit={handleSubmit(onSubmit)} className="standard-form">
            <div className="form-group">
              <label className="form-label">Goal Title</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Master React Hooks"
                {...register('title', { required: 'Title is required' })} 
              />
              {errors.title && <span className="error-text">{errors.title.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea 
                className="form-input" 
                rows="3"
                placeholder="Detailed description of the goal..."
                {...register('description')} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Weightage (%)</label>
              <input 
                type="number" 
                className="form-input" 
                placeholder="e.g. 25"
                {...register('weightage', { 
                  valueAsNumber: true,
                  required: 'Weightage is required',
                  min: { value: 0, message: 'Cannot be negative' },
                  max: { value: 100, message: 'Cannot exceed 100%' }
                })} 
              />
              {errors.weightage && <span className="error-text">{errors.weightage.message}</span>}
            </div>

            <button type="submit" className="btn-primary w-100" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Create Goal'}
            </button>
          </form>
        </div>

        {/* List Section */}
        <div className="card">
          <h3 className="section-title">Your Goals</h3>
          {isLoading ? (
            <p>Loading goals...</p>
          ) : goals.length === 0 ? (
            <p className="text-muted">No goals found. Create your first one above!</p>
          ) : (
            <div className="items-list">
              {goals.map(goal => (
                <div className="list-item" key={goal._id}>
                  <div className="item-content" style={{flex: 1}}>
                    <h4>{goal.title}</h4>
                    <p className="text-muted">{goal.description}</p>
                    <div className="item-meta">
                      <span className="badge primary">Weight: {goal.weightage}%</span>
                      <span className={`badge ${goal.status === 'Completed' ? 'success' : goal.status === 'Not Started' ? 'warning' : 'primary'}`}>
                        {goal.status}
                      </span>
                    </div>
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                    {goal.status !== 'Completed' && (
                      <button 
                        onClick={() => handleUpdateStatus(goal._id, 'Completed')} 
                        className="btn-primary" style={{padding: '4px 8px', fontSize: '12px'}}>
                        Complete
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(goal._id)} 
                      className="btn-danger" style={{padding: '4px 8px', fontSize: '12px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Goals;
