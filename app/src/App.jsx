import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './components/pages/Login';
import Dashboard from './components/pages/Dashboard';
import Employees from './components/pages/Employees';
import LeaveRequests from './components/pages/LeaveRequests';
import LeaveBalance from './components/pages/LeaveBalance';
import Attendance from './components/pages/Attendance';
import Profile from './components/pages/Profile';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      
      <Route element={user ? <Layout /> : <Navigate to="/login" />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/leave-requests" element={<LeaveRequests />} />
        <Route path="/leave-balance" element={<LeaveBalance />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;