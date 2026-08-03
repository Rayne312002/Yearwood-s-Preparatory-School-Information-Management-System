import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Button.css';

export default function BackToHome() {
  const navigate = useNavigate();

  return (
    <button className="back-home-btn" onClick={() => navigate("/")}>
      ← Back to Home
    </button>
  );
}