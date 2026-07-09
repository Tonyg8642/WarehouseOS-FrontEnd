import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const navigate = useNavigate();
  const { isAuthenticated: authenticated } = useAuth();

  const go = useCallback(
    (to) => {
      navigate(to);
    },
    [navigate],
  );

  return (
    <>
      <aside
        style={{
          width: "220px",
          background: "#ffffff",
          borderRight: "1px solid #ddd",
          borderBottom: "1px solid #ddd",
          padding: "20px",
          minWidth: "100%",
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: 12 }}>Navigation</h3>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {authenticated ? (
            <>
              <button
                onClick={() => go("/")}
                style={{
                  background: "transparent",
                  border: "1px solid #ddd",
                  padding: "10px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 14,
                  textAlign: "left",
                }}
              >
                🏠 Home
              </button>
              <button
                onClick={() => go("/search")}
                style={{
                  background: "transparent",
                  border: "1px solid #ddd",
                  padding: "10px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 14,
                  textAlign: "left",
                }}
              >
                📦 Item Search
              </button>
              <button
                onClick={() => go("/shifts")}
                style={{
                  background: "transparent",
                  border: "1px solid #ddd",
                  padding: "10px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 14,
                  textAlign: "left",
                }}
              >
                🕒 Shift Swap
              </button>
              <button
                onClick={() => go("/profile")}
                style={{
                  background: "transparent",
                  border: "1px solid #ddd",
                  padding: "10px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 14,
                  textAlign: "left",
                }}
              >
                👤 Profile
              </button>
              <button
                onClick={() => go("/logout")}
                style={{
                  background: "transparent",
                  border: "1px solid #ddd",
                  padding: "10px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 14,
                  textAlign: "left",
                }}
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => go("/login")}
              style={{
                background: "transparent",
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: 4,
                cursor: "pointer",
                fontSize: 14,
                textAlign: "left",
              }}
            >
              🔐 Login
            </button>
          )}
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          aside {
            width: 100% !important;
            border-right: none !important;
            border-bottom: 1px solid #ddd !important;
            order: 2 !important;
          }
          aside h3 {
            display: none;
          }
          aside > div {
            display: flex !important;
            flex-direction: row !important;
            gap: 8px !important;
            flex-wrap: wrap;
          }
          aside button {
            flex: 1 !important;
            min-width: 100px;
          }
        }
        @media (max-width: 480px) {
          aside > div {
            flex-direction: column !important;
          }
          aside button {
            width: 100% !important;
          }
        }
      `}</style>
    </>
  );
}
