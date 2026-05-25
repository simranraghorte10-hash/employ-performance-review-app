import React, { useState, useEffect, useContext } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import './PIPs.css'; // Will share standard form styles

const PIPs = () => {
  const { user } = useContext(AuthContext);
  const [pips, setPips] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const isManager = user?.role === 'manager';

  const fetchPips = async () => {
    try {
      const res = await api.get('/pips');
      setPips(res.data.data);
    } catch (error) {
      console.error("Failed to fetch PIPs", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPips();
    if (isManager) {
      // Fetch employees for the dropdown if manager
      api.get('/users').then(res => setEmployees(res.data.data)).catch(console.error);
    }
  }, [isManager]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await api.post('/pips', data);
      reset();
      fetchPips();
    } catch (error) {
      console.error("Failed to create PIP", error);
      alert('Failed to assign PIP. Check inputs.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Performance Improvement Plans</h1>
        <p className="text-muted">
          {isManager ? "Assign and manage structured improvement plans for your team." : "View your assigned improvement plans and action steps."}
        </p>
      </div>

      <div className="pips-grid">
        {/* Manager-only Form Section */}
        {isManager && (
          <div className="card">
            <h3 className="section-title">Assign New PIP</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="standard-form">
              <div className="form-group">
                <label className="form-label">Select Employee</label>
                <select className="form-input" {...register('employeeId', { required: 'Please select an employee' })}>
                  <option value="">-- Choose Employee --</option>
                  {employees.map(emp => (
                    <option key={emp._id} value={emp._id}>{emp.name} ({emp.designation})</option>
                  ))}
                </select>
                {errors.employeeId && <span className="error-text">{errors.employeeId.message}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Areas of Improvement</label>
                <textarea 
                  className="form-input" 
                  rows="3"
                  placeholder="Specifically, what needs to improve?"
                  {...register('areasOfImprovement', { required: 'Required' })} 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Action Steps</label>
                <textarea 
                  className="form-input" 
                  rows="3"
                  placeholder="What specific actions must the employee take?"
                  {...register('actionSteps', { required: 'Required' })} 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Target Completion Date</label>
                <input 
                  type="date" 
                  className="form-input" 
                  {...register('endDate', { required: 'End Date is required' })} 
                />
              </div>

              <button type="submit" className="btn-primary w-100" disabled={isSubmitting}>
                {isSubmitting ? 'Assigning...' : 'Assign PIP'}
              </button>
            </form>
          </div>
        )}

        {/* List Section */}
        <div className="card" style={{ gridColumn: isManager ? 'auto' : '1 / -1' }}>
          <h3 className="section-title">{isManager ? "Assigned PIPs" : "Your Active Plans"}</h3>
          {isLoading ? (
            <p>Loading plans...</p>
          ) : pips.length === 0 ? (
            <p className="text-muted">No improvement plans found.</p>
          ) : (
            <div className="items-list">
              {pips.map(pip => (
                <div className="list-item" key={pip._id} style={{ display: 'block' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h4 style={{ margin: 0, color: 'var(--color-primary-dark)' }}>
                      {isManager ? `Assigned to: ${pip.employeeId?.name}` : `Assigned by: ${pip.managerId?.name}`}
                    </h4>
                    <span className={`badge ${pip.status === 'Active' ? 'warning' : pip.status === 'Successfully Completed' ? 'success' : 'danger'}`}>
                      {pip.status}
                    </span>
                  </div>
                  
                  <div style={{ backgroundColor: 'rgba(0,0,0,0.03)', padding: '12px', borderRadius: '8px', marginBottom: '8px' }}>
                    <strong>Areas of Improvement:</strong>
                    <p className="text-muted" style={{ marginTop: '4px', whiteSpace: 'pre-line' }}>{pip.areasOfImprovement}</p>
                  </div>
                  
                  <div style={{ backgroundColor: 'rgba(88, 78, 160, 0.05)', padding: '12px', borderRadius: '8px' }}>
                    <strong>Action Steps:</strong>
                    <p className="text-muted" style={{ marginTop: '4px', whiteSpace: 'pre-line' }}>{pip.actionSteps}</p>
                  </div>

                  <p className="text-muted" style={{ fontSize: '12px', marginTop: '12px' }}>
                    Target Date: {new Date(pip.endDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PIPs;
