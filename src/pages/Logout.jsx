import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Logout() {
  const navigate = useNavigate();
  const { isAuthenticated: loggedIn, logout } = useAuth();
  const [message, setMessage] = useState("");

  function handleLogout() {
    logout();
    setMessage("You have been logged out.");
    navigate("/login", { replace: true });
  }

  function handleLoginStatus() {
    setMessage("");
  }

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, marginBottom: 16 }}>Logout</h1>
      <p style={{ marginBottom: 16 }}>
        Use this page to sign out of WarehouseOS and verify log-in state.
      </p>

      <div
        style={{
          padding: 20,
          background: "#fff",
          borderRadius: 12,
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          marginBottom: 24,
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: 12 }}>Current State</h2>
        <div style={{ marginBottom: 12 }}>
          {loggedIn ? (
            <span style={{ color: "#198754", fontWeight: 600 }}>Logged in</span>
          ) : (
            <span style={{ color: "#dc3545", fontWeight: 600 }}>
              Not logged in
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleLogout}
          style={{
            marginRight: 12,
            background: "#dc3545",
            color: "#fff",
            border: "none",
            padding: "12px 16px",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
        <button
          type="button"
          onClick={handleLoginStatus}
          style={{
            background: "#005DAA",
            color: "#fff",
            border: "none",
            padding: "12px 16px",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Refresh status
        </button>
      </div>

      {message && (
        <div
          style={{
            padding: 14,
            borderRadius: 10,
            background: "#e9ecef",
            color: "#212529",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}
