import React, { useState } from 'react';
import '../../styles/Login.css';
import BackToHome from '../../components/BackToHome';

const ParentForgotPassword = () => {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(`Your temporary password is: ${data.tempPassword}`);
      } else {
        setError(data.error || "Request failed");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="auth-page parent-theme">
      <h2>Parent Forgot Password</h2>
      <form onSubmit={handleForgotPassword}>
        <input type="text" placeholder="Enter your username"
               value={username} onChange={(e) => setUsername(e.target.value)} required />
        <button type="submit">Request Reset</button>
        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}
      </form>
      <div className="auth-links">
        <a href="/parent/login">Back to login</a>
      </div>
      <div className="back-home-wrapper">
        <BackToHome />
      </div>
    </div>
  );
};

export default ParentForgotPassword;