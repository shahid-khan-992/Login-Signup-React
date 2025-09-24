import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast'; // ✅ Toast alert dikhane ke liye

const Home = ({ setIsLoggedIn }) => {
  const navigate = useNavigate(); // 🔁 Page navigate karne ke liye hook

  // 🔽 localStorage se name fetch kar rahe hain (default: 'User')
  const name = localStorage.getItem('name') || 'User';

  // ❌ Account delete karne ka function
  const handleDelete = async () => {
    const email = localStorage.getItem("email"); // 📨 email localStorage se fetch

    if (!email) {
      toast.error("User email not found in localStorage"); // agar email nahi mila
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete your account?");
    if (!confirmDelete) return; // agar user cancel kare to function yahi ruk jaye
    

    try {
      // 🔽 Sabhi users ka data fetch kar rahe hain
      const res = await fetch('https://68638e0a88359a373e95506a.mockapi.io/signupdata/signuplogin');
      const users = await res.json();

      // 🧾 Logged-in email ke basis pe user dhund rahe hain
      const user = users.find((u) => u.email === email);

      if (!user) {
        toast.error("User not found in database!"); // agar user na mile
        return;
      }

      console.log("Deleting user with ID:", user.id); // Debugging ke liye

      // 🔴 User delete karne ka API call
      const deleteRes = await fetch(
        `https://68638e0a88359a373e95506a.mockapi.io/signupdata/signuplogin/${user.id}`,
        {
          method: "DELETE", // HTTP DELETE request
        }
      );

      if (deleteRes.ok) {
        const deletedUser = await deleteRes.json(); // deleted user info
        console.log("Deleted successfully:", deletedUser);

        localStorage.clear(); // ✅ sab kuch clear kar dena
        setIsLoggedIn(false); // ✅ logout state
        navigate("/signup"); // delete ke baad signup page par redirect
        toast.success("Account deleted successfully");
      } else {
        toast.error("Failed to delete account!"); // agar API error aaye
      }
    } catch (error) {
      toast.error("Something went wrong"); // agar koi bhi error aaye
      console.error("Delete error:", error);
    }
  };

  return (
    <div className='content'>
      <Toaster position="top-center" reverseOrder={false} />

      <h2>Welcome, {name} 👋</h2>
      <p>Explore the dashboard below and enjoy your journey with Maxdigi!</p>

      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ color: '#f97316' }}>🚀 Features You Can Explore:</h3>
        <ul style={{ marginTop: '10px', lineHeight: '1.8rem' }}>
          <li>✔ Personalized Dashboard</li>
          <li>✔ Real-time Updates</li>
          <li>✔ Easy Navigation</li>
          <li>✔ Secure Authentication</li>
        </ul>
      </div>

      <button onClick={handleDelete}>Delete Account</button>
    </div>
  );
};

export default Home;
