import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Signup from './components/Signup';
import Login from './components/Login';
import Home from './components/Home';
import About from './components/About';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';
import Service from './components/Service';
import ForgotResetPassword from './components/ForgotResetPassword';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    };
    window.addEventListener("storage", checkLogin); // tab change ke case me
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  return (
    <Router>
      {/* Show Navbar only if logged in */}
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn}/>}

      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/forgot-password" element={<ForgotResetPassword />} />
        <Route path="/home" element={<ProtectedRoute><Home setIsLoggedIn={setIsLoggedIn}/></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
        <Route path="/service" element={<ProtectedRoute><Service /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/signup" />} />
      </Routes>
    </Router>
  );
};

export default App;
