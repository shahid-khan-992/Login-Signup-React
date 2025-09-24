import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast'; // ✅ Required import

const Signup = () => {

  const [data , setData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const navigate = useNavigate();

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({...data, [name]:value})
  }
  console.log(data);

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await fetch(
        'https://68638e0a88359a373e95506a.mockapi.io/signupdata/signuplogin',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        }
      );
  
      if (response.ok) {
        const resData = await response.json(); // 🟢 get response data with id
  
        // ✅ Save email + id in localStorage
        localStorage.setItem("userId", resData.id);
        localStorage.setItem("email", resData.email);
  
        // ✅ Reset input fields
        setData({
          name: '',
          email: '',
          password: ''
        });
          navigate('/login');
          toast.success('Signup successful!');
      }
  
    } catch (error) {
      toast.error('Something went wrong!');
      console.error("Signup Error:", error);
    }
  };
  

  return (
    <div className="container">
      <Toaster position="top-center" reverseOrder={false} /> {/* ✅ Toast container */}
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Name"
          value={data.name}
          onChange={handleInput} 
          autoComplete="off"
          required />

        <input 
          type="email" 
          name="email" 
          placeholder="Email"
          value={data.email}
          onChange={handleInput} 
          autoComplete="off"
          required />

        <input 
          type="password" 
          name="password" 
          placeholder="Password"
          value={data.password}
          onChange={handleInput} 
          autoComplete="new-password"
          required />

        <button type="submit">Sign Up</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
