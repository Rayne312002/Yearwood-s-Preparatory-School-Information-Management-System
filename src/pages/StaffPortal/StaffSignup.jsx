import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/Login.css';
import BackToHome from '../../components/BackToHome';

const StaffSignup = () => {
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Teacher");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role, first_name, last_name, email })
      });
      const data = await res.json();
      if (res.ok) {
        navigate("/staff/login");
      } else {
        setError(data.error || "Signup failed");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="auth-page staff-theme">
      <h2>Staff Signup</h2>
      <form onSubmit={handleSignup}>
        <input type="text" placeholder="First Name" value={first_name}
               onChange={(e) => setFirstName(e.target.value)} required />
        <input type="text" placeholder="Last Name" value={last_name}
               onChange={(e) => setLastName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Teacher">Teacher</option>
          <option value="Admin">Principal</option>
          <option value="Daycare Attendant">Daycare Attendant</option>
        </select>
        <input type="text" placeholder="Username" value={username}
               onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Signup</button>
        {error && <p className="error-msg">{error}</p>}
      </form>
      <div className="auth-links">
        <a href="/staff/login">Already have an account? Log in</a>
      </div>
      <div className="back-home-wrapper">
        <BackToHome />
      </div>
    </div>
  );
};

export default StaffSignup;