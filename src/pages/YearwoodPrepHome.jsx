import React from "react";
import '../styles/Global.css';
import { useNavigate } from "react-router-dom";
import logo from '../assets/images/YP-logo.png';

export default function YearwoodPrepHome() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <img
        src={logo}
        alt=""
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          maxWidth: "80vw",
          opacity: 0.08,
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <img
          src={logo}
          alt="Yearwood's Preparatory and Daycare logo"
          style={{ width: "110px", height: "110px", borderRadius: "50%", marginBottom: "20px" }}
        />
        <h1 style={{ marginBottom: "10px" }}>
          Yearwood's Preparatory and Daycare
        </h1>
        <h2 style={{ marginBottom: "30px" }}>
          School Information Management System (SIMS)
        </h2>
        <p style={{ marginBottom: "40px" }}>
          Welcome! Please select your role to continue.
        </p>
        <div style={{ display: "flex", gap: "30px", justifyContent: "center" }}>
          <button
            onClick={() => navigate("/parent/login")}
            style={{
              padding: "15px 30px",
              backgroundColor: "#90caf9",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Parent Portal
          </button>
          <button
            onClick={() => navigate("/staff/login")}
            style={{
              padding: "15px 30px",
              backgroundColor: "#a5d6a7",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Staff Portal
          </button>
        </div>
      </div>
    </div>
  );
}