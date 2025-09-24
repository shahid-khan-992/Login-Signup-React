// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    setIsLoggedIn(false);
    navigate("/signup");
  };

  return (
    <>
      <nav className="main-nav">
        <h1 className="logo">Maxdigi</h1>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/service">Service</Link>

          <ul className="cf">
            <li>
              <Link className="dropdown" to="#">My Portfolio</Link>
              <ul>
                <li><Link to="/home">Front end Developer</Link></li>
                <li><Link to="/home">Web Designer</Link></li>
                <li><Link to="/home">Graphics Designer</Link></li>
                <li><Link to="/home">Freelancer</Link></li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="auth-buttons">
          <Link to="/signup" className="btn">Signup</Link>
          <Link onClick={handleLogout} className="btn">Logout</Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
