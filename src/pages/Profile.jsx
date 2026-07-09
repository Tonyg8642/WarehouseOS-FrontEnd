import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getWebAuthnRegisterOptions,
  verifyWebAuthnRegister,
  listWebAuthnCredentials,
  deleteWebAuthnCredential,
} from "../services/api";

export default function Profile() {
  const { user } = useAuth();
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadCredentials();
  }, []);

  async function loadCredentials() {
    try {
      const creds = await listWebAuthnCredentials();
      setCredentials(creds || []);
    } catch (err) {
      console.error("Failed to load credentials:", err);
    }
  }

  async function handleRegisterPasskey() {
    if (!user) return;

    setRegistering(true);
    setError("");
    setSuccess("");
    try {
      // 1. Get registration options from server
      const options = await getWebAuthnRegisterOptions(user.employeeId);

      // 2. Create credential on device
      const credential = await navigator.credentials.create({
        publicKey: options,
      });

      if (!credential) {
        throw new Error("Credential creation was cancelled.");
      }

      // 3. Send credential response to server for verification
      const response = await verifyWebAuthnRegister(
        user.employeeId,
        "Face ID / Fingerprint",
        credential,
      );

      if (response.success) {
        setSuccess(
          "Passkey registered successfully! You can now use Face ID / Fingerprint to sign in.",
        );
        // Mark this device so the Login page shows the biometric button next visit
        localStorage.setItem("warehouseos-passkey-registered", "true");
        localStorage.setItem(
          "warehouseos-biometric-employeeId",
          user.employeeId,
        );
        await loadCredentials();
      }
    } catch (err) {
      if (err.name === "NotAllowedError") {
        setError("Passkey registration was cancelled.");
      } else {
        setError(`Failed to register passkey: ${err.message}`);
      }
    } finally {
      setRegistering(false);
    }
  }

  async function handleDeleteCredential(credentialId) {
    if (
      !window.confirm(
        "Remove this passkey? You'll still be able to sign in with your password.",
      )
    ) {
      return;
    }

    setLoading(true);
    setError("");
    try {
      await deleteWebAuthnCredential(credentialId);
      setSuccess("Passkey removed.");
      await loadCredentials();
    } catch (err) {
      setError(`Failed to remove passkey: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>Profile</h1>

      {user && (
        <div
          style={{
            marginBottom: "32px",
            padding: "16px",
            background: "#f9f9f9",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Employee ID:</strong> {user.employeeId}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
          <p>
            <strong>Department:</strong> {user.department || "–"}
          </p>
          <p>
            <strong>Warehouse:</strong> {user.warehouse}
          </p>
        </div>
      )}

      <div style={{ marginBottom: "32px" }}>
        <h2 style={{ fontSize: "20px", marginBottom: "12px" }}>
          🔐 Face ID / Fingerprint
        </h2>
        <p style={{ marginBottom: "16px", color: "#666" }}>
          Register Face ID or fingerprint for faster sign-ins on supported
          devices.
        </p>

        {error && (
          <div
            style={{
              marginBottom: "16px",
              padding: "12px",
              background: "#fee",
              border: "1px solid #fcc",
              borderRadius: "6px",
              color: "#c00",
              fontSize: "14px",
            }}
          >
            {error}
          </div>
        )}

        {success && (
          <div
            style={{
              marginBottom: "16px",
              padding: "12px",
              background: "#efe",
              border: "1px solid #cfc",
              borderRadius: "6px",
              color: "#050",
              fontSize: "14px",
            }}
          >
            {success}
          </div>
        )}

        <button
          onClick={handleRegisterPasskey}
          disabled={registering}
          style={{
            padding: "10px 16px",
            background: "#005DAA",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: registering ? "not-allowed" : "pointer",
            opacity: registering ? 0.6 : 1,
            marginBottom: "20px",
          }}
        >
          {registering ? "Registering..." : "Enable Face ID / Fingerprint"}
        </button>

        {credentials && credentials.length > 0 && (
          <div>
            <h3 style={{ fontSize: "16px", marginBottom: "12px" }}>
              Registered Passkeys
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {credentials.map((cred) => (
                <div
                  key={cred.id}
                  style={{
                    padding: "12px",
                    background: "#fff",
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p style={{ fontWeight: "600", margin: "0 0 4px 0" }}>
                      {cred.name}
                    </p>
                    <p style={{ fontSize: "12px", color: "#999", margin: "0" }}>
                      Registered on{" "}
                      {new Date(cred.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteCredential(cred.id)}
                    disabled={loading}
                    style={{
                      padding: "8px 12px",
                      background: "#f0f0f0",
                      color: "#333",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "12px",
                      cursor: loading ? "not-allowed" : "pointer",
                      opacity: loading ? 0.6 : 1,
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 24px !important;
          }
          h2 {
            font-size: 18px !important;
          }
          p {
            font-size: 14px !important;
          }
        }
        @media (max-width: 480px) {
          h1 {
            font-size: 20px !important;
          }
          h2 {
            font-size: 16px !important;
          }
          p {
            font-size: 13px !important;
          }
        }
      `}</style>
    </>
  );
}
