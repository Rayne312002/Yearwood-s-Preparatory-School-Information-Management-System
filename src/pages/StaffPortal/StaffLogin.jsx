import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/Login.css';
import BackToHome from '../../components/BackToHome';

const StaffLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role);
        navigate("/staff/dashboard");
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="auth-page staff-theme">
      <h2>Staff Login</h2>
      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Username" value={username}
               onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
        {error && <p className="error-msg">{error}</p>}
      </form>
      <div className="auth-links">
        <a href="/staff/signup">Sign up</a>
        <a href="/staff/forgot-password">Forgot password?</a>
      </div>
      <div className="back-home-wrapper">
        <BackToHome />
      </div>
    </div>
  );
};

export default StaffLogin;// build cache bust Sun Aug  9 13:07:46 UTC 2026
// redeploy trigger Sun Aug  9 13:35:32 UTC 2026
