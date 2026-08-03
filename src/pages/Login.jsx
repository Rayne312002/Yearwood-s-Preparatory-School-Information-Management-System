import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleParentLogin = () => {
    navigate("/parent-portal/home");
  };

  const handleStaffLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "10px" }}>
        Yearwood’s Preparatory and Daycare
      </h1>
      <h2 style={{ marginBottom: "30px" }}>
        School Information Management System (SIMS)
      </h2>
      <p style={{ marginBottom: "40px" }}>
        Welcome! Please select your role to continue.
      </p>

      <div style={{ display: "flex", gap: "30px" }}>
        <button
          onClick={handleParentLogin}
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
          onClick={handleStaffLogin}
          style={{
            padding: "15px 30px",
            backgroundColor: "#a5d6a7",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Staff Login
        </button>
      </div>
    </div>
  );
}
