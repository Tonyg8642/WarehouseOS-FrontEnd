import { TOKEN_KEY } from "../utils/constants";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

function authHeaders() {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `API error ${res.status}`);
  }
  return res.json();
}

// ── WebAuthn helpers ───────────────────────────────────────
function bufToBase64url(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

function base64urlToBuf(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64);
  const buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  return buf.buffer;
}

function credentialCreationToJSON(cred) {
  return {
    id: bufToBase64url(cred.rawId),
    rawId: bufToBase64url(cred.rawId),
    response: {
      clientDataJSON: bufToBase64url(cred.response.clientDataJSON),
      attestationObject: bufToBase64url(cred.response.attestationObject),
    },
    type: cred.type,
  };
}

function credentialAssertionToJSON(assertion) {
  return {
    id: bufToBase64url(assertion.rawId),
    rawId: bufToBase64url(assertion.rawId),
    response: {
      clientDataJSON: bufToBase64url(assertion.response.clientDataJSON),
      authenticatorData: bufToBase64url(assertion.response.authenticatorData),
      signature: bufToBase64url(assertion.response.signature),
    },
    type: assertion.type,
  };
}

// ── Auth ───────────────────────────────────────────────────
export async function registerUser({
  employeeId,
  name,
  email,
  password,
  role,
  department,
}) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      employeeId,
      name,
      email,
      password,
      role,
      department,
    }),
  });
  return handleResponse(res);
}

export async function loginUser({ employeeId, password }) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeId, password }),
  });
  return handleResponse(res);
}

export async function biometricLoginUser({ employeeId }) {
  const res = await fetch(`${BASE_URL}/auth/biometric-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeId }),
  });
  return handleResponse(res);
}

export async function fetchMe() {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: { ...authHeaders() },
  });
  return handleResponse(res);
}

// ── WebAuthn Registration ──────────────────────────────────
export async function getWebAuthnRegisterOptions(employeeId) {
  const res = await fetch(`${BASE_URL}/webauthn/register-options`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeId }),
  });
  const options = await handleResponse(res);
  // Convert base64url fields back to ArrayBuffers
  return {
    ...options,
    challenge: base64urlToBuf(options.challenge),
    user: {
      ...options.user,
      id: base64urlToBuf(options.user.id),
    },
  };
}

export async function verifyWebAuthnRegister(
  employeeId,
  credentialName,
  credential,
) {
  const res = await fetch(`${BASE_URL}/webauthn/register-verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      employeeId,
      credentialName,
      credential: credentialCreationToJSON(credential),
    }),
  });
  return handleResponse(res);
}

// ── WebAuthn Authentication ────────────────────────────────
export async function getWebAuthnAuthenticateOptions(employeeId) {
  const res = await fetch(`${BASE_URL}/webauthn/authenticate-options`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeId }),
  });
  const options = await handleResponse(res);
  // Convert base64url fields back to ArrayBuffers
  return {
    ...options,
    challenge: base64urlToBuf(options.challenge),
    allowCredentials: options.allowCredentials?.map((c) => ({
      ...c,
      id: base64urlToBuf(c.id),
    })),
  };
}

export async function verifyWebAuthnAuthenticate(employeeId, assertion) {
  const res = await fetch(`${BASE_URL}/webauthn/authenticate-verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      employeeId,
      credential: credentialAssertionToJSON(assertion),
    }),
  });
  return handleResponse(res);
}

// ── WebAuthn Credential Management (requires auth) ─────────
export async function listWebAuthnCredentials() {
  const res = await fetch(`${BASE_URL}/webauthn/credentials`, {
    headers: { ...authHeaders() },
  });
  return handleResponse(res);
}

export async function deleteWebAuthnCredential(credentialId) {
  const res = await fetch(`${BASE_URL}/webauthn/credentials/${credentialId}`, {
    method: "DELETE",
    headers: { ...authHeaders() },
  });
  return handleResponse(res);
}

// ── Inventory ──────────────────────────────────────────────
export async function fetchInventory({ name = "", itemNumber = "" } = {}) {
  const params = new URLSearchParams();
  if (name) params.set("name", name);
  if (itemNumber) params.set("itemNumber", itemNumber);

  const res = await fetch(`${BASE_URL}/inventory?${params}`);
  return handleResponse(res);
}

export async function fetchItem(itemNumber) {
  const res = await fetch(
    `${BASE_URL}/inventory/${encodeURIComponent(itemNumber)}`,
  );
  return handleResponse(res);
}

export async function createItem(data) {
  const res = await fetch(`${BASE_URL}/inventory`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateItem(itemNumber, data) {
  const res = await fetch(
    `${BASE_URL}/inventory/${encodeURIComponent(itemNumber)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(data),
    },
  );
  return handleResponse(res);
}

export async function deleteItem(itemNumber) {
  const res = await fetch(
    `${BASE_URL}/inventory/${encodeURIComponent(itemNumber)}`,
    {
      method: "DELETE",
      headers: { ...authHeaders() },
    },
  );
  return handleResponse(res);
}
