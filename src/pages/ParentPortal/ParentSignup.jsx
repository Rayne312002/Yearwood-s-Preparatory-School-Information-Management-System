import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/Login.css';
import BackToHome from '../../components/BackToHome';

const ParentSignup = () => {
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [child_name, setChildName] = useState("");
  const [category, setCategory] = useState("Infant");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username, password, role: "Parent", first_name, last_name, email, phone,
          child_name, category
        })
      });
      const data = await res.json();
      if (res.ok) {
        navigate("/parent/login");
      } else {
        setError(data.error || "Signup failed");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="auth-page parent-theme">
      <h2>Parent Signup</h2>
      <form onSubmit={handleSignup}>
        <input type="text" placeholder="First Name" value={first_name}
               onChange={(e) => setFirstName(e.target.value)} required />
        <input type="text" placeholder="Last Name" value={last_name}
               onChange={(e) => setLastName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />
        <input type="tel" placeholder="Phone" value={phone}
               onChange={(e) => setPhone(e.target.value)} />
        <input type="text" placeholder="Child's Name" value={child_name}
               onChange={(e) => setChildName(e.target.value)} required />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Infant">Infant</option>
          <option value="Toddler">Toddler</option>
          <option value="Preschool">Preschool</option>
        </select>
        <input type="text" placeholder="Username" value={username}
               onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Signup</button>
        {error && <p className="error-msg">{error}</p>}
      </form>
      <div className="auth-links">
        <a href="/parent/login">Already have an account? Log in</a>
      </div>
      <div className="back-home-wrapper">
        <BackToHome />
      </div>
    </div>
  );
};

export default ParentSignup;
