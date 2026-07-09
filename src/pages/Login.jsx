import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  getWebAuthnRegisterOptions,
  verifyWebAuthnRegister,
  getWebAuthnAuthenticateOptions,
  verifyWebAuthnAuthenticate,
} from "../services/api";

// Lightweight localStorage flag — just drives the UI hint.
// The real credential lives in MongoDB; this only remembers "this device has one."
const PASSKEY_FLAG_KEY = "warehouseos-passkey-registered";
const PASSKEY_EID_KEY = "warehouseos-biometric-employeeId";

export default function Login() {
  const navigate = useNavigate();
  const { login: contextLogin, loginWithToken } = useAuth();

  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricRegistered, setBiometricRegistered] = useState(false);
  const [biometricLoading, setBiometricLoading] = useState(false);

  // showSetup = true after first successful password login on a device that
  // has no passkey yet — prompts the user to enrol Face ID / fingerprint.
  const [showSetup, setShowSetup] = useState(false);

  useEffect(() => {
    if (!window.PublicKeyCredential) return;
    PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(
      (available) => {
        setBiometricAvailable(available);
        if (available) {
          const registered = localStorage.getItem(PASSKEY_FLAG_KEY) === "true";
          setBiometricRegistered(registered);
          if (registered) {
            const savedId = localStorage.getItem(PASSKEY_EID_KEY);
            if (savedId) setEmployeeId(savedId);
          }
        }
      },
    );
  }, []);

  // ── Password login ──────────────────────────────────────────────────────────
  async function handlePasswordSubmit(e) {
    e.preventDefault();
    if (!employeeId.trim() || !password.trim()) {
      setError("Please enter your employee ID and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await contextLogin(employeeId.trim(), password);
      // After the first successful password login on this device, offer enrolment.
      if (biometricAvailable && !biometricRegistered) {
        setShowSetup(true);
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      if (/invalid employee id or password/i.test(err.message || "")) {
        setError("incorrect password");
      } else {
        setError(err.message || "Login failed. Check your credentials.");
      }
    } finally {
      setLoading(false);
    }
  }

  // ── Register passkey (called from the setup screen) ────────────────────────
  async function registerBiometric() {
    try {
      const uid = employeeId.trim();

      // 1. Get challenge from server
      const options = await getWebAuthnRegisterOptions(uid);

      // 2. Prompt device for Face ID / fingerprint
      const credential = await navigator.credentials.create({
        publicKey: options,
      });

      if (!credential) throw new Error("Credential creation was cancelled.");

      // 3. Verify with server and store public key
      await verifyWebAuthnRegister(uid, "Face ID / Fingerprint", credential);

      // 4. Mark device as enrolled
      localStorage.setItem(PASSKEY_FLAG_KEY, "true");
      localStorage.setItem(PASSKEY_EID_KEY, uid);
      setBiometricRegistered(true);
      navigate("/", { replace: true });
    } catch (err) {
      if (err.name !== "NotAllowedError") console.error(err);
      // User cancelled or device declined — just go home
      navigate("/", { replace: true });
    }
  }

  // ── Face ID / fingerprint sign-in ───────────────────────────────────────────
  async function handleBiometricLogin() {
    if (!employeeId.trim()) {
      setError("Please enter your employee ID to use Face ID / Fingerprint.");
      return;
    }
    setBiometricLoading(true);
    setError("");
    try {
      // 1. Get challenge from server
      const options = await getWebAuthnAuthenticateOptions(employeeId.trim());

      // 2. Prompt device
      const assertion = await navigator.credentials.get({ publicKey: options });
      if (!assertion) {
        setError("Face ID / Fingerprint verification was cancelled.");
        return;
      }

      // 3. Server verifies assertion and issues JWT
      const response = await verifyWebAuthnAuthenticate(
        employeeId.trim(),
        assertion,
      );

      if (response.success) {
        loginWithToken(response.token, response.user);
        localStorage.setItem(PASSKEY_EID_KEY, employeeId.trim());
        navigate("/", { replace: true });
      }
    } catch (err) {
      if (err.name === "NotAllowedError") {
        setError("Face ID / Fingerprint was cancelled or timed out.");
      } else if (err.message?.includes("No passkeys")) {
        // Device flag was stale — clear it and tell the user
        localStorage.removeItem(PASSKEY_FLAG_KEY);
        setBiometricRegistered(false);
        setError(
          "No passkey found for this account. Sign in with your password to set one up.",
        );
      } else {
        setError(`Biometric login failed: ${err.message}`);
      }
    } finally {
      setBiometricLoading(false);
    }
  }

  // ── Setup screen (shown once after first successful password login) ─────────
  if (showSetup) {
    return (
      <div style={{ maxWidth: 480, margin: "0 auto", paddingTop: 60 }}>
        <h1 style={{ fontSize: 28, marginBottom: 8, textAlign: "center" }}>
          Enable Biometrics
        </h1>
        <p style={{ marginBottom: 32, textAlign: "center", color: "#555" }}>
          Use Face ID or fingerprint for faster sign-ins on this device.
        </p>

        <div
          style={{
            padding: 28,
            background: "#fff",
            borderRadius: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <button
            type="button"
            onClick={registerBiometric}
            style={{
              background: "#005DAA",
              color: "#fff",
              border: "none",
              padding: "16px",
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 24 }}>👆</span>
            Enable Face ID / Fingerprint
          </button>

          <button
            type="button"
            onClick={() => navigate("/", { replace: true })}
            style={{
              background: "transparent",
              color: "#555",
              border: "1px solid #ddd",
              padding: "14px",
              borderRadius: 8,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Skip for now
          </button>
        </div>
      </div>
    );
  }

  // ── Main login form ─────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 480, margin: "0 auto", paddingTop: 60 }}>
      <h1 style={{ fontSize: 32, marginBottom: 8, textAlign: "center" }}>
        WarehouseOS
      </h1>
      <p style={{ marginBottom: 32, textAlign: "center", color: "#555" }}>
        Sign in to continue
      </p>

      {/* Big biometric button — only when a passkey is already enrolled */}
      {biometricAvailable && biometricRegistered && (
        <div style={{ marginBottom: 20 }}>
          <button
            type="button"
            onClick={handleBiometricLogin}
            disabled={biometricLoading}
            style={{
              width: "100%",
              background: biometricLoading ? "#e9ecef" : "#f0f7ff",
              color: "#005DAA",
              border: "2px solid #005DAA",
              padding: "16px",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
              cursor: biometricLoading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              transition: "background 0.15s",
            }}
          >
            <span style={{ fontSize: 26 }}>
              {biometricLoading ? "⏳" : "🔐"}
            </span>
            {biometricLoading
              ? "Verifying…"
              : "Sign In with Face ID / Fingerprint"}
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: 16,
              marginBottom: 0,
              color: "#aaa",
              fontSize: 13,
            }}
          >
            — or sign in with password —
          </p>
        </div>
      )}

      <form
        onSubmit={handlePasswordSubmit}
        style={{
          padding: 28,
          background: "#fff",
          borderRadius: 12,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        {error && (
          <div
            style={{
              marginBottom: 16,
              padding: "10px 14px",
              background: "#fff3f3",
              color: "#c0392b",
              borderRadius: 8,
              fontSize: 14,
            }}
          >
            {error}
          </div>
        )}

        <label style={{ display: "block", marginBottom: 20 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Employee ID</div>
          <input
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="e.g. EMP-001"
            autoComplete="username"
            style={{
              width: "100%",
              padding: "12px 14px",
              fontSize: 16,
              borderRadius: 8,
              border: "1px solid #ccc",
              boxSizing: "border-box",
            }}
          />
        </label>

        <label style={{ display: "block", marginBottom: 24 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Password</div>
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              autoComplete="current-password"
              style={{
                width: "100%",
                padding: "12px 44px 12px 14px",
                fontSize: 16,
                borderRadius: 8,
                border: "1px solid #ccc",
                boxSizing: "border-box",
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
              style={{
                position: "absolute",
                right: 10,
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                color: "#64748b",
                cursor: "pointer",
                padding: 4,
                fontSize: 18,
                lineHeight: 1,
              }}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            background: "#005DAA",
            color: "#fff",
            border: "none",
            padding: "14px 16px",
            borderRadius: 8,
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: 16,
            fontWeight: 600,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>

        {biometricAvailable && (
          <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                margin: "16px 0 0",
              }}
            >
              <hr
                style={{
                  flex: 1,
                  border: "none",
                  borderTop: "1px solid #e5e7eb",
                }}
              />
              <span style={{ fontSize: 12, color: "#9ca3af" }}>or</span>
              <hr
                style={{
                  flex: 1,
                  border: "none",
                  borderTop: "1px solid #e5e7eb",
                }}
              />
            </div>
            <button
              type="button"
              onClick={handleBiometricLogin}
              disabled={biometricLoading}
              style={{
                width: "100%",
                marginTop: 12,
                padding: "13px 16px",
                background: "#fff",
                color: "#005DAA",
                border: "2px solid #005DAA",
                borderRadius: 8,
                cursor: biometricLoading ? "not-allowed" : "pointer",
                fontSize: 15,
                fontWeight: 600,
                opacity: biometricLoading ? 0.6 : 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 18 }}>👆</span>
              {biometricLoading ? "Verifying…" : "Use Face ID / Fingerprint"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}
