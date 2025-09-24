import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, Toaster } from "react-hot-toast"; // ✅ Required import

const Login = ({ setIsLoggedIn }) => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleInput = (e) => {
    const value = e.target.value;
    const name = e.target.name;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "https://68638e0a88359a373e95506a.mockapi.io/signupdata/signuplogin"
      );
      const users = await res.json();

      const userMatch = users.find(
        (user) =>
          user.email === loginData.email && user.password === loginData.password
      );

      if (userMatch) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("name", userMatch.name);
        localStorage.setItem("email", userMatch.email); // ✅ REQUIRED for delete
        localStorage.setItem("userId", userMatch.id); // ✅ OPTIONAL but helpful
        setIsLoggedIn(true);
        navigate("/home");
        toast.success("Login successful!");
      } else {
        toast.error("User not found. Please register first."); // ✅ Alert ko replace karein
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.error("Login error:", error);
    }
  };

  return (
    <div className="container">
      <Toaster position="top-center" reverseOrder={false} />{" "}
      {/* ✅ Toast container */}
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={loginData.email}
          onChange={handleInput}
          autoComplete="off"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={loginData.password}
          onChange={handleInput}
          autoComplete="new-password"
          required
        />
        <p className="forget-pass">
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        <button type="submit">Login</button>
        <p>
          Don't have an account? <a href="/signup">Sign Up</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
