import React, { useState, useEffect, useContext } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';

const ManagerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);
  const [teamGoals, setTeamGoals] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await api.get('/users');
        // Filter out the manager themselves if needed, or keep to see everyone
        setEmployees(usersRes.data.data);
        
        // In a real app, you'd have an endpoint GET /api/v1/goals/team
        // For simplicity right now, we can just let managers assign tasks
      } catch (error) {
        console.error("Failed to fetch data for manager dashboard", error);
      }
    };
    fetchData();
  }, []);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await api.post('/goals', data);
      alert('Task successfully assigned!');
      reset();
    } catch (error) {
      console.error("Failed to assign task", error);
      alert('Failed to assign task. Please check details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1 style={{ color: 'var(--color-primary-dark)', fontSize: '28px', marginBottom: '8px' }}>
            Manager Dashboard
          </h1>
          <p className="text-muted">Welcome, {user.name}. Manage your team and assign tasks.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Assign Task Card */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <h3 className="section-title">Assign Task (Goal) to Employee</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="standard-form">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              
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
                <label className="form-label">Task Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Complete Q3 Report"
                  {...register('title', { required: 'Title is required' })} 
                />
                {errors.title && <span className="error-text">{errors.title.message}</span>}
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Description</label>
                <textarea 
                  className="form-input" 
                  rows="2"
                  placeholder="Detailed task description..."
                  {...register('description')} 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Weightage (%)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  placeholder="e.g. 10"
                  {...register('weightage', { 
                    valueAsNumber: true,
                    min: { value: 0, message: 'Min 0' }, max: { value: 100, message: 'Max 100' }
                  })} 
                />
              </div>

            </div>
            
            <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ marginTop: '16px' }}>
              {isSubmitting ? 'Assigning...' : 'Assign Task'}
            </button>
          </form>
        </div>

        <div className="card stat-card">
          <h3>Total Employees</h3>
          <div className="stat-value">{employees.length}</div>
          <p className="text-muted">Registered in system</p>
        </div>

        <div className="card premium-card" style={{ gridColumn: 'span 2' }}>
          <h3 className="text-white">Team Performance Insights</h3>
          <p className="text-white opacity-80 mt-2">
            Use the assignment form above to distribute workload effectively. 
            Once employees complete their tasks, you will see performance scores aggregate here in future modules.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
