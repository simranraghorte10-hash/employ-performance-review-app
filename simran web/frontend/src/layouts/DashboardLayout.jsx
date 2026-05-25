import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Target, User, BarChart, LogOut, AlertTriangle } from 'lucide-react';
import './DashboardLayout.css';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const DashboardLayout = () => {
  const { logout } = useContext(AuthContext);

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>PerformX</h2>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/reviews" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <CheckSquare size={20} />
            <span>Reviews</span>
          </NavLink>
          <NavLink to="/goals" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <Target size={20} />
            <span>Goals</span>
          </NavLink>
          <NavLink to="/profile" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <User size={20} />
            <span>Profile</span>
          </NavLink>
          <NavLink to="/pips" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <AlertTriangle size={20} />
            <span>PIPs</span>
          </NavLink>
          <NavLink to="/reports" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <BarChart size={20} />
            <span>Reports</span>
          </NavLink>
        </nav>
        
        <div className="sidebar-footer">
          <button className="nav-item logout-btn" onClick={logout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
