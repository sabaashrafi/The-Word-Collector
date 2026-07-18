export const SESSION_COOKIE = "session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export type SessionPayload = {
  username: string;
  exp: number;
};

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be set and at least 32 characters long.");
  }
  return secret;
}

async function importKey(secret: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

function bufferToHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

function encodeBase64Url(value: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(value, "utf8").toString("base64url");
  }

  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeBase64Url(value: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(value, "base64url").toString("utf8");
  }

  const padded = value.padEnd(value.length + ((4 - (value.length % 4)) % 4), "=");
  const base64 = padded.replace(/-/g, "+").replace(/_/g, "/");
  return atob(base64);
}

export async function createSessionToken(username: string): Promise<string> {
  const payload: SessionPayload = {
    username,
    exp: Date.now() + SESSION_MAX_AGE * 1000,
  };

  const payloadJson = JSON.stringify(payload);
  const payloadBase64 = encodeBase64Url(payloadJson);
  const encoder = new TextEncoder();
  const key = await importKey(getSessionSecret());
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadJson));

  return `${payloadBase64}.${bufferToHex(signature)}`;
}

export async function verifySessionToken(
  token: string,
): Promise<SessionPayload | null> {
  try {
    const [payloadBase64, signatureHex] = token.split(".");
    if (!payloadBase64 || !signatureHex) return null;

    const payloadJson = decodeBase64Url(payloadBase64);
    const payload = JSON.parse(payloadJson) as SessionPayload;

    if (!payload.username || typeof payload.exp !== "number") return null;
    if (payload.exp < Date.now()) return null;

    const encoder = new TextEncoder();
    const key = await importKey(getSessionSecret());
    const expectedSignature = await crypto.subtle.sign(
      "HMAC",
      key,
      encoder.encode(payloadJson),
    );

    if (!timingSafeEqual(signatureHex, bufferToHex(expectedSignature))) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function getAuthCredentials() {
  const username = process.env.APP_USERNAME;
  const passwordHash = process.env.APP_PASSWORD_HASH;

  if (!username || !passwordHash) {
    throw new Error("APP_USERNAME and APP_PASSWORD_HASH must be set.");
  }

  return { username, passwordHash };
}
