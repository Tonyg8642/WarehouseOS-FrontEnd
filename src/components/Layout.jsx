import { useEffect } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  Routes,
  Route,
} from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Home from "../pages/Home";
import Search from "../pages/Search";
import Shifts from "../pages/Shifts";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated: authenticated } = useAuth();

  useEffect(() => {
    if (!authenticated && location.pathname !== "/login") {
      navigate("/login", { replace: true });
    }
  }, [authenticated, location.pathname, navigate]);

  return (
    <>
      <Header />

      <div
        style={{
          display: "flex",
          minHeight: "calc(100vh - 70px)",
          flexWrap: "wrap",
        }}
      >
        {authenticated && <Sidebar />}

        <main
          style={{
            flex: 1,
            padding: "30px",
            background: "#f5f5f5",
            minWidth: 0,
          }}
        >
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/logout" element={<Logout />} />
            {authenticated ? (
              <>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/shifts" element={<Shifts />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Home />} />
              </>
            ) : (
              <Route path="*" element={<Navigate to="/login" replace />} />
            )}
          </Routes>
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          [style*="display: flex"] {
            flex-direction: column !important;
          }
          main {
            padding: 16px !important;
          }
        }
        @media (max-width: 480px) {
          main {
            padding: 12px !important;
          }
        }
      `}</style>
    </>
  );
}
