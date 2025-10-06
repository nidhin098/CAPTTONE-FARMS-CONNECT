import React from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Signup from './components/Signup';
import FarmersDashboard from './components/FarmersDashboard'; // ✅ Import your dashboard
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BuyerDashboard from './components/BuyerDashboard';

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/farmer-dashboard" element={<FarmersDashboard />} /> 
        <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
      </Routes>
    
    
  );
}

export default App;