import React, { useState } from 'react';
import '../../styles/Login.css';
import '../../styles/StaffNavbar.css';
import BackToHome from '../../components/BackToHome';
<BackToHome />


const StaffForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(`Reset token: ${data.resetToken}`);
      } else {
        setError(data.error || "Request failed");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div>
      <h2>Staff Forgot Password</h2>
      <form onSubmit={handleForgotPassword}>
        <input type="email" placeholder="Enter your email"
               value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit">Request Reset</button>
      </form>
      {message && <p style={{color:"green"}}>{message}</p>}
      {error && <p style={{color:"red"}}>{error}</p>}
    </div>
  );
};

export default StaffForgotPassword;
