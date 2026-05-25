import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import ManagerDashboard from './ManagerDashboard';
import api from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [goals, setGoals] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [goalsRes, reviewsRes] = await Promise.all([
          api.get('/goals'),
          api.get('/reviews/pending')
        ]);
        setGoals(goalsRes.data.data);
        setReviews(reviewsRes.data.data);
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  useEffect(() => {
    // If not a manager and not loading, fetch employee tasks
    if (user && user.role !== 'manager') {
      const fetchTasks = async () => {
        try {
          const res = await api.get('/goals');
          setTasks(res.data.data);
        } catch (error) {
          console.error("Failed to fetch dashboard tasks", error);
        } finally {
          setTasksLoading(false);
        }
      };
      fetchTasks();
    }
  }, [user]);

  if (loading) return <div className="dashboard-container">Loading...</div>;

  if (user?.role === 'manager') {
    return <ManagerDashboard />;
  }

  // Filter tasks to show today's tasks or pending tasks
  const pendingTasks = tasks.filter(t => t.status !== 'Completed');

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="search-bar">
          <input type="text" placeholder="Search..." className="form-input" />
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Profile Card like in the inspiration image */}
        <div className="card profile-card">
          <div className="profile-info">
            <div className="avatar"></div>
            <div>
              <h3>Welcome back, {user?.name || "User"}</h3>
              <p className="text-muted">{user?.designation || user?.role || "Employee"}</p>
            </div>
          </div>
          <div className="profile-details">
            <div className="detail-item">
              <span className="label">Department:</span>
              <span className="value">{user?.department || "General"}</span>
            </div>
            <div className="detail-item">
              <span className="label">Status:</span>
              <span className="value badge success">Active</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="card stat-card">
          <h3>Your Goals</h3>
          <div className="stat-value">{goals.filter(g => g.status === 'Completed').length} / {goals.length}</div>
          <p className="text-muted">Completed this quarter</p>
        </div>

        <div className="card stat-card">
          <h3>Pending Reviews</h3>
          <div className="stat-value">{reviews.length}</div>
          <p className="text-muted">Requires your attention</p>
        </div>

        {/* Main Content Area (e.g. Courses/Goals list) */}
        <div className="card main-list-card">
          <h3 className="section-title" style={{color: 'var(--color-primary-dark)'}}>Tasks Assigned to You (Today)</h3>
          
          {goals.length === 0 ? (
            <p className="text-muted">No tasks assigned yet. Enjoy your day!</p>
          ) : (
            goals.slice(0, 5).map(goal => (
              <div className="list-item" key={goal._id} style={{borderLeft: '4px solid var(--color-primary)'}}>
                <div className="item-content" style={{flex: 1}}>
                  <h4 style={{marginBottom: '4px'}}>{goal.title}</h4>
                  <p className="text-muted">{goal.description || 'No description provided.'}</p>
                  <p className="text-muted" style={{fontSize: '12px', marginTop: '8px', fontWeight: 'bold'}}>
                    Assigned: {new Date(goal.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className={`item-status badge ${goal.status === 'Completed' ? 'success' : 'warning'}`}>
                  {goal.status}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Sidebar Area (e.g. Premium sub in the inspiration) */}
        <div className="card premium-card">
          <h3 className="text-white">Performance Insights</h3>
          {reviews.length > 0 ? (
            <>
              <p className="text-white opacity-80 mt-2">
                You have pending reviews to complete. Keep up the good work!
              </p>
              <ul className="insight-list">
                <li>{reviews.length} review(s) awaiting your action</li>
              </ul>
            </>
          ) : (
            <>
              <p className="text-white opacity-80 mt-2">
                Your performance score is trending upwards! No pending reviews at the moment.
              </p>
              <ul className="insight-list">
                <li>Goals: {goals.length} tracked</li>
              </ul>
            </>
          )}
          <button className="btn-light mt-4">View Detailed Report</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
