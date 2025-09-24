// ForgotResetPassword.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';

const ForgotResetPassword = () => {

  // Teen state variables — user input ko handle karne ke liye
  const [email, setEmail] = useState('');             // email input
  const [newPass, setNewPass] = useState('');         // new password input
  const [confirmPass, setConfirmPass] = useState(''); // confirm password input

  // navigate hook use kiya taaki programmatically page change kar sake
  const navigate = useNavigate();

  // Form submit hone par yeh function chalega
  const handleReset = async (e) => {
    e.preventDefault();

    // Step 1: Password match check
    if (newPass !== confirmPass) {
      toast.error("Passwords do not match!"); // agar password same nahi hai to error dikhaye
      return; // aur function yahi ruk jaye
    }

    try {
      // Step 2: API se sabhi users fetch kar rahe hain
      const res = await fetch('https://68638e0a88359a373e95506a.mockapi.io/signupdata/signuplogin');
      const users = await res.json(); // JSON me convert kar rahe hain

      // Step 3: User list me check kar rahe hain ki diya gaya email kisi user ka hai ya nahi
      const user = users.find((u) => u.email === email);

      // Agar user nahi mila to error message dikhaye
      if (!user) {
        toast.error("Email not found!");
        return;
      }

      // Step 4: User mil gaya, ab password update karne ke liye PUT request bhej rahe hain
      await fetch(`https://68638e0a88359a373e95506a.mockapi.io/signupdata/signuplogin/${user.id}`, {
        method: "PUT", // PUT method use hoti hai data update karne ke liye
        headers: { "Content-Type": "application/json" }, // header bata raha hai ki data JSON format me bhej rahe hain
        body: JSON.stringify({ ...user, password: newPass }), // purana user ka data same rakhke password ko naya value de rahe hain
      });

        // 2 second ruk kar login page pe navigate karwa rahe hain
        navigate("/login")
        // Password update hone ke baad success message dikhaye
        toast.success("Password updated successfully!");

    } catch (error) {
      // Agar kisi bhi point pe error aaye to error message dikhaye aur console me error print kare
      toast.error("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <Toaster position="top-center" />
      <h2>Forgot / Reset Password</h2>

      {/* Form jisme email aur password inputs hain */}
      <form onSubmit={handleReset}>

        <input
          type="email"
          placeholder="Registered Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)} // input value change hone par state update hoti hai
          required
          autoComplete="off"
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          required
          autoComplete="new-password"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
          required
          autoComplete="new-password"
        />

        <button type="submit">Update New Password</button>
        <p>
          <a href="/login">Go Back</a>
        </p>
      </form>
    </div>
  );
};

export default ForgotResetPassword;
